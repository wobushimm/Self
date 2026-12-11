"""Select rules with Qwen on real calibration counts and reuse the held-out pool."""

import argparse
import json
from pathlib import Path

import torch

from experiment import Network
from induce_rules import transformers_response
from real_weibo import FEATURE_COUNT, RULE_NAMES, evaluate, features, load_pairs


def main():
    parser = argparse.ArgumentParser()
    for name in ("data", "previous", "out"):
        parser.add_argument(f"--{name}", type=Path, required=True)
    parser.add_argument("--repo", required=True)
    args = parser.parse_args()
    audit = json.loads((args.previous / "metrics.json").read_text())["rules"]
    evidence = {
        rule: {key: value for key, value in stats.items() if key != "selected"}
        for rule, stats in audit.items()
    }
    prompt = (
        "Select useful cross-platform matching rules based on these real calibration counts. "
        "The labels are weak. Use only rules with coverage >= 0.10 and weak_precision >= 0.75. "
        "Choose one or more eligible rules, favoring high coverage and low false matches. "
        'Respond only with a JSON object with one field "rules", an array of exact rule names. '
        "Calibration statistics: " + json.dumps(evidence)
    )
    raw, model_info = transformers_response(args.repo, prompt)
    args.out.mkdir(parents=True, exist_ok=True)
    (args.out / "raw_response.txt").write_text(raw)
    response = raw.strip()
    if response.startswith("```"):
        response = response.split("\n", 1)[1].rsplit("```", 1)[0]
    proposed = json.loads(response)["rules"]
    if not isinstance(proposed, list) or any(
        not isinstance(rule, str) or rule not in RULE_NAMES for rule in proposed
    ):
        raise ValueError("Invalid Qwen rule list")
    selected = [
        rule for rule in RULE_NAMES if rule in proposed and audit[rule]["selected"]
    ]
    (args.out / "induction.json").write_text(
        json.dumps(
            dict(
                prompt=prompt,
                calibration=evidence,
                model=model_info,
                proposed=proposed,
                selected=selected,
                rejected=[rule for rule in proposed if rule not in selected],
            ),
            indent=2,
        )
    )
    if not selected:
        raise ValueError("Qwen did not choose a rule that passed calibration")
    split = json.loads((args.previous / "splits.json").read_text())
    pools = {int(key): pool for key, pool in split["test_pools"].items()}
    if set(pools) != set(split["test"]) or any(
        len(set(pool)) != 5 or key not in pool or set(pool) - pools.keys()
        for key, pool in pools.items()
    ):
        raise ValueError("Invalid saved held-out pool")
    pairs, _ = load_pairs(args.data)
    model = Network(FEATURE_COUNT).cuda()
    model.load_state_dict(
        torch.load(args.previous / "model.pt", map_location="cpu", weights_only=True)
    )
    model.eval()
    vectors = torch.zeros((max(pairs) + 1, 2, FEATURE_COUNT), device="cuda")
    for key in pools:
        vectors[key] = torch.stack(
            [features(profile, side) for side, profile in enumerate(pairs[key])]
        ).cuda()

    metrics, rankings = {}, {}
    comparisons = [
        ("baseline", [], "baseline"),
        ("fingerprint", [], "cosine"),
        ("qwen_soft", selected, "soft"),
        ("qwen_hard", selected, "hard"),
    ]
    calibrated = [rule for rule in RULE_NAMES if audit[rule]["selected"]]
    for rule in calibrated:
        for mode in ("soft", "hard"):
            comparisons.append((rule + "_" + mode, [rule], mode))
    for mode in ("soft", "hard"):
        comparisons.append(("all_calibrated_" + mode, calibrated, mode))
    for name, rules, mode in comparisons:
        active = [RULE_NAMES.index(rule) for rule in rules]
        metrics[name], rankings[name] = evaluate(
            vectors, pairs, pools, model, active, mode
        )
    result = dict(
        device="cuda",
        scope="unverified list agreement",
        checkpoint=str(args.previous / "model.pt"),
        fixed_test_queries=len(pools),
        qwen_selected=selected,
        metrics=metrics,
    )
    (args.out / "metrics.json").write_text(json.dumps(result, indent=2))
    (args.out / "rankings.json").write_text(json.dumps(rankings, indent=2))
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
