"""Measure display-name ranking agreement with UIL self-reported link clues."""

import argparse
import json
import random
from pathlib import Path

from inspect_inputs import worksheet
from weak_baseline import similarities


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--workbook", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    names = {}
    for row in worksheet(args.workbook, "账号与内容归属表"):
        name = row["显示昵称"]
        if row["记录类型"] == "账号汇总" and row["账号键"] and isinstance(name, str):
            names[row["平台"], row["账号键"]] = name.casefold().strip()

    pairs = set()
    targets_by_seed = {}
    for row in worksheet(args.workbook, "跨平台同源核验表"):
        seed, target = row["Foursquare账号键"], row["Twitter账号键"]
        if seed and target:
            targets_by_seed.setdefault(seed, set()).add(target)
        if (
            row["同源核验状态"] == "只有线索"
            and row["人工审查状态"] not in ("此账号不存在", "此账号被冻结")
            and seed
            and target
        ):
            pairs.add((seed, target))

    targets = sorted(
        key for (platform, key), name in names.items() if platform == "twitter" and name
    )
    rng = random.Random(29)
    ranks = []
    for seed, target in sorted(pairs):
        a = names.get(("foursquare", seed))
        b = names.get(("twitter", target))
        if not a or not b:
            continue
        pool = [key for key in targets if key not in targets_by_seed[seed]]
        candidates = rng.sample(pool, 4) + [target]
        rng.shuffle(candidates)
        candidates.sort(
            key=lambda key: similarities((a, None), (names["twitter", key], None))[0],
            reverse=True,
        )
        ranks.append(candidates.index(target) + 1)

    if not ranks:
        raise ValueError("No UIL clue pairs with display names on both sides")
    result = dict(
        interpretation="agreement with unverified link clues using display names only",
        pairs_with_link_clues=len(pairs),
        evaluated_pairs=len(ranks),
        candidate_pool=5,
        top1=ranks.count(1) / len(ranks),
        mrr=sum(1 / rank for rank in ranks) / len(ranks),
        random_seed=29,
    )
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(result, indent=2))
    print(args.out.read_text())


if __name__ == "__main__":
    main()
