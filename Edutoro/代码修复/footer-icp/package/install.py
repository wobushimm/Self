from pathlib import Path
import hashlib,json,shutil,datetime,os,sys
root=Path('/var/www/edutoro-ielts');here=Path(__file__).resolve().parent
sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
m=json.loads((here/'manifest.json').read_text())
for f in m['guards']: assert sha(root/f['path'])==f['sha256'], 'Live dependency changed: '+f['path']
for f in m['files']:
 assert sha(here/f['path'])==f['sha256'],f['path']
 if f['before']: assert sha(root/f['path'])==f['before'],'Live file changed: '+f['path']
 else: assert not (root/f['path']).exists(),'New path already exists: '+f['path']
if '--apply' not in sys.argv: print('All preflight checks passed');sys.exit()
b=Path('/var/backups/edutoro-footer-icp')/datetime.datetime.now().strftime('%Y%m%d-%H%M%S');b.mkdir(parents=True)
for f in m['files']:
 p=f['path']
 if (root/p).exists():
  (b/p).parent.mkdir(parents=True,exist_ok=True);shutil.copy2(root/p,b/p)
(b/'manifest.json').write_text(json.dumps(m))
try:
 for f in sorted(m['files'],key=lambda f:f['path']=='dist/index.html'):
  t=root/f['path'];t.parent.mkdir(parents=True,exist_ok=True);tmp=t.with_name(t.name+'.copytmp');shutil.copy2(here/f['path'],tmp);os.replace(tmp,t)
 for f in m['files']: assert sha(root/f['path'])==f['sha256']
except:
 for f in m['files']:
  if f['before']:shutil.copy2(b/f['path'],root/f['path'])
 raise
print('Published and verified',len(m['files']),'files. Backup:',b)
