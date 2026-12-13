"""Deploy the Task 1 OCR JSON hotfix only, with checksum guard and rollback."""
import datetime
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import time
import urllib.error
import urllib.request

ROOT = Path('/var/www/edutoro-ielts')
TARGET = ROOT / 'server/deepseek-writing-review.mjs'
SOURCE = Path('/tmp/edutoro-ocr-json-hotfix/server-review/server/deepseek-writing-review.mjs')
SERVICE = 'edutoro-writing-node.service'
BEFORE = '48d54d995a4afce6ae046a8d535ee93866949254063ec467db1e5fe8325be70f'
AFTER = '6059e2e06603c071f183615c105537a1f61fdabd36e9ec8acc2fd0d1d8bbff46'


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def run(args):
    result = subprocess.run(args, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    print(result.stdout, end='', flush=True)
    if result.returncode:
        raise RuntimeError('Command failed: ' + ' '.join(args))


if sha(SOURCE) != AFTER:
    raise RuntimeError('Hotfix source checksum mismatch; stopped.')
if sha(TARGET) not in (BEFORE, AFTER):
    raise RuntimeError('Online writing backend has unrelated changes; stopped before overwrite.')

run(['node', '--check', str(SOURCE)])
if sha(TARGET) == AFTER:
    print('OCR_JSON_HOTFIX_ALREADY_INSTALLED')
    raise SystemExit(0)

backup = Path('/var/backups/edutoro-writing') / (datetime.datetime.now().strftime('%Y%m%d-%H%M%S-%f') + '-ocr-json')
backup.mkdir(parents=True)
shutil.copy2(TARGET, backup / TARGET.name)
(backup / 'deployment.json').write_text(json.dumps({
    'target': str(TARGET),
    'before': BEFORE,
    'after': AFTER,
}, indent=2))

metadata = TARGET.stat()
fd, temporary = tempfile.mkstemp(prefix='.writing-ocr-hotfix-', dir=TARGET.parent)
Path(temporary).unlink(missing_ok=True)
try:
    shutil.copy2(SOURCE, temporary)
    Path(temporary).chmod(metadata.st_mode)
    Path(temporary).replace(TARGET)
    run(['systemctl', 'restart', SERVICE])
    deadline = time.monotonic() + 30
    last_error = 'service not ready'
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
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
    if sha(TARGET) != AFTER:
        raise RuntimeError('Installed file checksum mismatch.')
except Exception:
    shutil.copy2(backup / TARGET.name, TARGET)
    run(['systemctl', 'restart', SERVICE])
    raise

print('OCR_JSON_HOTFIX_OK')
print('Changed only:', TARGET)
print('Backup:', backup)
