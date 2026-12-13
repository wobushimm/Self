"""Deploy only the Task 1 timeout update and isolated writing assets."""
import datetime
import hashlib
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import time
import urllib.request

ROOT = Path('/var/www/edutoro-ielts')
PACKAGE = Path('/tmp/edutoro-chart-timeout')
SERVICE = 'edutoro-writing-node.service'
FILES = [
    ('server/deepseek-writing-review.mjs', 'a21d548a9595c16e0ca9b716b1522f82729b5b683a071013a1a544d2d4f3743d', '34cfc2a547df9824249dd9fad824524812df2b869d4d4294ce1b3f88fda0e4b7', 'server-review/server/deepseek-writing-review.mjs'),
    ('dist/assets/index-writing-42623053e362.js', None, '978657871b9699cb9465aae9c4d689e071b87f6f952ee36c637730865e60ea1d', 'writing-island/output/assets/index-writing-42623053e362.js'),
    ('dist/assets/writing-42623053e362/writing-module.js', None, '2c51a765f2a4d2483d09d058b2a163d66e12154c2b01179c7044a311982c3e3c', 'writing-island/output/assets/writing-42623053e362/writing-module.js'),
    ('dist/assets/writing-42623053e362/writing-module.css', None, 'e70ebf1051d6043d3840dbc3f019a63ce0d7c2357d0841df67eca223a9be3574', 'writing-island/output/assets/writing-42623053e362/writing-module.css'),
    ('dist/index.html', 'e7247c89bf02e2515fe9b539a309a20f624ba6c14a4ec28250eff5dd759ce1c3', '11a6cb9e0a57a99a9389040ea5e73739d4c59a045f18cec57914f58f4ff835d9', 'writing-island/output/index.html'),
]


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest() if path.is_file() else None


def copy_atomic(source, target):
    target.parent.mkdir(parents=True, exist_ok=True)
    fd, name = tempfile.mkstemp(prefix='.writing-timeout-', dir=target.parent)
    os.close(fd)
    Path(name).unlink(missing_ok=True)
    try:
        shutil.copy2(source, name)
        Path(name).replace(target)
    finally:
        Path(name).unlink(missing_ok=True)


def run(args):
    result = subprocess.run(args, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    print(result.stdout, end='', flush=True)
    if result.returncode:
        raise RuntimeError('Command failed: ' + ' '.join(args))


for relative, before, after, source_relative in FILES:
    source = PACKAGE / source_relative
    target = ROOT / relative
    if digest(source) != after:
        raise RuntimeError('Package checksum mismatch: ' + source_relative)
    current = digest(target)
    if current not in (before, after):
        raise RuntimeError('Online file has unrelated changes; stopped: ' + relative)

run(['node', '--check', str(PACKAGE / FILES[0][3])])
if all(digest(ROOT / relative) == after for relative, before, after, source in FILES):
    print('CHART_TIMEOUT_ALREADY_INSTALLED')
    raise SystemExit(0)

backup = Path('/var/backups/edutoro-writing') / (datetime.datetime.now().strftime('%Y%m%d-%H%M%S-%f') + '-chart-timeout')
backup.mkdir(parents=True)
transaction = []
for relative, before, after, source_relative in FILES:
    target = ROOT / relative
    current = digest(target)
    transaction.append({'path': relative, 'before': current, 'after': after})
    if current:
        saved = backup / relative
        saved.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(target, saved)
(backup / 'deployment.json').write_text(json.dumps({'files': transaction}, indent=2))

try:
    # Backend and immutable assets first; HTML switches to the new entry last.
    for relative, before, after, source_relative in FILES:
        copy_atomic(PACKAGE / source_relative, ROOT / relative)
    run(['systemctl', 'restart', SERVICE])
    deadline = time.monotonic() + 30
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    last_error = 'service not ready'
    while time.monotonic() < deadline:
        try:
            with opener.open('http://127.0.0.1:8787/healthz', timeout=2) as response:
                if json.load(response).get('ok'):
                    break
        except Exception as error:
            last_error = str(error)
            time.sleep(1)
    else:
        raise RuntimeError('Writing service health check failed: ' + last_error)
    for relative, before, after, source_relative in FILES:
        if digest(ROOT / relative) != after:
            raise RuntimeError('Installed checksum mismatch: ' + relative)
except Exception:
    for item in reversed(transaction):
        target = ROOT / item['path']
        saved = backup / item['path']
        if item['before']:
            copy_atomic(saved, target)
        else:
            target.unlink(missing_ok=True)
    run(['systemctl', 'restart', SERVICE])
    raise

print('CHART_TIMEOUT_DEPLOY_OK')
print('Task 1 model timeout: 90 seconds; total retry budget: 110 seconds; browser timeout: 125 seconds.')
print('Only the writing backend and isolated writing frontend assets were updated.')
print('Backup:', backup)
