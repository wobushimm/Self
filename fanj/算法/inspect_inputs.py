"""Check local labels and summarize the two archives without exposing account IDs."""

import argparse
import csv
import json
from collections import Counter
from pathlib import Path

from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parent


def worksheet(path, title):
    book = load_workbook(path, read_only=True, data_only=True)
    try:
        sheet = book[title]
        sheet.reset_dimensions()
        rows = iter(sheet.values)
        fields = next(rows)
        for row in rows:
            yield dict(zip(fields, row))
    finally:
        book.close()


def csv_rows(path):
    with path.open(encoding="utf-8-sig", newline="") as stream:
        yield from csv.DictReader(stream)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--archive", type=Path, default=Path("/Volumes/Lenovo/fj算法/算法")
    )
    parser.add_argument("--out", type=Path, default=ROOT / "results/input_status.json")
    args = parser.parse_args()
    rows = list(worksheet(ROOT / "账号对应清单（200行）.xlsx", "账号对应清单"))
    report = dict(
        local_mapping_rows=len(rows),
        distinct_nonempty={
            k: len({r[k] for r in rows if r.get(k)})
            for k in ("创作者编号", "微博主页", "小红书主页")
        },
    )
    report["archive"] = str(args.archive)
    report["archive_available"] = args.archive.is_dir()
    if report["archive_available"]:
        first = args.archive / "跨平台账号数据集_200组_20261123"
        catalog = list(csv_rows(first / "候选账号对.csv"))
        paths = [
            first / r[k] for r in catalog for k in ("微博账号记录", "小红书账号记录")
        ]
        report["weibo_xhs"] = dict(
            candidate_pairs=len(catalog),
            referenced_records_found=sum(p.exists() for p in paths),
            accounts=sum(1 for _ in csv_rows(first / "全量账号汇总.csv")),
            post_index_rows=sum(1 for _ in csv_rows(first / "全量帖子来源索引.csv")),
        )
        audit = args.archive / "关联账号对整理情况"
        uil = worksheet(audit / "账号关联与可用性核验.xlsx", "跨平台同源核验表")
        report["uil_relation_status"] = dict(Counter(r["同源核验状态"] for r in uil))
        import pyarrow.parquet as pq

        report["uil_post_rows"] = {
            name: pq.ParquetFile(audit / name).metadata.num_rows
            for name in ("帖子归属明细.parquet", "帖子归属异常.parquet")
        }
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(report, ensure_ascii=False, indent=2))
    print(args.out.read_text())


if __name__ == "__main__":
    main()
