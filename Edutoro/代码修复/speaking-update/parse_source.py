"""Extract question groups from the user-supplied September PDF, without its guide or ads."""
import json,re
from pathlib import Path
BASE=Path(__file__).resolve().parent
pages=json.loads((BASE/'source-pages.json').read_text())
region='mainland';status='new';part=1;current=None;groups=[]
for page_no,text in enumerate(pages[4:43],5):
 for raw in text.splitlines():
  line=re.sub(r'\s+',' ',raw).strip()
  if not line or line==str(page_no):continue
  if re.match(r'三、\s*非大陆',line):region='international';status='new';continue
  if re.match(r'[一二]、',line):continue
  if line.startswith('Part 1'):
   current=None;part=1;status='evergreen' if '万年' in line else 'retained' if '保留' in line else 'new';continue
  if line.startswith('Part 2&3'):
   current=None;part=2;status='retained' if '保留' in line else 'new';continue
  m=re.match(r'\d+\s*P([12])\s+(.+)',line)
  evergreen=re.match(r'万年老题\s+(.+)',line)
  if m or evergreen:
   current={'title':m.group(2) if m else evergreen.group(1),'part':int(m.group(1)) if m else 1,'region':region,'status':status,'sourcePage':page_no,'lines':[]};groups.append(current);part=current['part'];continue
  if current:current['lines'].append(line)
for g in groups:
 lines=g.pop('lines')
 if g['part']==1:
  qs=[];buf=''
  for line in lines:
   buf=(buf+' '+line).strip()
   if re.search(r'[?？]$',buf):qs.append(buf);buf=''
  if buf:raise ValueError(('Incomplete P1',g['title'],buf))
  g['questions']=qs
 else:
  split=lines.index('P3');g['cueCard']='\n'.join(lines[:split]);qs=[];buf=''
  for line in lines[split+1:]:
   buf=(buf+' '+line).strip()
   if re.search(r'[?？]$',buf) or re.search(r'What do you think\.$',buf):qs.append(buf);buf=''
  # Some discussion prompts end in a full stop in the source.
  if buf:qs.append(buf)
  g['questions']=qs
assert len(groups)==100,len(groups)
assert sum(g['part']==1 for g in groups)==39
assert sum(g['part']==2 for g in groups)==61
(BASE/'parsed-source.json').write_text(json.dumps(groups,ensure_ascii=False,indent=2)+'\n')
print('Parsed',len(groups),'groups;',sum(len(g['questions']) for g in groups if g['part']==1),'P1 questions;',sum(len(g['questions']) for g in groups if g['part']==2),'P3 questions;',sum(g['part']==2 for g in groups),'cue cards')
for i,g in enumerate(groups):print(i,g['part'],g['region'],g['status'],g['title'],len(g['questions']))
