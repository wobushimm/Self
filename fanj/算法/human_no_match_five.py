"""Score the fifth blinded candidate using the archived checkpoint and thresholds."""

import argparse
import math
from pathlib import Path

import torch

from experiment import Network
from human_review import LABELS, METHODS, OUT, RESULTS, read, save
from real_weibo import FEATURE_COUNT, RULE_NAMES, evaluate, features, load_pairs

FOLDER = OUT / "no_match_five"


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--data", required=True, type=Path)
    parser.add_argument("--labels", type=Path, default=FOLDER / "human_review_five_labels.json")
    parser.add_argument("--out", type=Path, default=FOLDER / "metrics.json")
    args = parser.parse_args()

    four, mapping = read(OUT / "no_match_four.json"), read(FOLDER / "scoring_key.json")
    labels = read(args.labels)
    if set(labels) != set(mapping) or any(
        row["label"] not in LABELS or not row["evidence"].strip() for row in labels.values()
    ):
        raise ValueError("The follow-up batch needs a completed label and evidence for every pair")
    prior = RESULTS / "weibo_training_v1"
    splits = read(prior / "splits.json")["test_pools"]
    old_scores = {
        method: {r["seed_row"]: r["candidates"] for r in rows}
        for method, rows in read(prior / "rankings.json").items() if method in METHODS.values()
    }
    included = {item: info for item, info in mapping.items() if labels[item]["label"] == "different"}
    pools = {}
    for item, info in included.items():
        seed, candidate, group = info["seed_row"], info["candidate_row"], info["original_group"]
        old = splits[str(seed)]
        if group not in four["cases"] or candidate in old or str(candidate) not in splits or seed in pools:
            raise ValueError(f"Invalid test candidate for {item}")
        pools[seed] = [*old, candidate]

    cases = {key: {"original_group": info["original_group"], "methods": {}}
             for key, info in included.items()}
    totals = {}
    if pools:
        pairs, _ = load_pairs(args.data.resolve())
        accounts = set(pools).union(*map(set, pools.values()))
        x = torch.zeros((max(accounts) + 1, 2, FEATURE_COUNT))
        for key in accounts:
            x[key] = torch.stack([features(p, i) for i, p in enumerate(pairs[key])])
        model = Network(FEATURE_COUNT)
        model.load_state_dict(torch.load(prior / "model.pt", map_location="cpu", weights_only=True))
        model.eval()
        audit = read(prior / "metrics.json")["rules"]
        rules = [i for i, name in enumerate(RULE_NAMES) if audit[name]["selected"]]
        for method, mode in (("baseline", "baseline"), ("fingerprint", "cosine"), ("soft_rules", "soft")):
            _, records = evaluate(x, pairs, pools, model, rules, mode)
            indexed = {r["seed_row"]: {v["candidate_row"]: v["score"] for v in r["candidates"]}
                       for r in records}
            threshold = four["metrics"][method]["threshold"]
            for item, info in included.items():
                seed, group = info["seed_row"], info["original_group"]
                for row in old_scores[METHODS[method]][seed]:
                    saved, replayed = row["score"], indexed[seed][row["candidate_row"]]
                    if saved is None or replayed is None:
                        assert saved is replayed
                    elif not math.isclose(saved, replayed, abs_tol=1e-5):
                        raise ValueError(f"Archived score mismatch for {item}/{method}")
                value = indexed[seed][info["candidate_row"]]
                previous = four["cases"][group]["methods"][method]["accepted_candidates"]
                new_accepted = value is not None and value >= threshold
                cases[item]["methods"][method] = dict(
                    fifth_score=value, fifth_accepted=new_accepted,
                    accepted_candidates=[*previous, *([{"id":item, "score":value}] if new_accepted else [])],
                    false_output=bool(previous or new_accepted),
                )
    for method in METHODS:
        n = len(cases)
        hits = sum(c["methods"][method]["false_output"] for c in cases.values())
        added = sum(
            c["methods"][method]["false_output"]
            and not four["cases"][c["original_group"]]["methods"][method]["false_output"]
            for c in cases.values()
        )
        totals[method] = dict(groups=n, false_output_groups=hits, rate=hits/n if n else None,
                              new_false_output_groups=added, threshold=four["metrics"][method]["threshold"])
    save(args.out, dict(
        dataset="weibo", candidates_per_group=5, included_groups=len(cases),
        protocol="frozen original candidate scores and thresholds; fifth candidate CPU inference with archived checkpoint; all five candidates labeled different",
        exclusions={i:labels[i]["label"] for i in labels if i not in included},
        metrics=totals, cases=cases,
    ))
    print(totals)


if __name__ == "__main__":
    main()
