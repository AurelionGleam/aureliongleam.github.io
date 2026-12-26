"""Build compact, local WOFF2 subsets for the two Chinese display/text fonts.

The portfolio only needs a small set of Chinese glyphs. Shipping the full
Noto Sans SC / Noto Serif SC families costs ~2 MB on first load, so this
script collects every character used by the site and produces one variable
WOFF2 file per family.

Usage:
    pip install fonttools brotli
    python scripts/subset_fonts.py

If the full source fonts are not present under .fonttools/src/, the script
downloads them from the Google Fonts repository on GitHub. Those large source
files are development-only and ignored by Git.

After adding substantial new copy, run this script again so the bundled fonts
include the new characters. Characters outside the subset fall back to the
system font stack (PingFang SC / Microsoft YaHei) instead of breaking layout.
"""

from __future__ import annotations

import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LOCAL_TOOLS = ROOT / ".fonttools"
if LOCAL_TOOLS.exists():
    sys.path.insert(0, str(LOCAL_TOOLS))

from fontTools import subset  # noqa: E402

SOURCE_DIR = LOCAL_TOOLS / "src"
OUTPUT_DIR = ROOT / "public" / "fonts"

SOURCES = [
    {
        "name": "noto-sans-sc",
        "file": "NotoSansSC-VF.ttf",
        "url": "https://raw.githubusercontent.com/google/fonts/main/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf",
        "output": "noto-sans-sc-subset.woff2",
    },
    {
        "name": "noto-serif-sc",
        "file": "NotoSerifSC-VF.ttf",
        "url": "https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifsc/NotoSerifSC%5Bwght%5D.ttf",
        "output": "noto-serif-sc-subset.woff2",
    },
]

# Characters that may be generated at runtime or rendered by CSS content.
EXTRA_CHARS = (
    " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`"
    "abcdefghijklmnopqrstuvwxyz{|}~"
    "，。！？：；、（）「」『』《》〈〉【】〔〕—–…·•・～"
    "✦→←↑↓↗↘✓×✕©®™°%‰€£¥"
)


def collect_characters() -> set[str]:
    chars = set(EXTRA_CHARS)
    files: list[Path] = [ROOT / "index.html", ROOT / "public" / "manifest.webmanifest"]
    for pattern in ("src/**/*.ts", "src/**/*.tsx"):
        files.extend(ROOT.glob(pattern))
    for file in files:
        if not file.exists():
            continue
        chars.update(file.read_text(encoding="utf-8"))
    return {char for char in chars if char.isprintable() and not char.isspace()}


def ensure_source(entry: dict[str, str]) -> Path:
    SOURCE_DIR.mkdir(parents=True, exist_ok=True)
    target = SOURCE_DIR / entry["file"]
    if not target.exists():
        print(f"Downloading {entry['file']} (development-only source)...")
        request = urllib.request.Request(entry["url"], headers={"User-Agent": "Aurelion-portfolio-font-subsetter"})
        with urllib.request.urlopen(request, timeout=120) as response:
            target.write_bytes(response.read())
    return target


def build_subset(entry: dict[str, str], characters: set[str]) -> None:
    source = ensure_source(entry)
    output = OUTPUT_DIR / entry["output"]
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    options.notdef_outline = True
    options.recommended_glyphs = True
    options.drop_tables += ["DSIG"]

    font = subset.load_font(str(source), options)
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(text="".join(sorted(characters)))
    subsetter.subset(font)
    subset.save_font(font, str(output), options)
    print(f"{entry['output']}: {output.stat().st_size / 1024:.1f} KB, {len(characters)} requested characters")


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    characters = collect_characters()
    print(f"Collected {len(characters)} unique characters from the site sources.")
    for entry in SOURCES:
        build_subset(entry, characters)


if __name__ == "__main__":
    main()
