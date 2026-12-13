from pathlib import Path
import hashlib,json,shutil,datetime,sys,os
root=Path('/var/www/edutoro-ielts');here=Path(__file__).resolve().parent
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
m=json.loads((here/'manifest.json').read_text())
if len(sys.argv)>2 and sys.argv[1]=='--rollback':
 b=Path(sys.argv[2]);items=json.loads((b/'restore.json').read_text())
 for f in items:
  if (b/f).exists(): shutil.copy2(b/f,root/f)
 print('Rollback complete');sys.exit()
assert sha(root/('dist'+m['oldEntry']))==m['baseline'],'Live entry changed; stop'
assert sha(root/'dist/index.html')==m['htmlBefore'],'Live HTML changed; stop'
for f in m['files']: assert sha(here/f['path'])==f['sha256'],f['path']
if '--apply' not in sys.argv: print('Checks passed. Use --apply to publish.');sys.exit()
b=Path('/var/backups/edutoro-nov03')/datetime.datetime.now().strftime('%Y%m%d-%H%M%S');b.mkdir(parents=True)
paths=[f['path'] for f in m['files']];existing=[]
for p in paths:
 if (root/p).exists():
  (b/p).parent.mkdir(parents=True,exist_ok=True);shutil.copy2(root/p,b/p);existing.append(p)
(b/'restore.json').write_text(json.dumps(existing))
for p in sorted(paths,key=lambda p:p=='dist/index.html'):
 target=root/p;target.parent.mkdir(parents=True,exist_ok=True);tmp=target.with_name(target.name+'.nov03tmp');shutil.copy2(here/p,tmp);os.replace(tmp,target)
for f in m['files']: assert sha(root/f['path'])==f['sha256'],f['path']
print('Published:',m['entry']);print('Backup:',b)
