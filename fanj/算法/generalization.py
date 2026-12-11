"""Repeat identity-disjoint experiments and vary the test candidate pool on AutoDL."""

import argparse
import json
import random
from pathlib import Path

import torch

from platform_probe import encode, probe
from real_uil import load_pairs as load_uil
from real_weibo import (
    FEATURE_COUNT, RULE_NAMES, calibrate, evaluate, features, fit, load_pairs, pools,
)
from weak_baseline import similarities

SPLIT_SEEDS = (19, 37, 71, 107)
COEFFICIENTS = {"with_mine": 0.1, "without_mine": 0.0}


def alternate_pools(pairs, keys, excluded, seed, hard5):
    rng = random.Random(seed)
    random5, hard20 = {}, {}
    for key in keys:
        allowed = [other for other in keys if other != key and other not in excluded.get(key, ())]
        if len(allowed) < 19:
            raise ValueError("Need 19 eligible held-out alternatives per query")
        small = [other for other in hard5[key] if other != key]
        order = list(allowed)
        rng.shuffle(order)
        name = pairs[key][0][0]
        order.sort(key=lambda other: similarities((name, None), (pairs[other][1][0], None))[0] or 0,
                   reverse=True)
        random5[key] = [key, *rng.sample(allowed, 4)]
        hard20[key] = [key, *small, *(other for other in order if other not in small)][:20]
        rng.shuffle(random5[key])
        rng.shuffle(hard20[key])
        assert set(hard5[key]).issubset(hard20[key])
    return {"hard5": hard5, "random5": random5, "hard20": hard20}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--dataset", choices=("weibo", "uil"), required=True)
    for name in ("data", "previous", "out"):
        parser.add_argument(f"--{name}", type=Path, required=True)
    args = parser.parse_args()
    if not torch.cuda.is_available():
        raise RuntimeError("Run on AutoDL with CUDA")
    if args.dataset == "uil":
        pairs, excluded, _ = load_uil(args.data)
    else:
        pairs, _ = load_pairs(args.data)
        excluded = {}
    reference = json.loads((args.previous / "metrics.json").read_text())
    old_split = json.loads((args.previous / "splits.json").read_text())
    device = torch.device("cuda")
    vectors = torch.zeros((max(pairs) + 1, 2, FEATURE_COUNT), device=device)
    for key, pair in pairs.items():
        vectors[key] = torch.stack([features(profile, side) for side, profile in enumerate(pair)])
    report = dict(dataset=args.dataset, device=str(device), optimization_seed=19,
                  epochs=reference.get("epochs", 120), batch_size=reference.get("batch_size", len(old_split["train"])),
                  target_labels="agreement with provided weak account links",
                  split_protocol="repeat original split proportions and calibrate on each split",
                  pool_protocol="one listed target; hard20 is a strict extension of hard5",
                  runs={})
    args.out.parent.mkdir(parents=True, exist_ok=True)
    for seed in SPLIT_SEEDS:
        keys = list(pairs)
        random.Random(seed).shuffle(keys)
        a, b = round(len(keys) * .63), round(len(keys) * .79)
        train, calibration, test = keys[:a], keys[a:b], keys[b:]
        assert len(set(train + calibration + test)) == len(keys)
        if seed == 19:
            assert all(current == old_split[name] for name, current in
                       (("train", train), ("calibration", calibration), ("test", test)))
        audit = calibrate(pairs, pools(pairs, calibration, excluded))
        rules = [i for i, name in enumerate(RULE_NAMES) if audit[name]["selected"]]
        hard5 = pools(pairs, test, excluded)
        if seed == 19:
            assert hard5 == {int(k): v for k, v in old_split["test_pools"].items()}
        tests = alternate_pools(pairs, test, excluded, seed, hard5)
        run = dict(groups=dict(train=len(train), calibration=len(calibration), test=len(test)),
                   rules=audit, ranking={name: {} for name in tests}, platform_probe={})
        for label, coefficient in COEFFICIENTS.items():
            model = fit(vectors, pairs, train, rules, device, coefficient, .3,
                        epochs=report["epochs"], batch_size=report["batch_size"], seed=19)
            run["platform_probe"][label] = {
                name: probe(space, train, calibration, test)[0]
                for name, space in encode(model, vectors).items()
            }
            modes = (("baseline", "baseline"), ("fingerprint", "cosine"),
                     ("soft_rules", "soft")) if label == "with_mine" else (
                         ("fingerprint_without_mine", "cosine"), ("soft_without_mi", "soft"),
                     )
            for pool, candidates in tests.items():
                for method, mode in modes:
                    metrics, _ = evaluate(vectors, pairs, candidates, model, rules, mode)
                    run["ranking"][pool][method] = metrics
        if seed == 19:
            run["matches_original"] = {
                method: run["ranking"]["hard5"][method] == reference["metrics"][key]
                for method, key in (("baseline", "nickname_avatar_baseline"),
                                    ("fingerprint", "fingerprint"), ("soft_rules", "soft_rules"),
                                    ("soft_without_mi", "soft_without_mi"))
            }
        report["runs"][seed] = run
        temp = args.out.with_suffix(".tmp")
        temp.write_text(json.dumps(report, indent=2, allow_nan=False) + "\n")
        temp.replace(args.out)
        print(args.dataset, seed, {
            pool: {method: round(m["top1"], 4) for method, m in scores.items()}
            for pool, scores in run["ranking"].items()
        }, flush=True)


if __name__ == "__main__":
    main()
