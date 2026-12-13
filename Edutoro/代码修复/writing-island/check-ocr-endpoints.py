import base64
import json
import os
from pathlib import Path
import urllib.error
import urllib.request

pid = os.popen("systemctl show edutoro-writing-node.service -p MainPID --value").read().strip()
raw = (Path('/proc') / pid / 'environ').read_bytes().split(b'\0')
env = {}
for item in raw:
    if b'=' in item:
        key, value = item.split(b'=', 1)
        env[key.decode()] = value.decode()

key = env.get('QWEN_OCR_API_KEY') or env.get('QWEN_API_KEY')
current = env.get('QWEN_OCR_BASE_URL') or env.get('QWEN_BASE_URL')
if not key or not current:
    raise SystemExit('OCR key or base URL is missing')

# Valid 1x1 PNG. We only need to distinguish endpoint/model errors from image-content errors.
png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII='
models = [
    env.get('QWEN_OCR_MODEL', 'qwen-vl-ocr-latest'),
    'qwen-vl-ocr',
    'qwen-vl-ocr-2025-11-20',
    'qwen-vl-ocr-2025-08-28',
    'qwen3.5-ocr',
]

payload_template = {
    'messages': [{'role': 'user', 'content': [
        {'type': 'text', 'text': 'Read any visible text. Return JSON only.'},
        {'type': 'image_url', 'image_url': {'url': 'data:image/png;base64,' + png}},
    ]}],
    'stream': False,
    'max_tokens': 20,
}

for model in dict.fromkeys(models):
    payload = json.dumps({'model': model, **payload_template}).encode()
    req = urllib.request.Request(
        current.rstrip('/') + '/chat/completions',
        data=payload,
        headers={'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key},
        method='POST',
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as response:
            body = response.read(1000).decode(errors='replace')
            print(model, 'HTTP', response.status, body)
    except urllib.error.HTTPError as error:
        print(model, 'HTTP', error.code, error.read(1000).decode(errors='replace'))
    except Exception as error:
        print(model, 'ERROR', type(error).__name__, str(error))
