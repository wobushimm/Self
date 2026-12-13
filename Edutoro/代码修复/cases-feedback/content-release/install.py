"""Verify, back up and atomically publish the scoped student feedback and Iris release."""
import argparse,datetime,hashlib,json,os,shutil,tempfile
from pathlib import Path
P=Path(__file__).resolve().parent
ROOT=Path('/var/www/edutoro-ielts')
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def atomic(src,dst):
    dst.parent.mkdir(parents=True,exist_ok=True)
    fd,name=tempfile.mkstemp(prefix='.feedback-release-',dir=dst.parent)
    try:
        with os.fdopen(fd,'wb') as f:
            f.write(src.read_bytes());f.flush();os.fsync(f.fileno())
        if dst.exists():
            stat=dst.stat();os.chmod(name,stat.st_mode&0o777);os.chown(name,stat.st_uid,stat.st_gid)
        else:os.chmod(name,0o644)
        os.replace(name,dst)
    finally:
        if os.path.exists(name):os.unlink(name)
a=argparse.ArgumentParser();a.add_argument('--apply',action='store_true');a.add_argument('--rollback');args=a.parse_args()
if args.rollback:
    b=Path(args.rollback);m=json.loads((b/'manifest.json').read_text())
    for f in m['files']:
        dst=ROOT/f['path']
        if dst.exists() and sha(dst)!=f['after']:raise SystemExit('Refusing rollback after subsequent changes: '+f['path'])
    for f in sorted(m['files'],key=lambda x:x['path']=='dist/index.html'):
        if (b/f['path']).exists():atomic(b/f['path'],ROOT/f['path'])
    print('Restored previous sources and HTML; unused new assets retained.');raise SystemExit()
m=json.loads((P/'manifest.json').read_text())
if sha(ROOT/('dist'+m['baseEntry']))!=m['baseHash']:raise SystemExit('Live runtime baseline changed')
for relative,expected in m.get('dependencyHashes',{}).items():
    if sha(ROOT/relative)!=expected:raise SystemExit('Live dependency changed: '+relative)
for f in m['files']:
    rel=Path(f['path'])
    if rel.is_absolute() or '..' in rel.parts:raise SystemExit('Unsafe release path')
    if sha(P/rel)!=f['after']:raise SystemExit('Package checksum mismatch: '+str(rel))
    dst=ROOT/rel
    if f['before'] is not None and (not dst.exists() or sha(dst)!=f['before']):raise SystemExit('Source baseline mismatch: '+str(rel))
    if f['before'] is None and dst.exists() and sha(dst)!=f['after']:raise SystemExit('Unexpected existing file: '+str(rel))
print('All package and server baseline checks passed',flush=True)
if not args.apply:raise SystemExit()
b=Path('/var/backups/edutoro-feedback')/datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%d-%H%M%S-%f');b.mkdir(parents=True)
for f in m['files']:
    dst=ROOT/f['path']
    if dst.exists():
        target=b/f['path'];target.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(dst,target)
(b/'manifest.json').write_text(json.dumps(m,ensure_ascii=False,indent=2))
print('Backup:',b,flush=True)
written=[]
try:
    for f in sorted(m['files'],key=lambda x:x['path']=='dist/index.html'):
        atomic(P/f['path'],ROOT/f['path']);written.append(f)
        if sha(ROOT/f['path'])!=f['after']:raise RuntimeError('Post-write checksum mismatch')
    assert sha(ROOT/('dist'+m['baseEntry']))==m['baseHash']
    print('Published:',m['entry'],flush=True)
    print('Counts:',m['proof']['counts'],flush=True)
except BaseException:
    for f in reversed(written):
        if (b/f['path']).exists():atomic(b/f['path'],ROOT/f['path'])
    print('Existing files restored after failure; backup:',b,flush=True)
    raise
