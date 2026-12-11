"""Evaluate agreement with the Weibo/Xiaohongshu candidate list using nicknames and avatar dHash."""

import argparse
import csv
import json
import random
import unicodedata
from difflib import SequenceMatcher
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent


def avatar_dhash(path):
    try:
        with Image.open(path) as image:
            gray = (
                ImageOps.exif_transpose(image)
                .convert("L")
                .resize((9, 8), Image.Resampling.LANCZOS)
            )
            pixels = list(gray.getdata())
            return sum(
                int(pixels[y * 9 + x] > pixels[y * 9 + x + 1]) << (8 * y + x)
                for y in range(8)
                for x in range(8)
            )
    except (OSError, Image.DecompressionBombError):
        return None


def account(base, relative):
    base = base.resolve()
    path = (base / relative).resolve()
    if path.is_dir():
        path = path / "account.json"
    if not path.is_relative_to(base):
        raise ValueError("Index path outside dataset")
    record = json.loads(path.read_text(encoding="utf-8-sig"))
    name = (
        unicodedata.normalize("NFKC", record.get("nickname") or "").casefold().strip()
    )
    avatar = record.get("avatar")
    relative_image = avatar.get("file") if isinstance(avatar, dict) else avatar
    code = None
    if isinstance(relative_image, str) and relative_image:
        imgpath = (path.parent / relative_image).resolve()
        if not imgpath.is_relative_to(path.parent):
            raise ValueError("Avatar path outside account directory")
        code = avatar_dhash(imgpath)
    return name, code


def similarities(a, b):
    name = (
        SequenceMatcher(None, a[0], b[0], autojunk=False).ratio()
        if a[0] and b[0]
        else None
    )
    image = (
        1 - (a[1] ^ b[1]).bit_count() / 64
        if a[1] is not None and b[1] is not None
        else None
    )
    available = [v for v in (name, image) if v is not None]
    return name, image, sum(available) / len(available) if available else None


def sample_candidates(pool, target, rng, nuisance_score=None):
    """Select four alternatives, optionally favoring similar display names."""
    if nuisance_score is None:
        alternatives = rng.sample(pool, 4)
    else:
        rng.shuffle(pool)
        alternatives = sorted(pool, key=nuisance_score, reverse=True)[:4]
        if len(alternatives) < 4:
            raise ValueError("Fewer than four alternative candidates")
    candidates = alternatives + [target]
    rng.shuffle(candidates)
    return candidates


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--data", type=Path, required=True)
    parser.add_argument(
        "--out", type=Path, default=ROOT / "results" / "weibo_xhs_baseline.json"
    )
    parser.add_argument(
        "--hard",
        action="store_true",
        help="Use the four most similar nicknames as alternatives",
    )
    args = parser.parse_args()
    base = args.data.resolve()
    with (base / "候选账号对.csv").open(encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f))
    pairs = []
    missing_records = 0
    for row in rows:
        try:
            seed = account(base, row["微博账号记录"])
            candidate = account(base, row["小红书账号记录"])
        except FileNotFoundError:
            missing_records += 1
            continue
        pairs.append((seed, candidate))
    if len(pairs) < 5:
        raise ValueError("At least five indexed pairs are required")
    rng = random.Random(29)
    reciprocal, top, coverage = 0, 0, 0
    for i, (seed, _) in enumerate(pairs):
        pool = [j for j in range(len(pairs)) if i != j]

        def name_similarity(j):
            target_name = pairs[j][1][0]
            return similarities((seed[0], None), (target_name, None))[0] or 0.0

        candidates = sample_candidates(
            pool, i, rng, name_similarity if args.hard else None
        )
        scores = [(j, similarities(seed, pairs[j][1])[2]) for j in candidates]
        observed = sorted(
            ((j, s) for j, s in scores if s is not None),
            key=lambda item: item[1],
            reverse=True,
        )
        rank = next((k for k, (j, _) in enumerate(observed, 1) if j == i), 0)
        if rank:
            coverage += 1
            top += rank == 1
            reciprocal += 1 / rank
    result = dict(
        interpretation="agreement with unverified candidate pairs",
        indexed_pairs=len(rows),
        pairs_missing_records=missing_records,
        pairs=len(pairs),
        scorable_listed_pairs=coverage,
        top1=top / len(pairs),
        mrr=reciprocal / len(pairs),
        candidate_pool=5,
        alternative_selection="closest_by_nickname" if args.hard else "random",
        random_seed=29,
    )
    args.out.parent.mkdir(exist_ok=True, parents=True)
    args.out.write_text(json.dumps(result, indent=2))
    print(args.out.read_text())


if __name__ == "__main__":
    main()
