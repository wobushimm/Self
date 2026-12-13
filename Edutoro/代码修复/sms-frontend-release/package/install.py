"""Install only versioned login assets and switch the verified HTML entry."""
import argparse
import datetime
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile

PACKAGE = Path(__file__).resolve().parent

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def atomic(source, destination):
    destination.parent.mkdir(parents=True, exist_ok=True)
    fd, name = tempfile.mkstemp(prefix='.sms-release-', dir=destination.parent)
    try:
        with os.fdopen(fd, 'wb') as output:
            output.write(source.read_bytes())
            output.flush()
            os.fsync(output.fileno())
        os.chmod(name, 0o644)
        if destination.exists():
            stat = destination.stat()
            os.chmod(name, stat.st_mode & 0o777)
            os.chown(name, stat.st_uid, stat.st_gid)
        os.replace(name, destination)
    finally:
        if os.path.exists(name):
            os.unlink(name)

parser = argparse.ArgumentParser()
parser.add_argument('--apply', action='store_true')
parser.add_argument('--root', default='/var/www/edutoro-ielts')
parser.add_argument('--backup-root', default='/var/backups/edutoro-sms-frontend')
parser.add_argument('--rollback')
args = parser.parse_args()
root = Path(args.root).resolve()
manifest = json.loads((PACKAGE / 'manifest.json').read_text())
html = root / 'dist/index.html'
new_html_hash = next(f['after'] for f in manifest['files'] if f['path'] == 'dist/index.html')
if args.rollback:
    backup = Path(args.rollback)
    record = json.loads((backup / 'deployment.json').read_text())
    assert record['root'] == str(root), 'Rollback project mismatch'
    assert sha(html) == record['newHtmlHash'], 'Website changed after deployment; rollback stopped'
    assert sha(backup / 'index.html') == record['oldHtmlHash'], 'Backup checksum mismatch'
    atomic(backup / 'index.html', html)
    print('已恢复原网页入口；保留未使用的新资源。')
    raise SystemExit()

for item in manifest['files']:
    relative = Path(item['path'])
    assert not relative.is_absolute() and '..' not in relative.parts
    assert (root / relative).resolve().is_relative_to(root), 'Unexpected symlink destination'
    assert sha(PACKAGE / relative) == item['after'], 'Package checksum mismatch: ' + str(relative)
    destination = root / relative
    if relative.as_posix() != 'dist/index.html' and destination.exists():
        assert sha(destination) == item['after'], 'Unexpected existing new asset'
    if relative.suffix == '.js':
        subprocess.run(['node', '--input-type=module', '--check'], input=(PACKAGE / relative).read_bytes(), check=True)

if sha(html) == new_html_hash:
    for item in manifest['files']:
        assert sha(root / item['path']) == item['after'], 'Installed asset mismatch'
    print('此版本已安装，全部文件校验通过。')
    raise SystemExit()
assert sha(html) == manifest['htmlHash'], '线上网页入口已变化，停止安装'
assert sha(root / ('dist' + manifest['baseEntry'])) == manifest['baseHash'], '线上主脚本已变化，停止安装'
for item in manifest['preserved']:
    assert sha(root / item['path']) == item['sha256'], '线上依赖已变化：' + item['path']
print('更新包、线上入口及原模块校验通过。', flush=True)
if not args.apply:
    print('仅检查，未发布。')
    raise SystemExit()
backup = Path(args.backup_root) / datetime.datetime.now().strftime('%Y%m%d-%H%M%S-%f')
backup.mkdir(parents=True, mode=0o700)
shutil.copy2(html, backup / 'index.html')
record = dict(root=str(root), oldHtmlHash=manifest['htmlHash'], newHtmlHash=new_html_hash, version=manifest['version'])
(backup / 'deployment.json').write_text(json.dumps(record))
try:
    for item in sorted(manifest['files'], key=lambda f: f['path'] == 'dist/index.html'):
        atomic(PACKAGE / item['path'], root / item['path'])
        assert sha(root / item['path']) == item['after'], 'Post-install checksum mismatch'
    for item in manifest['preserved']:
        assert sha(root / item['path']) == item['sha256'], 'Original asset changed'
except BaseException:
    atomic(backup / 'index.html', html)
    print('发布失败，原网页入口已恢复。备份：', backup)
    raise
print('前端登录窗口已更新。无需重启后端，未发送短信。')
print('备份目录：', backup)
print('回滚命令：sudo python3 ' + str(PACKAGE / 'install.py') + ' --rollback ' + str(backup))
