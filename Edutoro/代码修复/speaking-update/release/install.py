"""Install only verified speaking files; publish index last; restore on failure."""
import argparse,datetime,hashlib,json,os,shutil,tempfile
from pathlib import Path
P=Path(__file__).resolve().parent
ROOT=Path('/var/www/edutoro-ielts')
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def atomic(src,dst):
 dst.parent.mkdir(parents=True,exist_ok=True)
 fd,name=tempfile.mkstemp(prefix='.speaking-update-',dir=dst.parent)
 try:
  with os.fdopen(fd,'wb') as f:f.write(src.read_bytes());f.flush();os.fsync(f.fileno())
  os.chmod(name,0o644)
  if dst.exists():
   st=dst.stat();os.chmod(name,st.st_mode & 0o777);os.chown(name,st.st_uid,st.st_gid)
  os.replace(name,dst)
 finally:
  if os.path.exists(name):os.unlink(name)
a=argparse.ArgumentParser();a.add_argument('--apply',action='store_true');a.add_argument('--rollback');args=a.parse_args()
if args.rollback:
 b=Path(args.rollback);m=json.loads((b/'backup-manifest.json').read_text())
 # Do not undo subsequent releases accidentally.
 for f in m['files']:
  if (b/f['path']).exists() and sha(ROOT/f['path'])!=f['after']:raise SystemExit('Changed after release: '+f['path'])
 for f in sorted(m['files'],key=lambda f:f['path']=='dist/index.html'):
  if (b/f['path']).exists():atomic(b/f['path'],ROOT/f['path'])
 print('Rolled back',b);raise SystemExit()
m=json.loads((P/'manifest.json').read_text())
for f in m['files']:
 rel=Path(f['path'])
 if rel.is_absolute() or '..' in rel.parts:raise SystemExit('Unsafe path')
 if sha(P/rel)!=f['after']:raise SystemExit('Package checksum mismatch: '+str(rel))
 dst=ROOT/rel
 if f['before'] is not None and (not dst.exists() or sha(dst)!=f['before']):raise SystemExit('Baseline mismatch: '+str(rel))
 if f['before'] is None and dst.exists() and sha(dst)!=f['after']:raise SystemExit('Asset collision: '+str(rel))
base=ROOT/('dist'+m['proof']['baseEntry'])
if sha(base)!=m['proof']['baseEntrySHA256']:raise SystemExit('Live runtime baseline changed')
print('All baseline and package checks passed')
if not args.apply:raise SystemExit()
b=Path('/var/backups/edutoro-speaking')/datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%d-%H%M%S-%f');b.mkdir(parents=True)
for f in m['files']:
 dst=ROOT/f['path']
 if dst.exists():
  target=b/f['path'];target.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(dst,target)
(b/'backup-manifest.json').write_text(json.dumps(m,ensure_ascii=False,indent=2))
print('Backup:',b,flush=True)
written=[]
try:
 for f in sorted(m['files'],key=lambda f:f['path']=='dist/index.html'):
  atomic(P/f['path'],ROOT/f['path']);written.append(f)
  if sha(ROOT/f['path'])!=f['after']:raise RuntimeError('Written checksum mismatch')
 if sha(base)!=m['proof']['baseEntrySHA256']:raise RuntimeError('Original runtime unexpectedly changed')
 print('Published:',m['proof']['entry']);print('No service restart required')
except BaseException:
 for f in reversed(written):
  if (b/f['path']).exists():atomic(b/f['path'],ROOT/f['path'])
 print('Restored all overwritten files from',b);raise
