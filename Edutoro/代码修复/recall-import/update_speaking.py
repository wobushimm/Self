"""Import a bounded batch of public oral memories, preserving existing records."""
import datetime as dt
import html
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import subprocess
import time

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'outputs/yida-recalls'
TARGET = ROOT / '代码修复/server-review/src/data/recalls.json'
URL = 'https://hcp-server.ieltsbro.com/hcp/base/oralMemory/oralMemoryListV3'
LIMIT = 50
class Text(HTMLParser):
    def __init__(self):
        super().__init__(); self.parts = []
    def handle_data(self, data): self.parts.append(data)
    def handle_starttag(self, tag, attrs):
        if tag in ('br', 'p', 'div', 'li'): self.parts.append('\n')
    def handle_endtag(self, tag):
        if tag in ('p', 'div', 'li'): self.parts.append('\n')
def plain(value):
    if not value: return ''
    text = Text(); text.feed(str(value))
    return re.sub(r'\n{3,}', '\n\n', html.unescape(''.join(text.parts))).strip()
def part_text(value, label):
    text = plain(value)
    # Some submissions already include their own Part heading.
    while True:
        cleaned = re.sub(r'^' + re.escape(label).replace(r'\ ', r'\s*') + r'\s*[:：]?\s*(?:\n|$)', '', text, count=1, flags=re.I).lstrip('\n\r \u200b\ufeff')
        if cleaned == text: return text
        text = cleaned

def signature(r):
    return (r['date'], re.sub(r'\s+', '', r['venue']), re.sub(r'\s+', '', r['content']))
def main():
    original = json.loads(TARGET.read_text())
    backup = OUT / 'recalls-before-speaking-update.json'
    if not backup.exists(): backup.write_text(json.dumps(original, ensure_ascii=False, indent=2)+'\n')
    raw, seen, page = [], set(), 1
    merged = list(original)
    ids = {r['id'] for r in original}
    signatures = {signature(r) for r in original}
    added = 0
    while added < LIMIT:
        response = subprocess.run(['curl', '--fail-with-body', '--max-time', '25', '-sS', URL,
            '-H', 'Content-Type: application/json', '-H', 'source: 3', '-H', 'version: 2.1.9',
            '--data', json.dumps({'curPage': page})], capture_output=True, text=True, check=True)
        payload = json.loads(response.stdout)
        if payload.get('status') != 0: raise RuntimeError('Public listing unavailable')
        rows = payload['content']['list']
        if not rows: break
        fresh_page = 0
        for row in rows:
            key = str(row['oralMemoryId'])
            if key in seen: continue
            seen.add(key); fresh_page += 1
            date = row.get('oralExamDate') or row.get('examDate')
            if not date or not re.fullmatch(r'\d{4}-\d{2}-\d{2}', date):
                raise RuntimeError('Missing or invalid exam date')
            dt.date.fromisoformat(date)
            content = '\n\n'.join(f'{label}\n{text}' for field,label in [('part1','Part 1'),('part2','Part 2'),('part3','Part 3'),('impression','考官印象')] if (text:=part_text(row.get(field), label)))
            if not content: continue
            record = {'id':'yida-oral-'+str(row['oralMemoryId']), 'date':date,
                'city':'', 'venue':plain(row.get('examPlace')) or '考点未提供', 'subject':'speaking',
                'content':content, 'source':'雅思哥', 'sourceId':str(row['oralMemoryId']),
                'sourceUrl':'https://next.ieltsbro.com/app/circle/', 'publishedAt':row.get('createDate') or ''}

            if record['id'] in ids or signature(record) in signatures: continue
            merged.append(record); ids.add(record['id']); signatures.add(signature(record)); added += 1
            fields = ['oralMemoryId','examDate','oralExamDate','examPlace','part1','part2','part3','impression','createDate']
            raw.append({k:row.get(k) for k in fields})
            if added >= LIMIT: break
        if not fresh_page: raise RuntimeError('Repeated pagination')
        print(f'New oral memories: {added}/{LIMIT} (page {page})', flush=True)
        page += 1
        if page > 500: raise RuntimeError('Pagination safety limit exceeded')
        time.sleep(1)
    if added != LIMIT:
        raise RuntimeError(f'Only found {added} new records; website was not changed')
    merged.sort(key=lambda r:(r['date'], r.get('publishedAt','')), reverse=True)
    assert all(a['date'] >= b['date'] for a,b in zip(merged,merged[1:]))
    assert all(row in merged for row in original)
    assert [r for r in merged if r['subject']!='speaking'] == sorted([r for r in original if r['subject']!='speaking'], key=lambda r:(r['date'],r.get('publishedAt','')),reverse=True)
    OUT.mkdir(parents=True, exist_ok=True)
    batch_name = 'speaking-batch-' + dt.datetime.now(dt.timezone.utc).strftime('%Y%m%dT%H%M%S%fZ')
    (OUT/(batch_name+'.json')).write_text(json.dumps(raw,ensure_ascii=False,indent=2)+'\n')
    raw_path = OUT/'speaking.json'
    previous_raw = json.loads(raw_path.read_text()) if raw_path.exists() else []
    raw_by_id = {str(r['oralMemoryId']):r for r in previous_raw + raw}
    raw_path.write_text(json.dumps(list(raw_by_id.values()),ensure_ascii=False,indent=2)+'\n')
    temporary = TARGET.with_suffix('.tmp'); temporary.write_text(json.dumps(merged,ensure_ascii=False,indent=2)+'\n'); temporary.replace(TARGET)
    summary = {'collectedAt':dt.datetime.now(dt.timezone.utc).isoformat(),'fetched':len(raw),'newRecords':added,
        'previousSpeaking':sum(r['subject']=='speaking' for r in original),'currentSpeaking':sum(r['subject']=='speaking' for r in merged),
        'dateOrder':'oralExamDate descending, falling back to examDate; all old and new records merged', 'sourceUrl':URL}
    (OUT/(batch_name+'-summary.json')).write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n')
    (OUT/'speaking-update.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps(summary,ensure_ascii=False),flush=True)
if __name__=='__main__': main()
