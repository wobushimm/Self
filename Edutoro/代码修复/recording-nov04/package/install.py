from pathlib import Path
import hashlib,json,shutil,subprocess,datetime,os
root=Path('/var/www/edutoro-ielts');here=Path(__file__).resolve().parent;m=json.loads((here/'manifest.json').read_text());sha=lambda p:hashlib.sha256(p.read_bytes()).hexdigest()
for p,h in m['baseline'].items():assert sha(root/p)==h,'Live version changed: '+p
for p,h in m['files'].items():assert sha(here/p)==h,'Package mismatch: '+p
subprocess.run(['node','--check',str(here/'server/deepseek-writing-review.mjs')],check=True)
b=Path('/var/backups/edutoro-recording')/datetime.datetime.now().strftime('%Y%m%d-%H%M%S');b.mkdir(parents=True)
for p in m['files']:
 if (root/p).exists():(b/p).parent.mkdir(parents=True,exist_ok=True);shutil.copy2(root/p,b/p)
print('Backup:',b,flush=True)
try:
 for p in sorted(m['files'],key=lambda p:p=='dist/index.html'):
  dest=root/p;dest.parent.mkdir(parents=True,exist_ok=True);tmp=dest.with_name(dest.name+'.recording-tmp');shutil.copy2(here/p,tmp);os.replace(tmp,dest)
 subprocess.run(['systemctl','restart','edutoro-writing-node'],check=True)
 subprocess.run(['curl','--retry','8','--retry-connrefused','--retry-delay','1','-fsS','http://127.0.0.1:8787/healthz'],check=True)
 print('\nDeployment complete')
except BaseException:
 for p in m['files']:
  if (b/p).exists():shutil.copy2(b/p,root/p)
 subprocess.run(['systemctl','restart','edutoro-writing-node']);raise
