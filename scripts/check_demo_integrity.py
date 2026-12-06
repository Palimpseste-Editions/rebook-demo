"""Verify rebook-demo showcase integrity: valid run_summary.json and existing assets."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main() -> int:
    errors: list[str] = []
    app_js = (ROOT / "app.js").read_text(encoding="utf-8")

    # 1. Every demo folder must have a valid run_summary.json
    demos_dir = ROOT / "demos"
    demo_dirs = sorted(p for p in demos_dir.iterdir() if p.is_dir())
    if not demo_dirs:
        errors.append("No demo folders found under demos/")
    for d in demo_dirs:
        summary = d / "run_summary.json"
        if not summary.is_file():
            errors.append(f"Missing {summary.relative_to(ROOT)}")
            continue
        try:
            data = json.loads(summary.read_text(encoding="utf-8"))
            if "stats" not in data or "artifacts" not in data:
                errors.append(f"{summary.relative_to(ROOT)} missing stats/artifacts keys")
        except ValueError as exc:
            errors.append(f"Invalid JSON in {summary.relative_to(ROOT)}: {exc}")

    # 2. Every explicit demos/... asset path referenced in app.js must exist
    for rel in sorted(set(re.findall(r'"(demos/[^"]+\.(?:pdf|epub|html|md|json|webp|png))"', app_js))):
        if not (ROOT / rel).is_file():
            errors.append(f"Missing asset referenced in app.js: {rel}")

    # 3. Every book block's base + spread preview image must exist
    bases = re.findall(r'base:\s*"([^"]+)"', app_js)
    prefixes = re.findall(r'prefix:\s*"([^"]+)"', app_js)
    if len(bases) != len(prefixes):
        errors.append(f"Mismatched base ({len(bases)}) vs prefix ({len(prefixes)}) count in app.js")
    for base, prefix in zip(bases, prefixes):
        for suffix in ("_original.pdf", "_POD_A5.pdf", "_reMarkable2.pdf", "_EAA.epub", "_qa_review.html"):
            p = ROOT / base / f"{prefix}{suffix}"
            if not p.is_file():
                errors.append(f"Missing deliverable: {p.relative_to(ROOT)}")
        for extra in ("corrections_log.md", "run_summary.json"):
            p = ROOT / base / extra
            if not p.is_file():
                errors.append(f"Missing metadata file: {p.relative_to(ROOT)}")

    # 4. index.html must not contain a UTF-8 BOM
    raw_html = (ROOT / "index.html").read_bytes()
    if raw_html.startswith(b"\xef\xbb\xbf"):
        errors.append("index.html contains a UTF-8 BOM")

    if errors:
        print("Integrity check FAILED:")
        for e in errors:
            print(f"  - {e}")
        return 1

    print(f"Integrity check OK: {len(demo_dirs)} demo books verified.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
