"""Evaluate frozen cross-dataset transfer with display names as the common input."""

import argparse
import json
from pathlib import Path

import torch

from generalization import alternate_pools
from real_uil import load_pairs as load_uil
from real_weibo import (
    FEATURE_COUNT, RULE_NAMES, calibrate, evaluate, features, fit, load_pairs, pools,
)

DATASETS = ("weibo", "uil")


def load_dataset(name, path, previous, device):
    if name == "uil":
        raw, excluded, _ = load_uil(path)
    else:
        raw, _ = load_pairs(path)
        excluded = {}
    pairs = {key: tuple((name, None) for name, _ in pair) for key, pair in raw.items()}
    split = json.loads((previous / f"{name}_training_v1/splits.json").read_text())
    reference = json.loads((previous / f"{name}_training_v1/metrics.json").read_text())
    keys = split["train"] + split["calibration"] + split["test"]
    assert len(keys) == len(set(keys)) and set(keys) == set(pairs)
    vector = torch.zeros((max(keys) + 1, 2, FEATURE_COUNT))
    for key, pair in pairs.items():
        vector[key] = torch.stack([features(profile, role) for role, profile in enumerate(pair)])
    hard5 = {int(k): v for k, v in split["test_pools"].items()}
    assert hard5 == pools(pairs, split["test"], excluded)
    return {
        "pairs": pairs, "split": split, "reference": reference, "vectors": vector.to(device),
        "excluded": excluded,
        "test_pools": alternate_pools(pairs, split["test"], excluded, 19, hard5),
    }


def train_source(source, device):
    split, pairs, ref = source["split"], source["pairs"], source["reference"]
    audit = calibrate(pairs, pools(pairs, split["calibration"], source["excluded"]))
    rules = [i for i, rule in enumerate(RULE_NAMES) if audit[rule]["selected"]]
    assert "avatar_dhash" not in [RULE_NAMES[i] for i in rules]
    models = {
        label: fit(source["vectors"], pairs, split["train"], rules, device, weight, .3,
                   batch_size=ref.get("batch_size"), epochs=ref.get("epochs", 120), seed=19)
        for label, weight in (("mine", .1), ("no_mine", 0.0))
    }
    return models, rules, audit


def score(target, models, rules):
    methods = {
        "nickname_baseline": ("mine", "baseline"),
        "fingerprint": ("mine", "cosine"),
        "fingerprint_soft": ("mine", "soft"),
        "fingerprint_without_mine": ("no_mine", "cosine"),
        "fingerprint_soft_without_mine": ("no_mine", "soft"),
    }
    return {
        pool_name: {
            method: evaluate(target["vectors"], target["pairs"], pool, models[model], rules, mode)[0]
            for method, (model, mode) in methods.items()
        } for pool_name, pool in target["test_pools"].items()
    }


def main():
    parser = argparse.ArgumentParser()
    for name in (*DATASETS, "previous", "out"):
        parser.add_argument(f"--{name}", type=Path, required=True)
    args = parser.parse_args()
    if not torch.cuda.is_available():
        raise RuntimeError("Run on the AutoDL instance with CUDA")
    device = torch.device("cuda")
    datasets = {key: load_dataset(key, getattr(args, key), args.previous, device) for key in DATASETS}
    report = dict(
        device=str(device), shared_input="normalized display nickname only",
        role_encoding="source/target side markers; platform names are not inputs",
        optimization_seed=19, label_scope="agreement with provided weak links",
        transfer_protocol="rules calibrated only on source, frozen weights on target test, "
                          "same candidate pools for transferred and native models",
        runs={},
    )
    args.out.parent.mkdir(parents=True, exist_ok=True)
    for corpus, source in datasets.items():
        models, rules, audit = train_source(source, device)
        report["runs"][corpus] = {
            "source_split_sizes": {name: len(source["split"][name]) for name in ("train", "calibration", "test")},
            "selected_rules": [RULE_NAMES[i] for i in rules], "rule_calibration": audit,
            "test_results": {key: score(target, models, rules) for key, target in datasets.items()},
        }
        tmp = args.out.with_suffix(".tmp")
        tmp.write_text(json.dumps(report, indent=2, allow_nan=False) + "\n")
        tmp.replace(args.out)
        print(corpus, {key: {name: value["top1"] for name, value in result["hard5"].items()}
                       for key, result in report["runs"][corpus]["test_results"].items()}, flush=True)
    for target in DATASETS:
        native = report["runs"][target]["test_results"][target]
        other = next(key for key in DATASETS if key != target)
        transfer = report["runs"][other]["test_results"][target]
        assert all(native[pool]["nickname_baseline"] == transfer[pool]["nickname_baseline"] for pool in native)


if __name__ == "__main__":
    main()
