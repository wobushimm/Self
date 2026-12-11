import re
import unittest
from html.parser import HTMLParser
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[1]
STATIC = PROJECT_ROOT / "static"
MODULES = sorted((STATIC / "js").rglob("*.js"))


class PageMarkup(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.scripts, self.styles, self.pages, self.routes = [], [], [], [], []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "script" and "src" in attrs:
            self.scripts.append(attrs)
        if tag == "link" and attrs.get("rel") == "stylesheet":
            self.styles.append(attrs["href"])
        if "data-page" in attrs:
            self.pages.append(attrs["data-page"])
        if "data-route" in attrs:
            self.routes.append(attrs["data-route"])


class StaticFrontendTests(unittest.TestCase):
    def setUp(self):
        self.html = (STATIC / "index.html").read_text(encoding="utf-8")
        self.page = PageMarkup()
        self.page.feed(self.html)

    def test_single_module_entry_and_no_legacy_scripts(self):
        self.assertEqual(self.page.scripts, [{"type": "module", "src": "/static/js/main.js"}])
        for legacy in ("app.js", "mjpeg.js", "styles.css"):
            self.assertFalse((STATIC / legacy).exists(), legacy)
        self.assertEqual(self.page.styles, [f"/static/css/{name}.css" for name in ("tokens", "layout", "components", "features")])
        for href in self.page.styles:
            self.assertTrue((STATIC / href.removeprefix("/static/")).is_file())
        self.assertTrue((STATIC / "icons.svg").is_file())

    def test_four_task_pages_and_navigation(self):
        self.assertEqual(self.page.pages, ["home", "security", "people", "records"])
        self.assertEqual(sorted(set(self.page.routes)), ["home", "people", "records", "security"])
        self.assertEqual(len(self.page.routes), 8)

    def test_unique_ids_and_required_sections(self):
        self.assertEqual(len(self.page.ids), len(set(self.page.ids)))
        required = {
            "statusPc", "statusA", "statusB", "lastUpdated", "refreshBtn", "themeBtn", "offlineBanner",
            "metricGrid", "lightOnBtn", "brightnessInput", "fanAutoBtn", "temperatureForm", "doorOpenBtn",
            "doorCloseBtn", "accessLockBtn", "accessUnlockBtn", "liveImage", "liveOverlay", "faceRecognizeBtn",
            "snapshotBtn", "uploadForm", "uploadModeFace", "uploadWarning", "enrollSourceCamera", "enrollSourceFile",
            "enrollForm", "peopleList", "keypadForm", "recordsForm", "recordsStart", "recordsEnd", "recordsEntity",
            "trendChart", "logTabs", "logList", "confirmDialog", "imageDialog", "toastRegion",
        }
        self.assertTrue(required <= set(self.page.ids), required - set(self.page.ids))
        self.assertIn("舵机指令状态，未验证门位", self.html)
        self.assertNotRegex(self.html, r'id="[^"]*[Ww]indow')

    def test_relative_module_imports_resolve_inside_static_directory(self):
        self.assertGreater(len(MODULES), 10)
        for module in MODULES:
            for target in re.findall(r'from [\'"]([^\'"]+)[\'"]', module.read_text(encoding="utf-8")):
                with self.subTest(module=module.name, target=target):
                    self.assertTrue(target.startswith("."))
                    resolved = (module.parent / target).resolve()
                    self.assertTrue(resolved.is_relative_to(STATIC.resolve()))
                    self.assertTrue(resolved.is_file())

    def test_literal_dom_selectors_resolve_to_existing_markup(self):
        for module in MODULES:
            script = module.read_text(encoding="utf-8")
            for target in re.findall(r'\$\("#([A-Za-z][A-Za-z0-9_-]*)"\)', script):
                with self.subTest(module=module.name, target=target):
                    self.assertIn(target, self.page.ids)

    def test_no_cdn_or_external_resources(self):
        for path in [STATIC / "index.html", STATIC / "icons.svg", *MODULES, *(STATIC / "css").glob("*.css")]:
            text = path.read_text(encoding="utf-8").replace("http://www.w3.org/2000/svg", "")
            with self.subTest(path=path.name):
                self.assertNotRegex(text, r"https?://")

    def test_frontend_no_longer_uses_window_opening_endpoints(self):
        for module in MODULES:
            script = module.read_text(encoding="utf-8")
            with self.subTest(module=module.name):
                self.assertNotIn("/api/services/opening/set", script)
                self.assertNotIn("/api/sensors/opening", script)


if __name__ == "__main__":
    unittest.main()
