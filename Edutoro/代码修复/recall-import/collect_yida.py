"""Collect anonymous exam-memory listings, with a strict total budget.
No login tokens are read. Existing records and provenance are preserved.
"""
import argparse
import datetime as dt
import json
from pathlib import Path
import subprocess
import time

URL = 'https://hcp-server.ieltsbro.com/hcp/base/examMemory/examMemoryListAllV2'
ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'outputs/yida-recalls'
# Exclude account/profile information from locally collected records.
FIELDS = ('memoryIdStr', 'memoryId', 'examScene', 'examPlace', 'examPlaceId',
          'examDate', 'auralPart', 'readPart', 'writePart', 'createDate', 'examType',
          'auralImages', 'readImages', 'writeImages', 'sectionList', 'passageList', 'taskList')

def save(path, value):
    temporary = path.with_suffix('.tmp')
    temporary.write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n')
    temporary.replace(path)

def fetch(exam_type, page):
    result = subprocess.run(['curl', '--fail-with-body', '--max-time', '25', '-sS', URL,
        '-H', 'Content-Type: application/json', '-H', 'source: 3', '-H', 'version: 2.1.9',
        '--data', json.dumps({'examType': exam_type, 'curPage': page})],
        check=True, capture_output=True, text=True)
    payload = json.loads(result.stdout)
    if payload.get('status') != 0:
        raise RuntimeError(f'Listing rejected: {payload.get("status")} {payload.get("message")}')
    content = payload.get('content')
    if not isinstance(content, dict) or not isinstance(content.get('list'), list):
        raise RuntimeError('Unexpected listing schema')
    return content

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--per-category', type=int, default=50)
    parser.add_argument('--total-limit', type=int, default=150)
    parser.add_argument('--computer-limit', type=int)
    parser.add_argument('--paper-limit', type=int)
    args = parser.parse_args()
    if not 0 < args.per_category <= args.total_limit <= 150 or any(v is not None and v < 0 for v in [args.computer_limit, args.paper_limit]):
        parser.error('Limits must be positive and total cannot exceed 150')
    OUT.mkdir(parents=True, exist_ok=True)
    metadata = {'source': URL, 'collectedAt': dt.datetime.now(dt.timezone.utc).isoformat(),
                'totalLimit': args.total_limit, 'categories': {}, 'speaking': 'pending source discovery'}
    previous_path = OUT / 'manifest.json'
    previous = json.loads(previous_path.read_text()) if previous_path.exists() else {}
    total = 0
    for category, exam_type in [('computer', 1), ('paper', 0)]:
        path = OUT / f'{category}.json'
        records = json.loads(path.read_text()) if path.exists() else []
        seen = {r['sourceId'] for r in records}
        previous_category = previous.get('categories', {}).get(category, {})
        page, reported_total = 1, previous_category.get('reportedTotal')
        requested = args.computer_limit if category == 'computer' else args.paper_limit
        target = min(requested if requested is not None else args.per_category, args.total_limit - total)
        if len(records) > target:
            raise RuntimeError('Existing records exceed requested budget; refusing to truncate')
        while len(records) < target:
            content = fetch(exam_type, page)
            reported_total = content.get('total')
            batch = content['list']
            if not batch:
                break
            added = 0
            for item in batch:
                key = str(item.get('memoryIdStr') or item.get('memoryId') or '')
                if not key:
                    raise RuntimeError('Record is missing its source ID')
                if key in seen:
                    continue
                seen.add(key)
                records.append({'sourceId': key, 'category': category, 'sourceUrl': URL,
                                **{k: item[k] for k in FIELDS if k in item}})
                added += 1
                if len(records) >= target:
                    break
            save(OUT / f'{category}.json', records)
            print(f'{category}: {len(records)}/{target} (page {page})', flush=True)
            if page > 1 and not added and not records:
                raise RuntimeError('Pagination repeated without new records')
            if page > 1000:
                raise RuntimeError('Pagination safety limit exceeded')
            page += 1
            time.sleep(1)
        total += len(records)
        metadata['categories'][category] = {'saved': len(records), 'reportedTotal': reported_total,
            'pagesFetched': max(page - 1, previous_category.get('pagesFetched', 0)), 'completeHistory': len(records) == reported_total}
        metadata['savedTotal'] = total
        save(OUT / 'manifest.json', metadata)
    print(f'Saved {total} unique records; speaking still pending.', flush=True)

if __name__ == '__main__':
    main()
