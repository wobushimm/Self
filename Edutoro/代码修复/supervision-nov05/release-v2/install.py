from pathlib import Path
import hashlib,json,shutil,datetime,os
root=Path('/var/www/edutoro-ielts');pkg=Path(__file__).resolve().parent
m=json.loads((pkg/'manifest.json').read_text());sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
for rel,h in m['guards'].items():
 if sha(root/rel)!=h:raise SystemExit('Server version changed, stopped: '+rel)
for rel,h in m['files'].items():
 if sha(pkg/rel)!=h:raise SystemExit('Package checksum mismatch: '+rel)
backup=Path('/var/backups/edutoro-supervision')/datetime.datetime.now().strftime('%Y%m%d-%H%M%S');backup.mkdir(parents=True)
for rel in m['files']:
 target=root/rel
 if target.exists():
  dest=backup/rel;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(target,dest)
ordered=sorted(m['files'],key=lambda x:x=='dist/index.html')
for rel in ordered:
 target=root/rel;target.parent.mkdir(parents=True,exist_ok=True);temp=target.with_name(target.name+'.supervision-tmp');shutil.copy2(pkg/rel,temp);os.replace(temp,target)
for rel,h in m['files'].items():
 if sha(root/rel)!=h:raise SystemExit('Verification failed: '+rel)
print('SUCCESS: all files verified. Backup:',backup)
