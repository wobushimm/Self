"""Prepare a blinded local review and score independently submitted labels."""

import argparse
import csv
import html
import json
import random
import re
import unicodedata
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
RESULTS = ROOT / "results/autodl"
OUT = ROOT / "results/human_review"
ARCHIVE = Path("/Volumes/Lenovo/fj算法/算法")
METHODS = {
    "baseline": "nickname_avatar_baseline",
    "fingerprint": "fingerprint",
    "soft_rules": "soft_rules",
}
LABELS = {"same": "同一人", "different": "不同人", "uncertain": "证据不足"}


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def save(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def weibo_profiles(base):
    profiles = {}
    with (base / "候选账号对.csv").open(encoding="utf-8-sig") as stream:
        for key, row in enumerate(csv.DictReader(stream)):
            for side, platform in enumerate(("微博", "小红书")):
                path = base / row[f"{platform}账号记录"]
                try:
                    account = read(path / "account.json" if path.is_dir() else path)
                except FileNotFoundError:
                    continue
                profiles[key, side] = (
                    account.get("nickname"), account.get("account_id"), account.get("profile_url")
                )
    return profiles


def uil_profiles(workbook):
    from inspect_inputs import worksheet

    accounts = {
        (r["平台"], r["账号键"]): r
        for r in worksheet(workbook, "账号与内容归属表")
        if r["记录类型"] == "账号汇总" and r["账号键"]
    }
    clues = sorted({
        (r["Foursquare账号键"], r["Twitter账号键"])
        for r in worksheet(workbook, "跨平台同源核验表")
        if r["Foursquare账号键"] and r["Twitter账号键"]
        and r["同源核验状态"] == "只有线索"
        and r["人工审查状态"] not in ("此账号不存在", "此账号被冻结")
    })
    source_count = Counter(a for a, _ in clues)
    target_count = Counter(b for _, b in clues)
    profiles = {}
    for i, (a, b) in enumerate(clues):
        if source_count[a] != 1 or target_count[b] != 1:
            continue
        pair = [accounts.get(("foursquare", a), {}), accounts.get(("twitter", b), {})]
        names = [r.get("显示昵称") for r in pair]
        if any(not isinstance(n, str) or not unicodedata.normalize("NFKC", n).strip() for n in names):
            continue
        fs_id = str(a).removeprefix("foursquare:")
        username = str(pair[1].get("真实用户名字段") or "").removeprefix("@")
        profiles[i, 0] = (
            names[0], fs_id,
            f"https://foursquare.com/user/{fs_id}" if re.fullmatch(r"[0-9]+", fs_id) else "",
        )
        profiles[i, 1] = (
            names[1], username or str(b),
            f"https://x.com/{username}" if re.fullmatch(r"[A-Za-z0-9_]{1,15}", username) else "",
        )
    return profiles


def profile_html(profile):
    name, identifier, url = profile
    label = html.escape(str(name or "没有记录昵称"))
    id_text = html.escape(str(identifier or "无"))
    url = url or ""
    if urlsplit(url).scheme in {"https", "http"} and urlsplit(url).hostname:
        link = f'<a href="{html.escape(url, quote=True)}" target="_blank" rel="noopener noreferrer">查看主页</a>'
    else:
        link = "请按账号标识核对档案"
    return f"<strong>{label}</strong><br><small>账号标识 {id_text}</small><br>{link}"


def prepare(archive):
    OUT.mkdir(parents=True, exist_ok=True)
    if (OUT / "scoring_key.json").exists() or (OUT / "review.html").exists():
        raise SystemExit("本批次已经生成，请保留原盲审文件与评分键。")
    rng = random.Random(20261208)
    manifest, sections = {}, []
    for code, title, inputs in (
        ("weibo", "微博 × 小红书", weibo_profiles(archive / "跨平台账号数据集_200组_20261123")),
        ("uil", "Foursquare × Twitter", uil_profiles(
            archive / "关联账号对整理情况/账号关联与可用性核验.xlsx")),
    ):
        folder = RESULTS / f"{code}_training_v1"
        pools = read(folder / "splits.json")["test_pools"]
        records = read(folder / "rankings.json")
        rankings = {
            name: {str(r["seed_row"]): r["candidates"] for r in records[key]}
            for name, key in METHODS.items()
        }
        thresholds = read(RESULTS / "rejection" / code / "metrics.json")["methods"]
        assert {i for i, side in inputs if side == 0} >= set(map(int, pools))
        for number, seed in enumerate(rng.sample(sorted(pools, key=int), 10), 1):
            group = f"{code.upper()}-{number:02}"
            candidates = pools[seed][:]
            assert len(candidates) == len(set(candidates)) == 5
            rng.shuffle(candidates)
            ids = {c: f"{group}-{letter}" for c, letter in zip(candidates, "ABCDE")}
            outputs = {}
            for method, ranked in rankings.items():
                rows = ranked[seed]
                assert set(candidates) == {r["candidate_row"] for r in rows}
                best = next(r for r in rows if r["retained"])
                outputs[method] = {
                    "top1": ids[best["candidate_row"]],
                    "accepted": best["score"] >= thresholds[method]["threshold"],
                }
            manifest[group] = dict(dataset=code, ids=list(ids.values()), outputs=outputs)
            body = []
            for c, item in ids.items():
                options = "".join(f'<option value="{k}">{v}</option>' for k, v in LABELS.items())
                body.append(f'<tr data-id="{item}"><td>{item[-1]}</td><td>{profile_html(inputs[c, 1])}</td>'
                            f'<td><select aria-label="{item} 判定"><option value="">待核验</option>{options}</select></td>'
                            f'<td><textarea aria-label="{item} 证据" rows="2"></textarea></td></tr>')
            sections.append(f'<section><h2>{title} · {group}</h2><p>源账号<br>'
                            f'{profile_html(inputs[int(seed), 0])}</p>'
                            '<table><thead><tr><th>候选</th><th>目标账号</th><th>判定</th><th>证据或缺失原因</th>'
                            f'</tr></thead><tbody>{"".join(body)}</tbody></table></section>')
    template = (ROOT / "human_review_template.html").read_text(encoding="utf-8")
    (OUT / "review.html").write_text(template.replace("<!--GROUPS-->", "\n".join(sections)), encoding="utf-8")
    save(OUT / "scoring_key.json", manifest)
    print(f"{len(manifest)} groups, {sum(len(g['ids']) for g in manifest.values())} pairs")


def evaluate(labels_file):
    manifest = read(OUT / "scoring_key.json")
    reviews = read(labels_file)
    valid_ids = {i for g in manifest.values() for i in g["ids"]}
    if not isinstance(reviews, dict) or set(reviews) != valid_ids:
        raise ValueError("核验文件的候选编号与本批次不一致")
    for row in reviews.values():
        if row["label"] not in LABELS and row["label"] != "":
            raise ValueError("无效标签")
        if row["label"] and not row["evidence"].strip():
            raise ValueError("每条已填写的判定必须有证据或缺失原因")
    report = {}
    for code in ("weibo", "uil"):
        groups = [g for g in manifest.values() if g["dataset"] == code]
        complete = [g for g in groups if all(reviews[i]["label"] in ("same", "different") for i in g["ids"])]
        absent = [g for g in complete if all(reviews[i]["label"] == "different" for i in g["ids"])]
        present = [g for g in complete if g not in absent]
        joint = [
            g for g in groups
            if all(reviews[v["top1"]]["label"] in ("same", "different")
                   for v in g["outputs"].values())
        ]
        metrics = {}
        for method in METHODS:
            top = [reviews[g["outputs"][method]["top1"]]["label"] for g in groups]
            decided = top.count("same") + top.count("different")
            metrics[method] = dict(
                top1_confirmed_same=top.count("same"),
                top1_decidable=decided,
                top1_unresolved=len(groups)-decided,
                top1_agreement=top.count("same")/decided if decided else None,
                accepted_correct_when_present=sum(
                    g["outputs"][method]["accepted"]
                    and reviews[g["outputs"][method]["top1"]]["label"] == "same" for g in present),
                false_output_when_absent=sum(g["outputs"][method]["accepted"] for g in absent),
                false_output_rate_when_absent=(
                    sum(g["outputs"][method]["accepted"] for g in absent) / len(absent)
                    if absent else None),
            )
        report[code] = dict(
            groups=len(groups), pair_labels=dict(Counter(reviews[i]["label"] or "pending"
                         for g in groups for i in g["ids"])),
            fully_decidable_groups=len(complete), confirmed_no_match_groups=len(absent),
            confirmed_match_groups=len(present),
            groups_with_any_confirmed_match=sum(
                any(reviews[i]["label"] == "same" for i in g["ids"]) for g in groups
            ),
            common_decidable_top1=dict(
                groups=len(joint),
                hits={method: sum(reviews[g["outputs"][method]["top1"]]["label"] == "same"
                                  for g in joint) for method in METHODS},
            ),
            metrics=metrics,
        )
    save(OUT / "metrics.json", report)
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--archive", type=Path, default=ARCHIVE)
    parser.add_argument("--labels", type=Path)
    args = parser.parse_args()
    if args.labels:
        evaluate(args.labels)
    else:
        prepare(args.archive)
