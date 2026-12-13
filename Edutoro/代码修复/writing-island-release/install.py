"""Writing-only staged installer. Default mode is read-only validation."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import urllib.request
import urllib.error

p = argparse.ArgumentParser()
p.add_argument('--root', type=Path, default=Path('/var/www/edutoro-ielts'))
mode = p.add_mutually_exclusive_group()
mode.add_argument('--apply-source', action='store_true')
mode.add_argument('--publish-web', action='store_true')
mode.add_argument('--rollback', type=Path)
a = p.parse_args()
root = a.root.resolve()
package = Path(__file__).resolve().parent
m = json.loads((package / 'manifest.json').read_text())

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest() if path.is_file() else None

def target(rel):
    r = Path(rel)
    if r.is_absolute() or '..' in r.parts:
        raise RuntimeError('Invalid path: ' + rel)
    path = root / r
    if not path.resolve().is_relative_to(root):
        raise RuntimeError('Path escapes project: ' + rel)
    return path

def write_atomic(src, dst):
    dst.parent.mkdir(parents=True, exist_ok=True)
    metadata = dst.stat() if dst.exists() else dst.parent.stat()
    fd, name = tempfile.mkstemp(prefix='.writing-update-', dir=dst.parent)
    os.close(fd)
    try:
        shutil.copyfile(src, name)
        os.chmod(name, metadata.st_mode & 0o777 if dst.exists() else 0o644)
        if os.geteuid() == 0:
            os.chown(name, metadata.st_uid, metadata.st_gid)
        os.replace(name, dst)
    finally:
        if os.path.exists(name):
            os.unlink(name)

if a.rollback:
    backup = a.rollback.resolve()
    saved = json.loads((backup / 'transaction.json').read_text())
    if saved['root'] != str(root):
        raise RuntimeError('Backup belongs to another project')
    for item in saved['files']:
        if digest(target(item['path'])) not in (item['before'], item['after']):
            raise RuntimeError('File changed after update: ' + item['path'])
        if item['before'] and digest(backup / item['path']) != item['before']:
            raise RuntimeError('Backup checksum mismatch')
    for item in reversed(saved['files']):
        dst = target(item['path'])
        if item['before']:
            write_atomic(backup / item['path'], dst)
        elif dst.exists():
            dst.unlink()
    print('已恢复本批文件；若回退后端源码，仍需重启作文服务。')
    raise SystemExit(0)

for item in m['preserve']:
    if digest(target(item['path'])) != item['sha256']:
        raise RuntimeError('线上基线已变化，停止更新：' + item['path'])
for item in m['source'] + m['web']:
    if digest(package / 'files' / item['path']) != item['after']:
        raise RuntimeError('更新包损坏：' + item['path'])
    if digest(target(item['path'])) not in (item['before'], item['after']):
        raise RuntimeError('文件已有其他改动，停止覆盖：' + item['path'])
print('校验通过：仅作文源码、作文资源及 HTML 脚本引用；标题和原有 CSS 保持原样。')
if not a.apply_source and not a.publish_web:
    print('当前只读检查，未修改文件、重启服务或发布网页。')
    raise SystemExit(0)

if a.publish_web:
    if any(digest(target(i['path'])) != i['after'] for i in m['source']):
        raise RuntimeError('请先安装作文源码并重启作文后端。')
    for route in ['/api/writing-review-jobs/active']:
        try:
            urllib.request.build_opener(urllib.request.ProxyHandler({})).open('http://127.0.0.1:8787' + route, timeout=5)
        except urllib.error.HTTPError as e:
            if e.code != 401:
                raise RuntimeError('新作文接口尚未就绪：HTTP ' + str(e.code)) from e
        else:
            raise RuntimeError('接口应要求登录，停止发布。')
    selected = m['web']
else:
    subprocess.run(['node', '--check', str(package / 'files/server/deepseek-writing-review.mjs')], check=True)
    subprocess.run(['node', '--check', str(package / 'files/server/writing-jobs.mjs')], check=True)
    subprocess.run(['python3', '-c', 'import ast,sys; ast.parse(open(sys.argv[1]).read())', str(package / 'files/server/writing-documents.py')], check=True)
    selected = m['source']

# Assets first; switch the HTML reference only after every resource is present.
selected = sorted(selected, key=lambda i: i['path'] == 'dist/index.html')
changed = [i for i in selected if digest(target(i['path'])) != i['after']]
if not changed:
    print('本阶段已经完成，无需重复写入。')
    raise SystemExit(0)
backup = Path(tempfile.mkdtemp(prefix='edutoro-writing-island-backup-'))
transaction = {'root': str(root), 'files': []}
for item in changed:
    current = digest(target(item['path']))
    transaction['files'].append({**item, 'before': current})
    if current:
        dst = backup / item['path']
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(target(item['path']), dst)
(backup / 'transaction.json').write_text(json.dumps(transaction, indent=2))
done = []
try:
    for item in transaction['files']:
        write_atomic(package / 'files' / item['path'], target(item['path']))
        done.append(item)
except Exception:
    for item in reversed(done):
        if item['before']:
            write_atomic(backup / item['path'], target(item['path']))
        else:
            target(item['path']).unlink(missing_ok=True)
    raise
print('备份目录：', backup)
print('作文网页已发布；需要继续实际模型验收。' if a.publish_web else '作文源码已更新；网页未发布，需重启作文后端后再发布前端。')
