"""Evaluate archived post-history rules without opening the fixed test split for tuning."""

import argparse
import csv
import json
import re
import unicodedata
from collections import Counter, defaultdict
from difflib import SequenceMatcher
from pathlib import Path

from history_audit import publication_time

CUTOFFS = {"text_bigram": (.08, .12, .18, .25, .35), "image_sha256": (1.0,)}


def norm(text):
    return unicodedata.normalize("NFKC", text or "").casefold().strip()


def bigrams(text):
    cleaned = re.sub(r"https?://\S+|@[\w.-]+", " ", norm(text))
    return {part[i:i+2] for part in re.findall(r"[^\W_]+", cleaned)
            for i in range(len(part) - 1)}


def load(data):
    profiles = [{}, {}]
    snapshots = defaultdict(set)
    with (data / "候选账号对.csv").open(encoding="utf-8-sig") as stream:
        for key, row in enumerate(csv.DictReader(stream)):
            for side, platform in enumerate(("微博", "小红书")):
                path = (data / row[f"{platform}账号记录"]).resolve()
                if not path.is_relative_to(data) or not path.is_file():
                    continue
                record = json.loads(path.read_text(encoding="utf-8-sig"))
                avatar = record.get("avatar")
                avatar = avatar if isinstance(avatar, dict) else {}
                identity = record.get("account_id")
                if identity:
                    snapshots[side, str(identity)].add(
                        (record.get("finished_at"), avatar.get("collected_at"))
                    )
                images = defaultdict(set)
                for item in record.get("images", []):
                    if item.get("post_id") and item.get("sha256"):
                        images[str(item["post_id"])].add(item["sha256"])
                posts = {}
                for item in record.get("texts", []):
                    stamp = publication_time(item.get("published_at"))
                    text = item.get("text")
                    if not stamp or not item.get("post_id") or not isinstance(text, str):
                        continue
                    if item.get("text_role") not in (None, "", "original"):
                        continue
                    post = str(item["post_id"])
                    posts[post] = (stamp, bigrams(text), images[post])
                timeline = sorted(posts.values(), key=lambda x: x[0])
                profiles[side][key] = (norm(record.get("nickname")), timeline)
    inventory = []
    for side, values in enumerate(profiles):
        counts = Counter(len({p[0] for p in posts}) for _, posts in values.values())
        inventory.append(dict(records=len(values), unique_accounts=sum(s == side for s, _ in snapshots),
                              accounts_with_multiple_profile_snapshots=sum(
                                  s == side and len(v) > 1 for (s, _), v in snapshots.items()),
                              accounts_with_four_distinct_post_times=sum(v for k, v in counts.items() if k >= 4),
                              dated_posts=sum(len(posts) for _, posts in values.values()),
                              dated_posts_with_image=sum(bool(p[2]) for _, posts in values.values() for p in posts)))
    return profiles, inventory


def signals(left, right):
    result = {}
    for rule, field in (("text_bigram", 1), ("image_sha256", 2)):
        a, b = [set().union(*(post[field] for post in history)) for history in (left, right)]
        result[rule] = (len(a & b) / len(a | b) if field == 1 else float(bool(a & b))) if a and b else None
    return result


def rows_for(profiles, keys, pools=None):
    wb, xhs = profiles
    rows = []
    for key in keys:
        name, timeline = wb[key]
        mid = len(timeline) // 2
        early, late = timeline[:mid], timeline[mid:]
        source_ok = (len(early) >= 2 and len(late) >= 2 and early[-1][0] < late[0][0])
        order = lambda profile, others: sorted(
            others, key=lambda k: (-SequenceMatcher(None, name, profile[k][0]).ratio(), k))[:4]
        source_alt = order(wb, [k for k in keys if k != key])
        cross_alt = [i for i in pools[str(key)] if i != key] if pools else order(
            xhs, [k for k in keys if k != key])
        source = [signals(early, late)] + [
            signals(early, wb[i][1][len(wb[i][1])//2:]) for i in source_alt
        ] if source_ok else []
        # Same early seed history is used for both the source check and cross-platform matching.
        cross = [signals(early, xhs[i][1]) for i in [key, *cross_alt]]
        rows.append((source, cross))
    return rows


def metrics(rows, rule, threshold):
    hits = Counter()
    for source, cross in rows:
        s = [r[rule] for r in source]
        c = [r[rule] for r in cross]
        matches = lambda values: sum(v is not None and v >= threshold for v in values)
        validated = bool(s and matches(s[:1]) and not matches(s[1:])
                         and all(v is not None for v in s))
        hits["source_evaluable"] += bool(s and all(v is not None for v in s))
        hits["source_validated"] += validated
        hits["cross_evaluable"] += c[0] is not None
        hits["cross_target_hits_raw"] += matches(c[:1])
        hits["cross_alternative_hits_raw"] += matches(c[1:])
        if validated:
            hits["cross_target_hits_gated"] += matches(c[:1])
            hits["cross_alternative_hits_gated"] += matches(c[1:])
    tp, fp = hits["cross_target_hits_gated"], hits["cross_alternative_hits_gated"]
    return dict(hits, queries=len(rows), alternatives=sum(len(c)-1 for _, c in rows),
                gated_coverage=tp / len(rows), gated_precision=tp / (tp + fp) if tp + fp else None)


def passes(stats):
    return stats["gated_coverage"] >= .10 and (stats["gated_precision"] or 0) >= .75


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--data", type=Path, required=True)
    parser.add_argument("--splits", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    profiles, inventory = load(args.data.resolve())
    split = json.loads(args.splits.read_text())
    assert not set(split["train"]) & set(split["calibration"])
    assert not set(split["train"] + split["calibration"]) & set(split["test"])
    train = rows_for(profiles, split["train"])
    calibration = rows_for(profiles, split["calibration"])
    report = dict(weibo=inventory[0], xiaohongshu=inventory[1],
                  protocol=dict(minimum_coverage=.10, minimum_precision=.75,
                                source_gate="early-to-late same account hit, all four nickname-near backgrounds evaluable and no hit",
                                cross_gate="weak target precision and coverage among source-validated queries",
                                threshold_selection="maximize gated coverage and precision on train among passing thresholds",
                                test="fixed test candidate pools, only for rules passing calibration"), rules={})
    for rule, grid in CUTOFFS.items():
        trials = [(t, metrics(train, rule, t)) for t in grid]
        viable = [(t, m) for t, m in trials if passes(m)]
        chosen = max(viable or trials, key=lambda r: (r[1]["gated_coverage"], r[1]["gated_precision"] or 0, r[0]))
        threshold, _ = chosen
        check = metrics(calibration, rule, threshold)
        selected = bool(viable) and passes(check)
        result = dict(training_trials=dict(trials), threshold=threshold, calibration=check,
                      passed_training=bool(viable), selected=selected)
        if selected:
            result["test"] = metrics(rows_for(profiles, split["test"], split["test_pools"]), rule, threshold)
        report["rules"][rule] = result
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(report, ensure_ascii=False, indent=2, allow_nan=False) + "\n")


if __name__ == "__main__":
    main()
