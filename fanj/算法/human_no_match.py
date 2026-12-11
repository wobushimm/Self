"""Measure fixed-threshold outputs after removing the human-confirmed match."""

import argparse
import random
from pathlib import Path

from human_review import METHODS, OUT, RESULTS, read, save


def run(out):
    dataset = "weibo"
    folder = RESULTS / "weibo_training_v1"
    pools = read(folder / "splits.json")["test_pools"]
    rankings = read(folder / "rankings.json")
    by_method = {
        method: {str(row["seed_row"]): row["candidates"] for row in rankings[key]}
        for method, key in METHODS.items()
    }
    calibration = read(RESULTS / "rejection/weibo/metrics.json")["methods"]
    thresholds = {method: calibration[method]["threshold"] for method in METHODS}
    reviews = read(OUT / "human_review_labels.json")
    manifest = read(OUT / "scoring_key.json")
    rng = random.Random(20261208)
    cases, excluded = {}, {}
    for number, seed in enumerate(rng.sample(sorted(pools, key=int), 10), 1):
        group = f"WEIBO-{number:02}"
        candidates = pools[seed][:]
        rng.shuffle(candidates)
        entry = manifest[group]
        ids = entry["ids"]
        if (entry["dataset"] != dataset or len(set(ids)) != 5
                or len(ids) != len(candidates) or len(set(candidates)) != 5):
            raise ValueError(f"Review batch differs from the archived ranking pools for {group}")
        by_candidate = dict(zip(candidates, ids))
        scores = {}
        for method, ranking in by_method.items():
            rows = ranking[seed]
            if {r["candidate_row"] for r in rows} != set(candidates):
                raise ValueError(f"Archived ranking candidates differ for {group}/{method}")
            kept = [r for r in rows if r["retained"] and r["score"] is not None]
            first = kept[0]
            checked = dict(top1=by_candidate[first["candidate_row"]],
                           accepted=first["score"] >= thresholds[method])
            if checked != entry["outputs"][method]:
                raise ValueError(f"Original blind scoring key could not be replayed for {group}/{method}")
            scores[method] = [
                {"id": by_candidate[r["candidate_row"]], "score": r["score"]}
                for r in kept
            ]
        labels = {i: reviews[i]["label"] for i in ids}
        if (list(labels.values()).count("same") != 1
                or list(labels.values()).count("different") != 4
                or any(not reviews[i]["evidence"].strip() for i in ids)):
            excluded[group] = "Requires one confirmed match and four confirmed nonmatches"
            continue
        removed = next(i for i in ids if labels[i] == "same")
        results = {}
        for method, scored in scores.items():
            remaining = [v for v in scored if v["id"] != removed]
            accepted = [v for v in remaining if v["score"] >= thresholds[method]]
            results[method] = dict(
                candidates_scored=len(remaining), best_remaining=remaining[0] if remaining else None,
                accepted_candidates=accepted, false_output=bool(accepted),
            )
        cases[group] = dict(removed=removed, remaining_ids=[i for i in ids if i != removed],
                            methods=results)

    totals = {}
    for method, threshold in thresholds.items():
        decisions = [v["methods"][method] for v in cases.values()]
        false_outputs = sum(v["false_output"] for v in decisions)
        n = len(cases)
        totals[method] = dict(
            threshold=threshold,
            false_output_groups=false_outputs, no_output_groups=n-false_outputs,
            working_groups=n, false_output_rate=false_outputs / n if n else None,
            accepted_candidate_count=sum(len(v["accepted_candidates"]) for v in decisions),
        )

    out.parent.mkdir(parents=True, exist_ok=True)
    save(out, dict(
        dataset=dataset, scope="human-confirmed candidate absence after removal from the original pool",
        original_groups=len(cases)+len(excluded), included_groups=len(cases),
        candidates_per_group=4, threshold_source="original rejection calibration",
        selection="original blinded sample; no new candidate, training, or threshold tuning",
        metrics=totals, exclusions=excluded, cases=cases,
    ))
    for method, result in totals.items():
        print(method, result)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", type=Path, default=OUT / "no_match_four.json")
    run(parser.parse_args().out)
