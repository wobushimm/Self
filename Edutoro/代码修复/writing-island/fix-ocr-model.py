import base64
import datetime
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import time
import urllib.error
import urllib.request

root = Path('/var/www/edutoro-ielts')
env_path = root / '.env'
service = 'edutoro-writing-node.service'
new_model = 'qwen3.5-ocr'

original = env_path.read_text()
lines = original.splitlines()
matches = [i for i, line in enumerate(lines) if line.strip().startswith('QWEN_OCR_MODEL=')]
if len(matches) != 1:
    raise RuntimeError(f'Expected one QWEN_OCR_MODEL entry, found {len(matches)}')
old_model = lines[matches[0]].split('=', 1)[1].strip()

backup_dir = Path('/var/backups/edutoro-writing') / datetime.datetime.now().strftime('%Y%m%d-%H%M%S-ocr-model')
backup_dir.mkdir(parents=True)
shutil.copy2(env_path, backup_dir / '.env')
print('Backup:', backup_dir)
print('Changing OCR model:', old_model, '->', new_model)

if old_model != new_model:
    lines[matches[0]] = 'QWEN_OCR_MODEL=' + new_model
    updated = '\n'.join(lines) + ('\n' if original.endswith('\n') else '')
    fd, temporary = tempfile.mkstemp(prefix='.env.ocr-', dir=root)
    os.close(fd)
    try:
        Path(temporary).write_text(updated)
        os.chmod(temporary, env_path.stat().st_mode & 0o777)
        os.chown(temporary, env_path.stat().st_uid, env_path.stat().st_gid)
        os.replace(temporary, env_path)
    finally:
        Path(temporary).unlink(missing_ok=True)

try:
    subprocess.run(['systemctl', 'restart', service], check=True)
    deadline = time.monotonic() + 30
    while time.monotonic() < deadline:
        if subprocess.run(['systemctl', 'is-active', '--quiet', service]).returncode == 0:
            break
        time.sleep(1)
    else:
        raise RuntimeError('Writing service did not become active')

    pid = subprocess.check_output(['systemctl', 'show', service, '-p', 'MainPID', '--value'], text=True).strip()
    entries = (Path('/proc') / pid / 'environ').read_bytes().split(b'\0')
    runtime = {}
    for entry in entries:
        if b'=' in entry:
            name, value = entry.split(b'=', 1)
            runtime[name.decode()] = value.decode()
    if runtime.get('QWEN_OCR_MODEL') != new_model:
        raise RuntimeError('Restarted process did not load the new OCR model')

    key = runtime.get('QWEN_OCR_API_KEY') or runtime.get('QWEN_API_KEY')
    base = runtime.get('QWEN_OCR_BASE_URL') or runtime.get('QWEN_BASE_URL')
    png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII='
    body = json.dumps({
        'model': new_model,
        'messages': [{'role': 'user', 'content': [
            {'type': 'text', 'text': 'Read any visible text. Return JSON only.'},
            {'type': 'image_url', 'image_url': {'url': 'data:image/png;base64,' + png}},
        ]}],
        'stream': False,
        'max_tokens': 20,
    }).encode()
    request = urllib.request.Request(
        base.rstrip('/') + '/chat/completions', data=body,
        headers={'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key}, method='POST')
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            result = response.read(1000).decode(errors='replace')
            print('OCR probe HTTP', response.status, result)
    except urllib.error.HTTPError as error:
        result = error.read(1000).decode(errors='replace')
        print('OCR probe HTTP', error.code, result)
        if error.code == 404 or 'model_not_found' in result:
            raise RuntimeError('Selected OCR model is still unavailable')
except Exception:
    shutil.copy2(backup_dir / '.env', env_path)
    subprocess.run(['systemctl', 'restart', service])
    print('Failed; original configuration restored from', backup_dir)
    raise

print('OCR_MODEL_FIX_OK')
print('Service:', service, 'active')
