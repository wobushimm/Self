"""Measure held-out platform predictability in the fixed real-data experiments."""

import argparse
import json
import random
from pathlib import Path

import torch
from torch.nn import functional as F

from experiment import Network
from real_uil import load_pairs as load_uil
from real_weibo import FEATURE_COUNT, RULE_NAMES, evaluate, features, fit, load_pairs

RIDGE_VALUES = (10.0, 1.0, 0.1, 0.01)


@torch.no_grad()
def probe(representation, train, calibration, test):
    def prepare(keys):
        rows = representation[keys].flatten(0, 1).double()
        labels = torch.arange(2, device=rows.device).repeat(len(keys))
        return rows, labels

    train_x, train_y = prepare(train)
    cal_x, cal_y = prepare(calibration)
    test_x, test_y = prepare(test)
    mean = train_x.mean(dim=0)
    scale = train_x.std(dim=0, unbiased=False).clamp_min(1e-6)
    train_x = (train_x - mean) / scale
    cal_x = (cal_x - mean) / scale
    test_x = (test_x - mean) / scale
    gram = train_x.T @ train_x / len(train_x)
    rhs = train_x.T @ (train_y.double() - 0.5) / len(train_x)
    eye = torch.eye(gram.shape[0], dtype=gram.dtype, device=gram.device)
    trials = []
    for penalty in RIDGE_VALUES:
        weights = torch.linalg.solve(gram + penalty * eye, rhs)
        accuracy = ((cal_x @ weights >= 0) == cal_y.bool()).double().mean().item()
        trials.append((accuracy, penalty, weights))
    cal_accuracy, penalty, weights = max(trials, key=lambda trial: trial[0])
    scores = test_x @ weights
    prediction = scores >= 0
    correct = prediction == test_y.bool()
    comparisons = scores[1::2, None] - scores[None, ::2]
    auc = ((comparisons > 0).double() + 0.5 * (comparisons == 0)).mean()
    result = dict(
        calibration_accuracy=cal_accuracy,
        ridge_penalty=penalty,
        test_accuracy=correct.double().mean().item(),
        test_auc=auc.item(),
        per_platform_accuracy=correct.view(-1, 2).double().mean(dim=0).tolist(),
    )
    return result, correct.view(-1, 2).double().mean(dim=1).cpu().tolist()


def difference_interval(with_mine, without_mine):
    rng = random.Random(29)
    paired = [a - b for a, b in zip(with_mine, without_mine)]
    estimates = sorted(
        sum(rng.choices(paired, k=len(paired))) / len(paired) for _ in range(4000)
    )
    return dict(
        with_minus_without=sum(paired) / len(paired),
        paired_bootstrap_95=[estimates[99], estimates[3899]],
        resampling_unit="held-out account pair",
        replicates=len(estimates),
    )


@torch.no_grad()
def encode(model, vectors):
    identity = F.normalize(model.identity(vectors), dim=-1)
    environment = torch.stack(
        [head(vectors[:, side]) for side, head in enumerate(model.env)], dim=1
    )
    return {"identity": identity, "environment": environment}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--dataset", choices=("weibo", "uil"), required=True)
    for name in ("data", "previous", "out"):
        parser.add_argument(f"--{name}", type=Path, required=True)
    args = parser.parse_args()
    if not torch.cuda.is_available():
        raise RuntimeError("Run on the AutoDL GPU")
    device = torch.device("cuda")
    pairs = (
        load_pairs(args.data)[0] if args.dataset == "weibo" else load_uil(args.data)[0]
    )
    original = json.loads((args.previous / "metrics.json").read_text())
    split = json.loads((args.previous / "splits.json").read_text())
    train, calibration, test = (
        split[name] for name in ("train", "calibration", "test")
    )
    all_keys = train + calibration + test
    assert len(set(all_keys)) == len(all_keys) and set(all_keys) == pairs.keys()
    pools = {int(k): v for k, v in split["test_pools"].items()}
    rules = [
        i for i, name in enumerate(RULE_NAMES) if original["rules"][name]["selected"]
    ]
    vectors = torch.zeros((max(pairs) + 1, 2, FEATURE_COUNT), device=device)
    for key, pair in pairs.items():
        vectors[key] = torch.stack(
            [features(profile, side) for side, profile in enumerate(pair)]
        ).to(device)
    with_mine = Network(FEATURE_COUNT).to(device)
    with_mine.load_state_dict(
        torch.load(args.previous / "model.pt", map_location="cpu", weights_only=True)
    )
    with_mine.eval()
    without_mine = fit(
        vectors,
        pairs,
        train,
        rules,
        device,
        0,
        0.3,
        batch_size=original.get("batch_size"),
        epochs=original.get("epochs", 120),
    )
    raw, _ = probe(vectors[..., :-2], train, calibration, test)
    report = dict(
        dataset=args.dataset,
        device=str(device),
        train_groups=len(train),
        calibration_groups=len(calibration),
        test_groups=len(test),
        chance_accuracy=0.5,
        controls={"raw_features_without_platform_one_hot": raw},
        platform_probe={},
        fixed_pool_ranking={},
    )
    identity_correct = {}
    for label, model in (("with_mine", with_mine), ("without_mine", without_mine)):
        report["platform_probe"][label] = {}
        for space, representation in encode(model, vectors).items():
            summary, correct = probe(representation, train, calibration, test)
            report["platform_probe"][label][space] = summary
            if space == "identity":
                identity_correct[label] = correct
        ranking, _ = evaluate(vectors, pairs, pools, model, rules, "soft")
        expected = original["metrics"][
            "soft_rules" if label == "with_mine" else "soft_without_mi"
        ]
        report["fixed_pool_ranking"][label] = dict(
            observed=ranking, reference=expected, matches_reference=ranking == expected
        )
    report["identity_accuracy_change"] = difference_interval(
        identity_correct["with_mine"], identity_correct["without_mine"]
    )
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(report, indent=2))
    print(args.out.read_text())


if __name__ == "__main__":
    main()
