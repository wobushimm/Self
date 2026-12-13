"""Refresh recent public computer memories before a bounded website import."""
import json,time
from collect_yida import OUT,FIELDS,URL,fetch,save
p=OUT/'computer.json'
rows=json.loads(p.read_text()) if p.exists() else []
seen={r['sourceId'] for r in rows}
added=0
for page in range(1,101):
    payload=fetch(1,page)
    if not payload['list']:break
    for item in payload['list']:
        key=str(item.get('memoryIdStr') or item.get('memoryId') or '')
        if not key or key in seen:continue
        rows.append({'sourceId':key,'category':'computer','sourceUrl':URL,**{k:item[k] for k in FIELDS if k in item}})
        seen.add(key);added+=1
        if added==60:break
    print(f'Fresh computer records: {added}/60',flush=True)
    if added==60:break
    time.sleep(1)
if added<60:raise RuntimeError('Not enough fresh records; collection unchanged')
save(p,rows)
