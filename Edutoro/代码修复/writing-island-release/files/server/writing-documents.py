"""Extract editable text from a bounded DOCX upload using only the standard library."""
import io
import json
import sys
import zipfile
import xml.etree.ElementTree as ET


def extract_docx(data):
    if len(data) > 5 * 1024 * 1024:
        raise ValueError('Word 文件不能超过 5 MB。')
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        if len(archive.infolist()) > 2000:
            raise ValueError('文档结构过大，请精简后上传。')
        info = archive.getinfo('word/document.xml')
        if info.file_size > 8 * 1024 * 1024:
            raise ValueError('文档正文过大，请精简后上传。')
        xml = archive.read(info)
        if b'<!DOCTYPE' in xml or b'<!ENTITY' in xml:
            raise ValueError('文档格式不受支持。')
        root = ET.fromstring(xml)
        ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
        paragraphs = []
        for paragraph in root.findall('.//w:p', ns):
            text = ''.join(node.text or '' for node in paragraph.findall('.//w:t', ns)).strip()
            if text:
                paragraphs.append(text)
        text = '\n\n'.join(paragraphs)
        if not text:
            raise ValueError('没有提取到正文，扫描图片请使用题图上传。')
        if len(text) > 24000:
            raise ValueError('文档文字过长，请只保留本次题目或作文。')
        has_images = any(name.startswith('word/media/') for name in archive.namelist())
        return {'text': text, 'hasImages': has_images}


if __name__ == '__main__':
    try:
        data = sys.stdin.buffer.read(5 * 1024 * 1024 + 1)
        print(json.dumps(extract_docx(data), ensure_ascii=False))
    except Exception as error:
        message = str(error) if isinstance(error, ValueError) else '无法读取此文件，请上传有效的 .docx 文档。'
        print(json.dumps({'error': message}, ensure_ascii=False))
        sys.exit(1)
