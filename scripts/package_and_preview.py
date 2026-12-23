#!/usr/bin/env python3
"""
StudyFlow Lab — SFL-SSK-001 Real Preview Renderer & Delivery ZIP Packager
1. Renders real PNG preview images from Student-Success-Kit-A4.pdf into:
   - product-development/SFL-SSK-001/04-MARKETING/product-mockups/
   - apps/storefront/public/previews/
2. Builds StudyFlow-Student-Success-Kit.zip matching Section 5.2 exact structure
   and verifies no private/internal files are included.
"""

from pathlib import Path
import shutil
import zipfile
import fitz  # PyMuPDF

ROOT = Path(__file__).resolve().parent.parent
PROD = ROOT / "product-development" / "SFL-SSK-001"
PDF_EXPORTS = PROD / "01-PDF" / "exports"
DELIVERY = PROD / "05-DELIVERY" / "complete-edition"
MOCKUPS_DIR = PROD / "04-MARKETING" / "product-mockups"
PUBLIC_PREVIEWS = ROOT / "apps" / "storefront" / "public" / "previews"


def render_previews():
    MOCKUPS_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_PREVIEWS.mkdir(parents=True, exist_ok=True)

    doc = fitz.open(str(PDF_EXPORTS / "Student-Success-Kit-A4.pdf"))
    # 0-indexed pages: Cover (0), TOC (1), Daily Study Planner (27), Assignment Tracker (37)
    pages_to_render = [
        (0, "pdf-cover-preview.png"),
        (1, "pdf-toc-preview.png"),
        (27, "pdf-daily-planner-preview.png"),
        (37, "pdf-assignment-tracker-preview.png"),
    ]
    mat = fitz.Matrix(1.6, 1.6)
    for page_idx, filename in pages_to_render:
        pix = doc[page_idx].get_pixmap(matrix=mat, alpha=False)
        out_marketing = MOCKUPS_DIR / filename
        out_public = PUBLIC_PREVIEWS / filename
        pix.save(str(out_marketing))
        shutil.copy2(out_marketing, out_public)
        print(f"Rendered real preview: {filename} ({pix.width}x{pix.height})")
    doc.close()


def build_delivery_zip():
    zip_path = DELIVERY / "StudyFlow-Student-Success-Kit.zip"
    manifest = [
        (DELIVERY / "START-HERE.pdf", "START-HERE.pdf"),
        (PDF_EXPORTS / "Student-Success-Kit-A4.pdf", "PDF-PLANNER/A4-Version.pdf"),
        (PDF_EXPORTS / "Student-Success-Kit-US-Letter.pdf", "PDF-PLANNER/US-Letter-Version.pdf"),
        (DELIVERY / "GOOGLE-SHEETS" / "Access-Instructions.pdf", "GOOGLE-SHEETS/Access-Instructions.pdf"),
        (DELIVERY / "GOOGLE-SHEETS" / "Sample-Dashboard.pdf", "GOOGLE-SHEETS/Sample-Dashboard.pdf"),
        (DELIVERY / "NOTION" / "Duplication-Link.pdf", "NOTION/Duplication-Link.pdf"),
        (DELIVERY / "NOTION" / "Setup-Guide.pdf", "NOTION/Setup-Guide.pdf"),
        (DELIVERY / "AI-STUDY-TOOLKIT" / "Study-Prompts.pdf", "AI-STUDY-TOOLKIT/Study-Prompts.pdf"),
        (DELIVERY / "LICENSE.pdf", "LICENSE.pdf"),
    ]

    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for src, arcname in manifest:
            assert src.exists(), f"Missing delivery file: {src}"
            zf.write(src, arcname)

    with zipfile.ZipFile(zip_path, "r") as zf:
        names = zf.namelist()
        assert len(names) == 9, f"Expected 9 files in ZIP, got {len(names)}"
        for name in names:
            assert ".env" not in name and "secret" not in name.lower()
        print(f"Built verified ZIP: {zip_path} ({zip_path.stat().st_size:,} bytes)")
        for n in names:
            print(f"  - {n}")


if __name__ == "__main__":
    render_previews()
    build_delivery_zip()
