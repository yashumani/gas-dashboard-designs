"""Refresh the distribution ZIPs and offline source viewer from templates/."""
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parent
DOWNLOADS = ROOT / "downloads"
DOWNLOADS.mkdir(exist_ok=True)
FILES = ("Code.gs", "Index.html", "README.md")
offline_sources = {}

with ZipFile(DOWNLOADS / "gas-dashboard-designs.zip", "w", ZIP_DEFLATED) as collection:
    for folder in sorted((ROOT / "templates").iterdir()):
        if not folder.is_dir():
            continue
        with ZipFile(DOWNLOADS / f"{folder.name}.zip", "w", ZIP_DEFLATED) as single:
            for name in FILES:
                file = folder / name
                key = file.relative_to(ROOT).as_posix()
                single.write(file, name)
                collection.write(file, key)
                offline_sources[key] = file.read_text(encoding="utf-8")
    collection.writestr("README.md", "# GAS Design Atlas templates\n\nEach folder contains a separate Apps Script project. Follow its README to connect the example to a Google Sheet.\n")

(ROOT / "offline-sources.js").write_text(
    "window.ATLAS_OFFLINE_SOURCES = " + json.dumps(offline_sources, ensure_ascii=True) + ";\n",
    encoding="utf-8",
)
