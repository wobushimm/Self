"""Calibrated rejection on nested held-out candidate pools."""

import argparse
import json
import math
import random
from pathlib import Path

import torch

from experiment import Network
from real_uil import load_pairs as uil_pairs
from real_weibo import FEATURE_COUNT, RULE_NAMES, evaluate, features, load_pairs, pools
from weak_baseline import similarities


def extended_pools(pairs, keys, original, excluded):
    extended, order = {}, {}
    for key in keys:
        saved = original[key]
        blocked = set(saved) | excluded.get(key, set())
        alternatives = [k for k in keys if k not in blocked]

        def similarity(other):
            return (
                similarities((pairs[key][0][0], None), (pairs[other][1][0], None))[0]
                or 0
            )

        fifth = max(alternatives, key=similarity)
        row = list(saved)
        row.insert(random.Random(29 + key).randrange(6), fifth)
        assert len(set(row)) == 6 and key in saved
        extended[key] = row
        order[key] = sorted(
            [k for k in saved if k != key], key=similarity, reverse=True
        ) + [fifth]
    return extended, order


def metrics(rows, order, threshold, size, examples=None):
    count = len(rows)
    kept_target = first = absent_output = absent_kept = 0
    for query in rows:
        key = query["seed_row"]
        ranked = query["candidates"]
        for present in (True, False):
            members = set(order[key][: size - int(present)])
            if present:
                members.add(key)
            selected = [c for c in ranked if c["candidate_row"] in members]
            assert len(selected) == size
            accepted = [
                c
                for c in selected
                if c["score"] is not None and c["score"] >= threshold
            ]
            if present:
                kept_target += any(c["candidate_row"] == key for c in accepted)
                first += bool(accepted and accepted[0]["candidate_row"] == key)
            else:
                absent_output += bool(accepted)
                absent_kept += len(accepted)
            if examples is not None and size == 5:
                status = ("present" if present else "removed") + (
                    "_output" if accepted else "_empty"
                )
                if status not in examples:
                    examples[status] = dict(
                        seed_row=key,
                        threshold=threshold,
                        candidates=[
                            dict(
                                candidate_row=c["candidate_row"],
                                cosine=c["cosine"],
                                score=c["score"],
                                applicable=c["applicable"],
                                hits=c["hits"],
                                accepted=c in accepted,
                            )
                            for c in selected
                        ],
                    )
    return dict(
        queries=count,
        target_retained=kept_target,
        target_retention=kept_target / count,
        accepted_top1=first / count,
        removed_queries_with_output=absent_output,
        removed_output_rate=absent_output / count,
        removed_candidate_acceptance=absent_kept / (count * size),
    )


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--dataset", choices=("weibo", "uil"), required=True)
    for name in ("data", "previous", "out"):
        parser.add_argument("--" + name, type=Path, required=True)
    args = parser.parse_args()
    if args.dataset == "uil":
        pairs, excluded, _ = uil_pairs(args.data)
        platforms = ["Foursquare", "Twitter"]
    else:
        pairs, _ = load_pairs(args.data)
        excluded = {}
        platforms = ["微博", "小红书"]
    split = json.loads((args.previous / "splits.json").read_text())
    original = json.loads((args.previous / "metrics.json").read_text())
    active = [i for i, k in enumerate(RULE_NAMES) if original["rules"][k]["selected"]]
    model = Network(FEATURE_COUNT).cuda()
    model.load_state_dict(
        torch.load(args.previous / "model.pt", map_location="cpu", weights_only=True)
    )
    model.eval()
    vectors = torch.zeros((max(pairs) + 1, 2, FEATURE_COUNT), device="cuda")
    for key in split["calibration"] + split["test"]:
        vectors[key] = torch.stack(
            [features(p, s) for s, p in enumerate(pairs[key])]
        ).cuda()
    cal, co = extended_pools(
        pairs,
        split["calibration"],
        pools(pairs, split["calibration"], excluded),
        excluded,
    )
    test, to = extended_pools(
        pairs,
        split["test"],
        {int(k): v for k, v in split["test_pools"].items()},
        excluded,
    )
    assert not set(cal).intersection(test)
    args.out.mkdir(exist_ok=True, parents=True)
    result = dict(
        dataset=args.dataset,
        platforms=platforms,
        device="cuda",
        calibration_groups=len(cal),
        test_groups=len(test),
        calibration_max_removed_output_rate=0.10,
        methods={},
    )
    examples = {}
    for name, mode in [
        ("baseline", "baseline"),
        ("fingerprint", "cosine"),
        ("soft_rules", "soft"),
    ]:
        _, rows = evaluate(vectors, pairs, cal, model, active, mode)
        peaks = sorted(
            (
                max(
                    (
                        c["score"]
                        for c in q["candidates"]
                        if c["candidate_row"] != q["seed_row"]
                        and c["score"] is not None
                    ),
                    default=-math.inf,
                )
                for q in rows
            ),
            reverse=True,
        )
        cutoff = math.nextafter(peaks[len(rows) // 10], math.inf)
        calibration = metrics(rows, co, cutoff, 5)
        assert calibration["removed_output_rate"] <= 0.10
        _, rows = evaluate(vectors, pairs, test, model, active, mode)
        examples[name] = {}
        result["methods"][name] = dict(
            threshold=cutoff,
            calibration=calibration,
            test={
                str(n): metrics(rows, to, cutoff, n, examples[name])
                for n in range(1, 6)
            },
        )
    for filename, data in [
        ("metrics", result),
        ("cases", dict(platforms=platforms, examples=examples)),
        ("candidate_order", dict(calibration=co, test=to)),
    ]:
        (args.out / (filename + ".json")).write_text(
            json.dumps(data, indent=2, ensure_ascii=False, allow_nan=False)
        )
    for name, item in result["methods"].items():
        print(args.dataset, name, item["threshold"], item["test"]["5"], flush=True)


if __name__ == "__main__":
    main()
