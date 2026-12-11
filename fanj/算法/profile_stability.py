"""Measure nickname and avatar stability from two or more local observations."""

import argparse
import hashlib
import json
import re
import unicodedata
from collections import Counter, defaultdict
from datetime import date, datetime
from difflib import SequenceMatcher
from pathlib import Path

from weak_baseline import avatar_dhash

ROOT = Path(__file__).resolve().parent
AVATAR_THRESHOLD = .85
CONTROL_DAYS = 7


def day(value):
    if not value:
        return None
    if len(value) == 10:
        return date.fromisoformat(value)
    return datetime.fromisoformat(value.replace("Z", "+00:00")).date()


def read_archive(folder):
    for p in sorted(folder.rglob("account.json")):
        row = json.loads(p.read_text(encoding="utf-8-sig"))
        avatar = row.get("avatar") or {}
        yield {
            "platform": row["platform"], "account_id": row.get("account_id"),
            "captured_at": row.get("finished_at"), "nickname": row.get("nickname"),
            "avatar_captured_at": avatar.get("collected_at"),
            "avatar_file": avatar.get("file"), "profile_url": row.get("profile_url"),
        }, p.parent


def read_followup(path):
    with path.open(encoding="utf-8-sig") as stream:
        for line in stream:
            if line.strip():
                yield json.loads(line), path.parent


def filename(folder, relative):
    p = (folder / relative).resolve()
    if not p.is_relative_to(folder.resolve()):
        raise ValueError("Avatar path must stay inside the snapshot directory")
    return p


def normalize(name):
    return unicodedata.normalize("NFKC", name).casefold().strip()


def stem(name):
    return re.sub(r"[0-9]+$", "", normalize(name))


def samples(series):
    """Return one earliest/latest pair per identity with distinct dates."""
    first_last = {}
    for key, obs in series.items():
        dated = sorted(obs.items())
        if len(dated) >= 2:
            first_last[key] = (dated[0], dated[-1])
    return first_last


def proportion(predicate, pairs):
    hits = sum(predicate(a, b) for a, b in pairs)
    return dict(hits=hits, pairs=len(pairs), rate=hits / len(pairs) if pairs else None)


def evaluate(series, tag):
    pairs = []
    for start, end in samples(series).values():
        pairs.append((start[1], end[1], (end[0]-start[0]).days))
    gates = (
        {"raw_exact": lambda a, b: a == b,
         "normalized_exact": lambda a, b: normalize(a) == normalize(b),
         "nickname_stem": lambda a, b: bool(stem(a)) and stem(a) == stem(b)}
        if tag == "nickname" else
        {"sha256_exact": lambda a, b: a[0] == b[0],
         "dhash_similarity_at_least_0_85": lambda a, b: 1 - (a[1]^b[1]).bit_count()/64 >= AVATAR_THRESHOLD}
    )
    buckets = {"all": pairs, "1_to_6_days": [p for p in pairs if p[2] < 7],
               "7_to_29_days": [p for p in pairs if 7 <= p[2] < 30],
               "30_plus_days": [p for p in pairs if p[2] >= 30]}
    return {k: dict(
        date_gap_days=[min(p[2] for p in v), max(p[2] for p in v)] if v else None,
        rules={name: proportion(gate, [(a,b) for a,b,_ in v]) for name,gate in gates.items()},
    ) for k,v in buckets.items()}, gates


def controls(nicknames, avatars, gates):
    pairs = {"nickname": [], "avatar": []}
    for key, ((start_day, anchor), (end_day, _)) in samples(nicknames).items():
        nearby = []
        for other, obs in nicknames.items():
            if other == key or other[0] != key[0]:
                continue
            dates = [d for d in obs if d > start_day and abs((d-end_day).days) <= CONTROL_DAYS]
            if dates:
                d = min(dates, key=lambda d: (abs((d-end_day).days), d))
                score = SequenceMatcher(None, normalize(anchor), normalize(obs[d]), autojunk=False).ratio()
                nearby.append((-score, other, d, obs[d]))
        for _, other, d, name in sorted(nearby)[:4]:
            pairs["nickname"].append((anchor, name))
            av_a = avatars.get(key, {}).get(start_day)
            av_b = avatars.get(other, {}).get(d)
            if av_a is not None and av_b is not None:
                pairs["avatar"].append((av_a, av_b))
    return {tag: {name: proportion(gate, pairs[tag]) for name, gate in rules.items()}
            for tag, rules in gates.items()}


