"""Import 50 additional computer-exam records from the collected batch."""
import argparse
import datetime as dt
import json
from pathlib import Path
from urllib.parse import urlparse
from update_speaking import plain, signature

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'outputs/yida-recalls'
TARGET = ROOT / '代码修复/server-review/src/data/recalls.json'

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--category', choices=['computer', 'paper'], default='computer')
    category = parser.parse_args().category
    original = json.loads(TARGET.read_text())
    source = json.loads((OUT/(category+'.json')).read_text())
    source.sort(key=lambda r:(r.get('examDate',''),r.get('createDate','')),reverse=True)
    merged = list(original)
    ids = {r['id'] for r in original}
    signatures = {signature(r) for r in original}
    added = []
    for row in source:
        if row.get('examType') != (1 if category == 'computer' else 0): raise RuntimeError('Non-computer record in batch')
        key = 'yida-'+category+'-' + str(row['sourceId'])
        if key in ids: continue
        date = row['examDate']; dt.date.fromisoformat(date)
        parts, images = [], []
        def image(label, url):
            if isinstance(url,str) and urlparse(url).scheme == 'https' and urlparse(url).hostname == 'static.ieltsbro.com':
                item = {'label':label,'url':url}
                if item not in images: images.append(item)
        for field, label, legacy, legacy_images in [('sectionList','听力','auralPart','auralImages'),('passageList','阅读','readPart','readImages'),('taskList','写作','writePart','writeImages')]:
            section = []
            for item in row.get(field) or []:
                part = str(item.get('partType') or '').replace('section','Section ').replace('passage','Passage ').replace('task','Task ')
                text = '\n'.join(dict.fromkeys(plain(item.get(k)) for k in ['content','writingQuestion'] if plain(item.get(k))))
                if text: section.append(f'{part}\n{text}'.strip())
                image(f'{label} {part} 题目图片',item.get('picUrl'))
                image(f'{label} {part} 题目图片',item.get('taskPicUrl'))
            if not section and plain(row.get(legacy)): section.append(plain(row[legacy]))
            if section: parts.append(label+'\n'+'\n\n'.join(section))
            for value in row.get(legacy_images) or []:
                image(f'{label}题目图片', value if isinstance(value,str) else value.get('url') or value.get('picUrl'))
        if not parts and not images: continue
        record = {'id':key,'date':date,'city':'','venue':plain(row.get('examPlace')) or '考点未提供',
            'subject':'exam','examMode':category,'content':'\n\n'.join(parts) or '本条回忆以题目图片提供，请查看下方图片链接。',
            'source':'雅思哥','sourceId':str(row['sourceId']),'sourceUrl':'https://next.ieltsbro.com/app/circle/',
            'publishedAt':row.get('createDate') or ''}
        if images: record['images']=images
        if signature(record) in signatures: continue
        merged.append(record); ids.add(key); signatures.add(signature(record)); added.append(record)
        if len(added)==50: break
    if len(added)!=50: raise RuntimeError('Insufficient new records; no site changes written')
    merged.sort(key=lambda r:(r['date'],r.get('publishedAt','')),reverse=True)
    assert all(r in merged for r in original)
    assert sum(r['subject']=='speaking' for r in merged)==sum(r['subject']=='speaking' for r in original)
    stamp=dt.datetime.now(dt.timezone.utc).strftime('%Y%m%dT%H%M%S%fZ')
    (OUT/f'{category}-import-{stamp}.json').write_text(json.dumps({'added':added,'previousCount':sum(r['subject']!='speaking' and r.get('examMode','computer')==category for r in original),'currentCount':sum(r['subject']!='speaking' and r.get('examMode','computer')==category for r in merged)},ensure_ascii=False,indent=2)+'\n')
    temp=TARGET.with_suffix('.tmp');temp.write_text(json.dumps(merged,ensure_ascii=False,indent=2)+'\n');temp.replace(TARGET)
    print(f'Added {len(added)} {category} records. Existing records preserved.')
if __name__=='__main__': main()
