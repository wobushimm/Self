"""Train the identity model on one-to-one UIL link clues using display names."""

import argparse
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path

from inspect_inputs import worksheet
from real_weibo import run


def load_pairs(workbook):
    names = {}
    for row in worksheet(workbook, "账号与内容归属表"):
        name = row["显示昵称"]
        if row["记录类型"] == "账号汇总" and row["账号键"] and isinstance(name, str):
            names[row["平台"], row["账号键"]] = (
                unicodedata.normalize("NFKC", name).casefold().strip()
            )
    clues = set()
    known = defaultdict(set)
    for row in worksheet(workbook, "跨平台同源核验表"):
        seed, target = row["Foursquare账号键"], row["Twitter账号键"]
        if seed and target:
            known[seed].add(target)
        if (
            seed
            and target
            and row["同源核验状态"] == "只有线索"
            and row["人工审查状态"]
            not in (
                "此账号不存在",
                "此账号被冻结",
            )
        ):
            clues.add((seed, target))
    source_counts = Counter(source for source, _ in clues)
    target_counts = Counter(target for _, target in clues)
    pairs, source_by_key, target_keys = {}, {}, {}
    exclusions = Counter()
    for key, (seed, target) in enumerate(sorted(clues)):
        if source_counts[seed] != 1 or target_counts[target] != 1:
            exclusions["ambiguous_endpoints"] += 1
            continue
        left, right = names.get(("foursquare", seed)), names.get(("twitter", target))
        if not left or not right:
            exclusions["missing_display_name"] += 1
            continue
        pairs[key] = ((left, None), (right, None))
        source_by_key[key] = seed
        target_keys[target] = key
    excluded = {
        key: {target_keys[target] for target in known[seed] if target in target_keys}
        for key, seed in source_by_key.items()
    }
    metadata = dict(
        dataset="UIL Foursquare-Twitter",
        features="display names only",
        baseline="display name SequenceMatcher",
        indexed_groups=len(clues),
        excluded_groups=dict(exclusions),
        split_constraint="each retained source and target appears only once",
    )
    return pairs, excluded, metadata


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--workbook", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    pairs, excluded, metadata = load_pairs(args.workbook)
    run(pairs, args.out, metadata, excluded, batch_size=128, epochs=30)


if __name__ == "__main__":
    main()
