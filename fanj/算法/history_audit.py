"""Audit archived histories and validate a publication-time rule on fixed splits."""

import argparse
import csv
import json
from datetime import datetime, timedelta, timezone
from pathlib import Path

CHINA = timezone(timedelta(hours=8))
THRESHOLD_HOURS = 2


def publication_time(value):
    value = str(value or "").strip()
    try:
        if len(value) == 13 and value.isdecimal():
            parsed = datetime.fromtimestamp(int(value) / 1000, timezone.utc)
        elif len(value) == 10 and value.isdecimal():
            parsed = datetime.fromtimestamp(int(value), timezone.utc)
        else:
            try:
                parsed = datetime.strptime(value, "%a %b %d %H:%M:%S %z %Y")
            except ValueError:
                parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
        if parsed.tzinfo is not None and 2000 <= parsed.year <= 2100:
            return parsed.astimezone(CHINA)
    except (ValueError, OverflowError, OSError):
        pass
    return None


def load(base):
    records = [{}, {}]
    totals = [{}, {}]
    with (base / "候选账号对.csv").open(encoding="utf-8-sig", newline="") as stream:
        for key, row in enumerate(csv.DictReader(stream)):
            for side, column in enumerate(("微博账号记录", "小红书账号记录")):
                path = (base / row[column]).resolve()
                if not path.is_relative_to(base) or not path.is_file():
                    continue
                j = json.loads(path.read_text(encoding="utf-8-sig"))
                posts = {
                    t["post_id"]: t.get("published_at")
                    for t in j.get("texts", [])
                    if t.get("post_id")
                }
                times = sorted(
                    dt
                    for v in posts.values()
                    if (dt := publication_time(v)) is not None
                )
                records[side][key] = times
                totals[side][key] = (
                    len(posts),
                    bool(j.get("nickname")),
                    bool(j.get("avatar")),
                )
    return records, totals


def distance(a, b):
    if len(a) < 2 or len(b) < 2:
        return None

    def nearest(left, right):
        def hour(dt):
            return dt.hour + dt.minute / 60 + dt.second / 3600

        return sum(
            min(min(abs(hour(x) - hour(y)), 24 - abs(hour(x) - hour(y))) for y in right)
            for x in left
        ) / len(left)

    return (nearest(a, b) + nearest(b, a)) / 2


def check(positives, alternatives):
    vh = [d for d in positives if d is not None]
    ah = [d for d in alternatives if d is not None]
    tp = sum(d <= THRESHOLD_HOURS for d in vh)
    fp = sum(d <= THRESHOLD_HOURS for d in ah)
    return dict(
        positive_pairs=len(positives),
        evaluable_positives=len(vh),
        positive_hits=tp,
        alternatives=len(alternatives),
        evaluable_alternatives=len(ah),
        alternative_hits=fp,
        coverage=tp / len(positives) if positives else 0,
        precision=tp / (tp + fp) if tp + fp else 0,
        positive_hit_rate=tp / len(vh) if vh else None,
        alternative_hit_rate=fp / len(ah) if ah else None,
    )


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--data", type=Path, required=True)
    parser.add_argument("--splits", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    records, totals = load(args.data.resolve())
    splits = json.loads(args.splits.read_text())
    report = dict(
        feature="publication hour in UTC+08:00",
        threshold_hours=THRESHOLD_HOURS,
        threshold_definition="mean bidirectional nearest circular hour distance",
        snapshot_limit="single archived profile per account; posts only give time history",
    )
    for i, platform in enumerate(("weibo", "xiaohongshu")):
        values = records[i]
        report[platform] = dict(
            records=len(values),
            posts=sum(v[0] for v in totals[i].values()),
            usable_timestamps=sum(map(len, values.values())),
            at_least_two=sum(len(v) >= 2 for v in values.values()),
            at_least_four=sum(len(v) >= 4 for v in values.values()),
            nickname_snapshots=sum(v[1] for v in totals[i].values()),
            avatar_snapshots=sum(v[2] for v in totals[i].values()),
        )
    wb, xhs = records
    calibration = splits["calibration"]
    # Split each known Weibo history chronologically; use other Weibo accounts as background.
    eligible = {key: wb[key] for key in calibration if len(wb[key]) >= 4}
    halves = {key: (v[: len(v) // 2], v[len(v) // 2 :]) for key, v in eligible.items()}
    source = check(
        [distance(left, right) for left, right in halves.values()],
        [
            distance(left, right)
            for key, (left, _) in halves.items()
            for other, (_, right) in halves.items()
            if key != other
        ],
    )
    cross = check(
        [distance(wb[key], xhs[key]) for key in calibration],
        [
            distance(wb[key], xhs[other])
            for key in calibration
            for other in calibration
            if key != other
        ],
    )
    report["weibo_split_history"] = source
    report["cross_platform_weak_calibration"] = cross
    # Require both source verification and the same coverage/precision gate as earlier rules.
    report["selected"] = all(
        v["coverage"] >= 0.1 and v["precision"] >= 0.75 for v in (source, cross)
    )
    if report["selected"]:
        pools = splits["test_pools"]
        report["fixed_candidate_test"] = check(
            [distance(wb[int(k)], xhs[int(k)]) for k in pools],
            [
                distance(wb[int(k)], xhs[j])
                for k, pool in pools.items()
                for j in pool
                if j != int(k)
            ],
        )
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(report, indent=2))
    print(args.out.read_text())


if __name__ == "__main__":
    main()
