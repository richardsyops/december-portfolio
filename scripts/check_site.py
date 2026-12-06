from html.parser import HTMLParser
from pathlib import Path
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
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        element_id = attrs.get("id")
        if element_id:
            if element_id in self.ids:
                self.duplicates.append(element_id)
            self.ids.add(element_id)
        for key in ("src", "href"):
            value = attrs.get(key, "")
            if not value:
                continue
            if value.startswith("#"):
                self.anchors.append(value[1:])
            elif not re.match(r"^(https?:|mailto:|tel:|data:|javascript:)", value):
                self.refs.append(value.split("#", 1)[0].split("?", 1)[0])

index = ROOT / "index.html"
if not index.is_file():
    sys.exit("FAIL: root index.html is missing")
parser = SiteParser()
parser.feed(index.read_text(encoding="utf-8"))
missing = sorted({ref for ref in parser.refs if ref and not (ROOT / ref).is_file()})
broken_anchors = sorted({anchor for anchor in parser.anchors if anchor and anchor not in parser.ids})
if parser.duplicates:
    print("Duplicate IDs:", ", ".join(parser.duplicates))
if missing:
    print("Missing local assets:", ", ".join(missing))
if broken_anchors:
    print("Broken in-page anchors:", ", ".join(broken_anchors))
source_files = [ROOT / "index.html", ROOT / "css/style.css", *sorted((ROOT / "js").glob("*.js"))]
source = "\n".join(path.read_text(encoding="utf-8") for path in source_files if path.is_file())
if re.search(r"lorem ipsum|TODO", source, re.IGNORECASE):
    print("Placeholder text or TODO marker found")
    sys.exit(1)
if parser.duplicates or missing or broken_anchors:
    sys.exit(1)
print(f"PASS: {len(parser.ids)} unique IDs; {len(parser.refs)} local references; all assets and anchors resolve.")
