"""Deploy the Task 1 chart-vision model update only, with rollback."""
import datetime
import hashlib
import json
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import time
import urllib.request

ROOT = Path('/var/www/edutoro-ielts')
TARGET = ROOT / 'server/deepseek-writing-review.mjs'
ENV_FILE = ROOT / '.env'
SOURCE = Path('/tmp/edutoro-task1-vision/server-review/server/deepseek-writing-review.mjs')
SERVICE = 'edutoro-writing-node.service'
BEFORE = '6059e2e06603c071f183615c105537a1f61fdabd36e9ec8acc2fd0d1d8bbff46'
AFTER = 'a21d548a9595c16e0ca9b716b1522f82729b5b683a071013a1a544d2d4f3743d'
MODEL = 'qwen3.5-plus'


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def run(args):
    result = subprocess.run(args, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    print(result.stdout, end='', flush=True)
    if result.returncode:
        raise RuntimeError('Command failed: ' + ' '.join(args))


def replace_atomic(path, content):
    metadata = path.stat()
    fd, name = tempfile.mkstemp(prefix='.task1-vision-', dir=path.parent)
    try:
        with open(fd, 'w') as output:
            output.write(content)
        Path(name).chmod(metadata.st_mode)
        if hasattr(shutil, 'chown'):
            shutil.chown(name, user=metadata.st_uid, group=metadata.st_gid)
        Path(name).replace(path)
    finally:
        Path(name).unlink(missing_ok=True)


if sha(SOURCE) != AFTER:
    raise RuntimeError('Task 1 vision source checksum mismatch; stopped.')
if sha(TARGET) not in (BEFORE, AFTER):
    raise RuntimeError('Online writing backend has unrelated changes; stopped before overwrite.')
run(['node', '--check', str(SOURCE)])

env_text = ENV_FILE.read_text()
match = re.search(r'(?m)^QWEN_OCR_MODEL=(.*)$', env_text)
if not match:
    raise RuntimeError('QWEN_OCR_MODEL is missing; stopped.')
current_model = match.group(1).strip()
if current_model not in ('qwen3.5-ocr', MODEL):
    raise RuntimeError('OCR model has unrelated changes; stopped: ' + current_model)

if sha(TARGET) == AFTER and current_model == MODEL:
    print('TASK1_VISION_ALREADY_INSTALLED')
    raise SystemExit(0)

backup = Path('/var/backups/edutoro-writing') / (datetime.datetime.now().strftime('%Y%m%d-%H%M%S-%f') + '-task1-vision')
backup.mkdir(parents=True)
shutil.copy2(TARGET, backup / TARGET.name)
shutil.copy2(ENV_FILE, backup / '.env')
(backup / 'deployment.json').write_text(json.dumps({
    'changed': [str(TARGET), str(ENV_FILE)],
    'modelBefore': current_model,
    'modelAfter': MODEL,
}, indent=2))

try:
    shutil.copy2(SOURCE, TARGET)
    updated_env = re.sub(r'(?m)^QWEN_OCR_MODEL=.*$', 'QWEN_OCR_MODEL=' + MODEL, env_text)
    replace_atomic(ENV_FILE, updated_env)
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
    pid = subprocess.check_output(['systemctl', 'show', SERVICE, '-p', 'MainPID', '--value'], text=True).strip()
    runtime = (Path('/proc') / pid / 'environ').read_bytes()
    if b'QWEN_OCR_MODEL=qwen3.5-plus\0' not in runtime:
        raise RuntimeError('Writing service did not load the chart-vision model.')
    if sha(TARGET) != AFTER:
        raise RuntimeError('Installed source checksum mismatch.')
except Exception:
    shutil.copy2(backup / TARGET.name, TARGET)
    shutil.copy2(backup / '.env', ENV_FILE)
    run(['systemctl', 'restart', SERVICE])
    raise

print('TASK1_VISION_DEPLOY_OK')
print('Model:', MODEL)
print('Changed only:', TARGET, 'and QWEN_OCR_MODEL in', ENV_FILE)
print('Backup:', backup)
