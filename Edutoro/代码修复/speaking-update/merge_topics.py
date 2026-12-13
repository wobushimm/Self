"""Merge the supplied 2026 September bank while preserving existing IDs and answers."""
import copy,hashlib,json,re,unicodedata
from pathlib import Path
BASE=Path(__file__).resolve().parent
TARGET=BASE.parent/'server-review/src/data/speaking-topics.json'
BACKUP=BASE/'original-speaking-topics.json'
if not BACKUP.exists():BACKUP.write_bytes(TARGET.read_bytes())
old=json.loads(BACKUP.read_text());topics=copy.deepcopy(old);byid={t['id']:t for t in topics}
groups=json.loads((BASE/'parsed-source.json').read_text())
# Reuse existing topics for related cue cards and their discussion questions.
mapping={11:'dream-and-ambition',12:'dream-and-ambition',13:'life-stages',14:'social-media',15:'tidiness',16:'the-area-you-live-in',17:'public-gardens-and-parks',18:'shopping',19:'childhood-activities',20:'hobby',21:'life-stages',22:'shopping',23:'hobby',24:'evening-time',25:'hobby',26:'the-city-you-live-in',27:'history',28:'teachers',29:'films-cinemas',30:'travelling',31:'friends',32:'sports-programs',33:'building',34:'evening-time',35:'morning-routines',36:'reading',37:'helping-others',38:'politeness',61:'building',62:'social-media',63:'travelling',64:'morning-time',65:'public-gardens-and-parks',66:'laws',67:'friends',68:'work-or-studies',69:'work-or-studies',70:'dream-and-ambition',71:'work-or-studies',72:'dream-and-ambition',73:'sports-programs',74:'food',75:'work-or-studies',76:'computers-tablets',77:'advertisement',78:'travelling',79:'home-accommodation',80:'pets-and-animals',81:'laws',82:'social-media',83:'dream-and-ambition',84:'life-stages',85:'laws',86:'the-city-you-live-in',87:'life-stages',94:'work-or-studies',95:'the-city-you-live-in',96:'friends',97:'gifts',98:'lost-and-found',99:'morning-routines'}
new_titles={'travelling':('Travelling','旅行','Globe'),'rubbish-and-recycling':('Rubbish and recycling','垃圾与回收','Trees'),'tiredness':('Tiredness','疲劳','Moon'),'shoes':('Shoes','鞋子','ShoppingBag'),'politeness':('Politeness','礼貌','MessageCircle'),'fruit-and-vegetables':('Fruit and vegetables','水果与蔬菜','Trees'),'advertisement':('Advertisement','广告','FileText'),'paper':('Paper','纸张','FileText'),'secondary-school':('Secondary school','中学','GraduationCap'),'name':('Name','姓名','MessageCircle'),'opportunities':('Opportunities','机会','Star'),'lost-and-found':('Lost and found','失物招领','Scan'),'computers-tablets':('Computers/tablets','电脑与平板','Globe'),'collecting-things':('Collecting things','收藏','Gift'),'street-market':('Street market','街市','ShoppingBag'),'feeling-bored':('Feeling bored','无聊','Moon'),'friends':('Friends','朋友','MessageCircle'),'helping-others':('Helping others','帮助他人','MessageCircle'),'laws':('Laws','法律','Landmark')}
def slug(s):return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
def norm(s):
 s=unicodedata.normalize('NFKC',s).lower().replace('’',"'")
 s=re.sub(r'\bfavourite\b','favorite',s)
 return re.sub(r'[^a-z0-9]+','',s)
def ensure(tid):
 if tid not in byid:
  en,zh,icon=new_titles[tid];t={'id':tid,'num':len(topics)+1,'titleEn':en,'titleZh':zh,'questionCount':0,'icon':icon,'questions':[]};topics.append(t);byid[tid]=t
 return byid[tid]
# Create P1 topics first so related Part 2/3 groups merge into them.
for g in groups:
 if g['part']==1:ensure(slug(g['title']))
added=[];matched=[];refs=set()
for gi,g in enumerate(groups):
 tid=slug(g['title']) if g['part']==1 else mapping[gi];t=ensure(tid)
 candidates=([(1,q) for q in g['questions']] if g['part']==1 else [(2,g['cueCard'])]+[(3,q) for q in g['questions']])
 for part,q in candidates:
  meta={'part':part,'season':'2026-09-12','region':g['region'],'sourceStatus':g['status'],'sourceTitle':g['title'],'sourcePage':g['sourcePage']}
  if part in [2,3]:meta['cueCardTitle']=g['title']
  found=next((x for x in t['questions'] if x.get('part',1)==part and norm(x['questionEn'])==norm(q)),None)
  if found:
   found.update(meta);matched.append(found['id']);refs.add(found['id']);continue
  qid='202609-'+hashlib.sha256((tid+'|'+str(part)+'|'+norm(q)).encode()).hexdigest()[:14]
  item={'id':qid,'questionEn':q,'questionZh':g['title'] if part==2 else '', 'modelAnswerEn':'',**meta,'updatedAt':'2026-10-20'}
  t['questions'].append(item);added.append({'topicId':tid,'id':qid,'part':part,'region':g['region'],'sourceTitle':g['title']});refs.add(qid)
newids={x['id'] for x in added}
for t in topics:
 t['questions'].sort(key=lambda q:(q.get('part',1),0 if q['id'] in newids else 1,0 if q.get('sourceStatus')=='new' else 1))
 t['questionCount']=len(t['questions'])
 count=sum(q['id'] in newids for q in t['questions'])
 if count:t['updatedAt']='2026-10-20';t['newQuestionCount']=count
# Stable topic IDs/numbers survive; only presentation order changes.
old_topic_ids={t['id'] for t in old}
topics.sort(key=lambda t:0 if t['id'] not in old_topic_ids else 1 if t.get('newQuestionCount') else 2)
TARGET.write_text(json.dumps(topics,ensure_ascii=False,indent=2)+'\n')
report={'season':'2026年9—12月','sourceGroups':len(groups),'sourceQuestionCount':sum(len(g['questions'])+(g['part']==2) for g in groups),'existingTopics':len(old),'topics':len(topics),'existingQuestions':sum(len(t['questions']) for t in old),'questions':sum(len(t['questions']) for t in topics),'addedQuestions':len(added),'matchedQuestions':len(matched),'newTopics':[t['id'] for t in topics if t['id'] not in {x['id'] for x in old}],'added':added}
(BASE/'update-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
print({k:v for k,v in report.items() if k not in ['added']})