def add(series, key, date_value, value):
    if date_value is None or value is None:
        return
    current = series[key]
    if date_value in current and current[date_value] != value:
        raise ValueError(f"Conflicting {key[0]} observations on {date_value}")
    current[date_value] = value


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--archive", type=Path, required=True)
    parser.add_argument("--followup", type=Path, action="append", default=[])
    parser.add_argument("--out", type=Path, default=ROOT / "results/history/profile_stability.json")
    parser.add_argument("--collection-template", type=Path)
    args = parser.parse_args()
    nicknames, avatars = defaultdict(dict), defaultdict(dict)
    observed = defaultdict(set)
    archive = list(read_archive(args.archive))
    if not archive:
        raise ValueError("No account.json files found in archive")
    roster = {}
    for row, _ in archive:
        if row["account_id"]:
            key = (row["platform"], str(row["account_id"]))
            roster[key] = dict(platform=key[0], account_id=key[1],
                               profile_url=row.get("profile_url"), captured_at=None,
                               nickname=None, avatar_file=None)
    def record(row, folder, key, captured):
        if captured is not None:
            observed[key].add(captured)
        name = row.get("nickname")
        if isinstance(name, str) and normalize(name):
            add(nicknames, key, captured, name)
        if row.get("avatar_file"):
            path = filename(folder, row["avatar_file"])
            signature = avatar_dhash(path)
            if signature is not None:
                add(avatars, key, day(row.get("avatar_captured_at")) or captured,
                    (hashlib.sha256(path.read_bytes()).digest(), signature))

    for row, folder in archive:
        key = (row["platform"], str(row["account_id"]))
        if key in roster:
            record(row, folder, key, day(row.get("captured_at")))
    baseline_dates = {key: set(dates) for key, dates in observed.items()}
    followup_counts = defaultdict(Counter)
    followup_new_accounts = defaultdict(set)
    for path in args.followup:
        for row, folder in read_followup(path):
            key = (row["platform"], str(row["account_id"]))
            counts = followup_counts[key[0]]
            counts["rows_read"] += 1
            if key not in roster:
                counts["unknown_account_rows"] += 1
                continue
            try:
                captured = day(row.get("captured_at"))
            except (ValueError, TypeError):
                counts["invalid_capture_date_rows"] += 1
                continue
            if captured is None:
                counts["missing_capture_date_rows"] += 1
                continue
            prior = baseline_dates.get(key, set())
            if captured in prior:
                counts["same_day_as_archive_rows"] += 1
                continue
            if prior:
                followup_new_accounts[key[0]].add(key)
            counts["accepted_dated_rows"] += 1
            record(row, folder, key, captured)
    report = {}
    for platform in sorted({key[0] for key in roster}):
        keys = [k for k in roster if k[0] == platform]
        ns = {k: nicknames[k] for k in keys if k in nicknames}
        av = {k: avatars[k] for k in keys if k in avatars}
        n_metrics, n_rules = evaluate(ns, "nickname")
        a_metrics, a_rules = evaluate(av, "avatar")
        dates = [d for k in keys for d in observed[k]]
        report[platform] = dict(
            archived_accounts=len(keys), accounts_with_dated_nickname=len(ns),
            accounts_with_dated_readable_avatar=len(av),
            accounts_with_multiple_capture_dates=sum(len(observed[k]) >= 2 for k in keys),
            profile_capture_date_range=[str(min(dates)), str(max(dates))] if dates else None,
            followup_intake=dict(followup_counts[platform]),
            accounts_with_distinct_dated_followup=len(followup_new_accounts[platform]),
            nickname=n_metrics, avatar=a_metrics,
            similar_nickname_controls=controls(ns, av, {"nickname": n_rules, "avatar": a_rules}),
        )
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    if args.collection_template:
        with args.collection_template.open("x", encoding="utf-8") as out:
            for row in roster.values():
                out.write(json.dumps(row, ensure_ascii=False) + "\n")


if __name__ == "__main__":
    main()
