import json
import os
from pathlib import Path
import urllib.error
import urllib.request

service = 'edutoro-writing-node.service'
pid = os.popen(f'systemctl show {service} -p MainPID --value').read().strip()
raw = (Path('/proc') / pid / 'environ').read_bytes().split(b'\0')
env = {}
for item in raw:
    if b'=' in item:
        name, value = item.split(b'=', 1)
        env[name.decode(errors='replace')] = value.decode(errors='replace')

print('Non-secret model configuration:')
for name in sorted(env):
    upper = name.upper()
    if any(word in upper for word in ('KEY', 'TOKEN', 'SECRET', 'PASSWORD')):
        continue
    if any(word in upper for word in ('MODEL', 'BASE_URL', 'API_BASE')):
        print(f'{name}={env[name]}')

key = env.get('QWEN_OCR_API_KEY') or env.get('QWEN_API_KEY')
base = env.get('QWEN_OCR_BASE_URL') or env.get('QWEN_BASE_URL')
if not key or not base:
    raise SystemExit('OCR key or base URL is missing')

request = urllib.request.Request(
    base.rstrip('/') + '/models',
    headers={'Authorization': 'Bearer ' + key},
)
try:
    with urllib.request.urlopen(request, timeout=30) as response:
        payload = json.load(response)
        models = payload.get('data', []) if isinstance(payload, dict) else []
        print('\nModels returned by current workspace:', len(models))
        for item in models:
            model = item.get('id') if isinstance(item, dict) else None
            if model:
                print(model)
except urllib.error.HTTPError as error:
    print('\nGET /models HTTP', error.code, error.read(2000).decode(errors='replace'))
except Exception as error:
    print('\nGET /models ERROR', type(error).__name__, str(error))

for candidate in [Path('/var/www/edutoro-ielts/.env'), Path('/etc/default/edutoro-writing-node')]:
    if not candidate.is_file():
        continue
    print(f'\nNon-secret entries in {candidate}:')
    for line in candidate.read_text(errors='replace').splitlines():
        stripped = line.strip()
        if not stripped or stripped.startswith('#') or '=' not in stripped:
            continue
        name, value = stripped.removeprefix('export ').split('=', 1)
        upper = name.strip().upper()
        if any(word in upper for word in ('KEY', 'TOKEN', 'SECRET', 'PASSWORD')):
            continue
        if any(word in upper for word in ('MODEL', 'BASE_URL', 'API_BASE')):
            print(f'{name.strip()}={value.strip()}')
