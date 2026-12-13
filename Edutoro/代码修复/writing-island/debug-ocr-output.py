import base64
import json
import os
from pathlib import Path
import urllib.error
import urllib.request

image = Path('/tmp/edutoro-ocr-debug/ocr-test.png').read_bytes()
pid = os.popen('systemctl show edutoro-writing-node.service -p MainPID --value').read().strip()
entries = (Path('/proc') / pid / 'environ').read_bytes().split(b'\0')
env = {}
for entry in entries:
    if b'=' in entry:
        name, value = entry.split(b'=', 1)
        env[name.decode()] = value.decode()

base = env.get('QWEN_OCR_BASE_URL') or env.get('QWEN_BASE_URL')
key = env.get('QWEN_OCR_API_KEY') or env.get('QWEN_API_KEY')
models = ['qwen3-vl-plus', 'qwen3.5-plus', 'qwen3.5-ocr']
models = list(dict.fromkeys(item for item in models if item))
prompt = '''Read this IELTS Academic Writing Task 1 image. Return exactly one valid JSON object, without markdown or any text before or after it:
{"taskPrompt":"...","chartContext":"...","confidence":0.0,"warnings":[]}
taskPrompt and chartContext MUST both be JSON strings, never objects or arrays. Escape line breaks inside strings as \\n. Extract the complete English question, title, axes, legends, units, years and every visible data point. For every series, list its value at every year. Never stop after the legend and axis labels. Never invent unclear values.'''
for model in models:
    payload = json.dumps({
        'model': model,
        'messages': [{'role': 'user', 'content': [
            {'type': 'text', 'text': prompt},
            {'type': 'image_url', 'image_url': {'url': 'data:image/png;base64,' + base64.b64encode(image).decode()}, 'min_pixels': 65536, 'max_pixels': 2073600},
        ]}],
        'stream': False,
        'temperature': 0,
        'max_tokens': 2200,
    }).encode()
    request = urllib.request.Request(base.rstrip('/') + '/chat/completions', data=payload, headers={
        'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key,
    }, method='POST')
    print('\n===== MODEL', model, '=====')
    try:
        with urllib.request.urlopen(request, timeout=120) as response:
            result = json.load(response)
    except urllib.error.HTTPError as error:
        print('HTTP', error.code, error.read(4000).decode(errors='replace'))
        continue
    content = result.get('choices', [{}])[0].get('message', {}).get('content', '')
    print('CONTENT_LENGTH', len(content))
    print(content)
    try:
        clean = content.replace('```json', '').replace('```', '').strip()
        parsed = json.loads(clean)
        context = parsed.get('chartContext')
        print('JSON_PARSE_OK', 'CHART_CONTEXT_TYPE', type(context).__name__)
    except Exception as error:
        print('JSON_PARSE_ERROR', repr(error))
