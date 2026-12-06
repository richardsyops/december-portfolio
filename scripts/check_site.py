from html.parser import HTMLParser
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]

class SiteParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.duplicates = []
        self.refs = []
        self.anchors = []
        self.images_without_alt = []
        self.meta = {}
        self.title_seen = False
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        element_id = attrs.get("id")
        if element_id:
            if element_id in self.ids:
                self.duplicates.append(element_id)
            self.ids.add(element_id)
        if tag == "img" and "alt" not in attrs:
            self.images_without_alt.append(attrs.get("src", "(unknown image)"))
        if tag == "meta":
            key = attrs.get("name") or attrs.get("property")
            if key:
                self.meta[key] = attrs.get("content", "")
        for key in ("src", "href"):
            value = attrs.get(key, "")
            if not value:
                continue
            if value.startswith("#"):
                self.anchors.append(value[1:])
            elif not re.match(r"^(https?:|mailto:|tel:|data:|javascript:)", value):
                self.refs.append(value.split("#", 1)[0].split("?", 1)[0])
    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)

index = ROOT / "index.html"
if not index.is_file():
    sys.exit("FAIL: root index.html is missing")
html = index.read_text(encoding="utf-8")
parser = SiteParser()
parser.feed(html)
missing = sorted({ref for ref in parser.refs if ref and not (ROOT / ref).is_file()})
broken_anchors = sorted({anchor for anchor in parser.anchors if anchor and anchor not in parser.ids})
errors = []
if parser.duplicates:
    errors.append("Duplicate IDs: " + ", ".join(parser.duplicates))
if missing:
    errors.append("Missing local assets: " + ", ".join(missing))
if broken_anchors:
    errors.append("Broken in-page anchors: " + ", ".join(broken_anchors))
if parser.images_without_alt:
    errors.append("Images missing alt attributes: " + ", ".join(parser.images_without_alt))
if not re.search(r"<title>[^<]+</title>", html, re.IGNORECASE):
    errors.append("Missing or empty document title")
if len(parser.meta.get("description", "")) < 50:
    errors.append("Missing or too-short meta description")
if not re.search(r'<link[^>]+rel=["\\']canonical["\\']', html, re.IGNORECASE):
    errors.append("Missing canonical URL")
if not (ROOT / "robots.txt").is_file() or not (ROOT / "sitemap.xml").is_file():
    errors.append("robots.txt or sitemap.xml is missing")
structured = re.search(r'<script type=["\\']application/ld\\+json["\\']>(.*?)</script>', html, re.IGNORECASE | re.DOTALL)
if not structured:
    errors.append("Missing JSON-LD structured data")
else:
    try:
        json.loads(structured.group(1))
    except json.JSONDecodeError as error:
        errors.append(f"Invalid JSON-LD: {error}")

source_files = [index, ROOT / "css/style.css", *sorted((ROOT / "js").glob("*.js"))]
source = "\\n".join(path.read_text(encoding="utf-8") for path in source_files if path.is_file())
if re.search(r"lorem ipsum|TODO", source, re.IGNORECASE):
    errors.append("Placeholder text or TODO marker found")
if errors:
    print("\\n".join("FAIL: " + error for error in errors))
    sys.exit(1)
print(f"PASS: {len(parser.ids)} unique IDs; {len(parser.refs)} local references; SEO, JSON-LD, image alt text and page links validated.")
