import re
import unittest
from html.parser import HTMLParser
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[1]
STATIC = PROJECT_ROOT / "static"


class PageMarkup(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.scripts = [], []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "script" and "src" in attrs:
            self.scripts.append(attrs)


class StaticFrontendTests(unittest.TestCase):
    def setUp(self):
        self.html = (STATIC / "index.html").read_text(encoding="utf-8")
        self.page = PageMarkup()
        self.page.feed(self.html)

    def test_page_keeps_unique_ids_and_required_interaction_targets(self):
        self.assertEqual(len(self.page.ids), len(set(self.page.ids)))
        required = {"statePanel", "cameraPanel", "controlPanel", "faceEnrollmentPanel",
                    "historyFilterForm", "historySummary", "historyStart", "historyEnd", "historyEntity",
                    "analysisPreview", "analysisPreviewImage", "cameraModeFace", "cameraModeObject",
                    "cameraSnapshotBtn", "snapshotPreview", "snapshotDownload", "faceRegisterForm",
                    "faceCapturedPreview", "registeredFacesList", "imagePreviewModal", "lockBtn"}
        self.assertTrue(required <= set(self.page.ids))

    def test_entry_is_a_module_and_player_loads_before_it(self):
        sources = [item["src"] for item in self.page.scripts]
        entry = next(item for item in self.page.scripts if item["src"] == "/static/app.js")
        self.assertEqual(entry.get("type"), "module")
        self.assertLess(sources.index("/static/mjpeg.js"), sources.index("/static/app.js"))
        for item in self.page.scripts:
            if item["src"].startswith("/static/"):
                self.assertTrue((STATIC / item["src"].removeprefix("/static/")).is_file())

    def test_relative_module_imports_resolve_inside_static_directory(self):
        modules = [STATIC / "app.js", *sorted((STATIC / "js").glob("*.js"))]
        self.assertGreater(len(modules), 4)
        for module in modules:
            for target in re.findall(r'from [\'"]([.][^\'"]+)[\'"]', module.read_text(encoding="utf-8")):
                with self.subTest(module=module.name, target=target):
                    resolved = (module.parent / target).resolve()
                    self.assertTrue(resolved.is_relative_to(STATIC.resolve()))
                    self.assertTrue(resolved.is_file())

    def test_literal_dom_selectors_resolve_to_existing_markup(self):
        for module in [STATIC / "app.js", *sorted((STATIC / "js").glob("*.js"))]:
            script = module.read_text(encoding="utf-8")
            for target in re.findall(r'querySelector\("#([A-Za-z][A-Za-z0-9_-]*)"\)', script):
                with self.subTest(module=module.name, target=target):
                    self.assertIn(target, self.page.ids)

    def test_enrollment_and_preview_styles_keep_responsive_hidden_layout(self):
        styles = (STATIC / "styles.css").read_text(encoding="utf-8")
        self.assertIn(".face-enrollment-layout", styles)
        self.assertIn(".face-camera-frame [hidden] {\n  display: none !important;\n}", styles)
        self.assertIn(".face-enrollment-layout {\n    grid-template-columns: 1fr;", styles)
        self.assertIn(".image-modal", styles)
        self.assertIn(".small-btn.danger", styles)
