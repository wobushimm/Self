import importlib.util
import io
import unittest
import zipfile
from pathlib import Path

spec = importlib.util.spec_from_file_location('writing_documents', Path(__file__).with_name('writing-documents.py'))
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def docx(xml, image=False):
    output = io.BytesIO()
    with zipfile.ZipFile(output, 'w', zipfile.ZIP_DEFLATED) as archive:
        archive.writestr('word/document.xml', xml)
        if image:
            archive.writestr('word/media/chart.png', b'fixture')
    return output.getvalue()


class DocumentTests(unittest.TestCase):
    def test_paragraphs_and_tables_keep_text_and_images_are_reported(self):
        xml = '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>Question one.</w:t></w:r></w:p><w:tbl><w:tr><w:tc><w:p><w:r><w:t>Table cell.</w:t></w:r></w:p></w:tc></w:tr></w:tbl></w:body></w:document>'
        result = module.extract_docx(docx(xml, True))
        self.assertEqual(result['text'], 'Question one.\n\nTable cell.')
        self.assertTrue(result['hasImages'])

    def test_image_only_document_explains_fallback(self):
        with self.assertRaisesRegex(ValueError, '扫描图片'):
            module.extract_docx(docx('<document/>', True))

    def test_large_xml_is_rejected_before_decompression(self):
        with self.assertRaisesRegex(ValueError, '正文过大'):
            module.extract_docx(docx(' ' * (8 * 1024 * 1024 + 1)))

    def test_entities_are_rejected(self):
        with self.assertRaisesRegex(ValueError, '格式不受支持'):
            module.extract_docx(docx('<!DOCTYPE test><document/>'))


if __name__ == '__main__':
    unittest.main()
