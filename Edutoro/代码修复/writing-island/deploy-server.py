"""Deploy the already-uploaded writing-only package with service checks and rollback."""
import datetime
import hashlib
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.request

ROOT = Path('/var/www/edutoro-ielts')
PACKAGE = Path('/tmp/writing-island-release')
INSTALL = PACKAGE / 'install.py'
EXPECTED_MANIFEST = 'a7bf68e3d92427e4b28a3ea45698f8d1fbcb66ce8e5f75a20ff99ffe595ecd2a'
EXPECTED_INSTALLER = 'eb701d34b240b60fd3279b633454d44cd2a078e06dfc6e88e0f96672f0dc38c4'

def command(args):
    result = subprocess.run(args, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    print(result.stdout, end='', flush=True)
    if result.returncode:
        raise RuntimeError('Command failed: ' + ' '.join(args))
    return result.stdout

def install(*args):
    return command([sys.executable, str(INSTALL), '--root', str(ROOT), *args])

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

if sha(PACKAGE / 'manifest.json') != EXPECTED_MANIFEST or sha(INSTALL) != EXPECTED_INSTALLER:
    raise RuntimeError('Uploaded package differs from the verified local package; stopped.')
install()

services = ['edutoro-writing-node.service', 'edutoro-writing-api.service']
active = [s for s in services if subprocess.run(['systemctl', 'is-active', '--quiet', s]).returncode == 0]
if len(active) != 1:
    raise RuntimeError('Expected exactly one active writing service; stopped before changes: ' + repr(active))
service = active[0]
pid = int(subprocess.check_output(['systemctl', 'show', service, '--property=MainPID', '--value'], text=True).strip())
proc = Path('/proc') / str(pid)
cmdline = (proc / 'cmdline').read_bytes().replace(b'\0', b' ').decode()
cwd = (proc / 'cwd').resolve()
if cwd != ROOT or 'deepseek-writing-review.mjs' not in cmdline:
    raise RuntimeError('Writing service process does not match the project; stopped before changes.')
print('Verified writing service:', service, 'PID:', pid, flush=True)

backup = Path('/var/backups/edutoro-writing') / datetime.datetime.now().strftime('%Y%m%d-%H%M%S-%f')
backup.mkdir(parents=True)
print('Persistent backup directory:', backup, flush=True)
source_backup = None
web_backup = None
opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))

def keep_backup(output, stage):
    match = re.search(r'备份目录：\s*(\S+)', output)
    if not match:
        return None
    original = Path(match.group(1))
    try:
        shutil.copytree(original, backup / stage)
        return backup / stage
    except Exception:
        # Preserve the installer's original recovery path even if the copy fails.
        print('Keeping original backup:', original, flush=True)
        return original

def api_ready():
    deadline = time.monotonic() + 30
    last = 'not ready'
    while time.monotonic() < deadline:
        try:
            with opener.open('http://127.0.0.1:8787/healthz', timeout=2) as r:
                if not json.load(r).get('ok'):
                    raise RuntimeError('healthz did not report ok')
            try:
                opener.open('http://127.0.0.1:8787/api/writing-review-jobs/active', timeout=2)
            except urllib.error.HTTPError as error:
                if error.code == 401:
                    return
                raise
            raise RuntimeError('Writing job endpoint unexpectedly allowed anonymous access')
        except Exception as error:
            last = str(error)
            time.sleep(1)
    raise RuntimeError('Writing API startup check failed: ' + last)

try:
    source_backup = keep_backup(install('--apply-source'), 'source')
    command(['systemctl', 'restart', service])
    api_ready()
    web_backup = keep_backup(install('--publish-web'), 'web')
    manifest = json.loads((PACKAGE / 'manifest.json').read_text())
    for item in manifest['source'] + manifest['web']:
        if sha(ROOT / item['path']) != item['after']:
            raise RuntimeError('Post-deployment checksum mismatch: ' + item['path'])
    for item in manifest['preserve']:
        if sha(ROOT / item['path']) != item['sha256']:
            raise RuntimeError('Original live asset changed: ' + item['path'])
    api_ready()
    command(['systemctl', 'is-active', service])
except Exception:
    print('Deployment failed; attempting rollback.', flush=True)
    for saved in [web_backup, source_backup]:
        if saved:
            try:
                install('--rollback', str(saved))
            except Exception as error:
                print('ROLLBACK NEEDS ATTENTION:', str(error), 'Backup:', saved, flush=True)
    if source_backup:
        try:
            command(['systemctl', 'restart', service])
        except Exception as error:
            print('SERVICE RESTART NEEDS ATTENTION:', str(error), flush=True)
    raise

(backup / 'deployment.json').write_text(json.dumps({'root': str(ROOT), 'service': service, 'sourceBackup': str(source_backup) if source_backup else None, 'webBackup': str(web_backup) if web_backup else None}, indent=2))
print('WRITING_DEPLOY_OK', flush=True)
print('Only writing files and the writing-enabled frontend entry were updated.', flush=True)
print('Original title and original JS/CSS assets preserved. Backup:', backup, flush=True)
print('Real OCR, scoring and public website access still require user acceptance.', flush=True)
