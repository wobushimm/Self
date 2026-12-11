"""Repeat optimization with identical splits, weak-label calibration and candidate pools."""

import argparse
import json
import statistics
from pathlib import Path

import torch

from real_weibo import FEATURE_COUNT, RULE_NAMES, evaluate, features, fit, load_pairs
from real_uil import load_pairs as load_uil


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--dataset", choices=("weibo", "uil"), required=True)
    for key in ("data", "previous", "out"):
        parser.add_argument("--" + key, type=Path, required=True)
    args = parser.parse_args()
    pairs = (load_pairs if args.dataset == "weibo" else load_uil)(args.data)[0]
    split = json.loads((args.previous / "splits.json").read_text())
    reference = json.loads((args.previous / "metrics.json").read_text())
    pools = {int(k): v for k, v in split["test_pools"].items()}
    assert set(pools) == set(split["test"]) and not set(pools).intersection(
        split["train"]
    )
    active = [
        i for i, name in enumerate(RULE_NAMES) if reference["rules"][name]["selected"]
    ]
    x = torch.zeros((max(pairs) + 1, 2, FEATURE_COUNT), device="cuda")
    for key, pair in pairs.items():
        x[key] = torch.stack([features(p, i) for i, p in enumerate(pair)]).cuda()
    runs = {}
    for seed in (19, 29, 41, 53, 67):
        results = {}
        for coeff, modes in [
            (0.1, [("fingerprint", "cosine"), ("soft_rules", "soft")]),
            (0, [("soft_without_mi", "soft")]),
        ]:
            model = fit(
                x,
                pairs,
                split["train"],
                active,
                x.device,
                coeff,
                0.3,
                batch_size=reference.get("batch_size"),
                epochs=reference.get("epochs", 120),
                seed=seed,
            )
            for name, mode in modes:
                results[name], _ = evaluate(x, pairs, pools, model, active, mode)
        runs[seed] = results
        print(
            args.dataset, seed, {k: v["top1"] for k, v in results.items()}, flush=True
        )
    summary = {
        name: {
            metric: dict(
                mean=statistics.mean(values),
                sd=statistics.stdev(values),
                minimum=min(values),
                maximum=max(values),
            )
            for metric in ("top1", "mrr")
            for values in [[row[name][metric] for row in runs.values()]]
        }
        for name in runs[19]
    }
    report = dict(
        dataset=args.dataset,
        device="cuda",
        queries=len(pools),
        runs=runs,
        summary=summary,
        reference_baseline=reference["metrics"]["nickname_avatar_baseline"],
        seed19_reproduces=all(
            reference["metrics"][k] == v for k, v in runs[19].items()
        ),
    )
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(report, indent=2))
    print("reference reproduced", report["seed19_reproduces"], flush=True)


if __name__ == "__main__":
    main()
