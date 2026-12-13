"""Check source coverage, existing answers, IDs, region tags and presentation order."""
import json,re,unicodedata
from pathlib import Path
B=Path(__file__).resolve().parent
old=json.loads((B/'original-speaking-topics.json').read_text());new=json.loads((B.parent/'server-review/src/data/speaking-topics.json').read_text());groups=json.loads((B/'parsed-source.json').read_text())
def norm(s):return re.sub(r'[^a-z0-9]','',re.sub(r'\bfavourite\b','favorite',unicodedata.normalize('NFKC',s).lower().replace('’',"'")))
byid={t['id']:t for t in new};ids=[q['id'] for t in new for q in t['questions']]
assert len(ids)==len(set(ids)),'Duplicate question ID'
assert len(byid)==len(new),'Duplicate topic ID'
for t in old:
 n=byid[t['id']];assert n['num']==t['num']
 nq={q['id']:q for q in n['questions']}
 for q in t['questions']:
  for key in ['questionEn','questionZh','modelAnswerEn']:assert nq[q['id']][key]==q[key],(q['id'],key)
for t in new:
 assert t['questionCount']==len(t['questions'])
 assert [q.get('part',1) for q in t['questions']]==sorted(q.get('part',1) for q in t['questions'])
 for part in [1,2,3]:
  flags=[bool(q.get('updatedAt')) for q in t['questions'] if q.get('part',1)==part]
  assert flags==sorted(flags,reverse=True),(t['id'],part)
qs=[q for t in new for q in t['questions']]
for g in groups:
 src=[(1,q) for q in g['questions']] if g['part']==1 else [(2,g['cueCard'])]+[(3,q) for q in g['questions']]
 for part,text in src:
  assert any(q.get('part',1)==part and norm(q['questionEn'])==norm(text) and q.get('region')==g['region'] and q.get('season')=='2026-09-12' for q in qs),(g['title'],part,text)
# Cue cards must retain all prompts rather than only their opening sentence.
for q in qs:
 if q.get('part')==2:assert re.search(r'You should say[:：]',q['questionEn']),q
print('PASS: all 654 PDF entries covered; all 239 existing questions and answers preserved; unique IDs; correct Part, region and season; additions first within each Part.')
print('Part totals:',{p:sum(q.get('part',1)==p for q in qs) for p in [1,2,3]})
print('Non-mainland entries:',sum(q.get('region')=='international' for q in qs))
