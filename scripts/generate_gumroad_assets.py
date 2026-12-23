#!/usr/bin/env python3
"""
StudyFlow Lab — Gumroad Visual Asset Generator
Generates Gumroad-spec PNGs using real rendered PDF preview pages:
  1. gumroad-cover-1280x720.png (16:9 Gumroad Cover)
  2. gumroad-thumbnail-1000x1000.png (Square Gumroad Thumbnail, >=600x600)
  3. gumroad-formats-showcase-1280x720.png (16:9 3-Edition Overview Slide)
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
MOCKUPS = ROOT / "product-development" / "SFL-SSK-001" / "04-MARKETING" / "product-mockups"

NAVY = (23, 37, 84)          # #172554
LAVENDER = (196, 181, 253)   # #C4B5FD
WARM_WHITE = (250, 250, 247) # #FAFAF7
SOFT_BLUE = (191, 219, 254)  # #BFDBFE
SLATE = (71, 85, 105)        # #475569
GREEN = (22, 163, 74)        # #16A34A
WHITE = (255, 255, 255)


def load_font(size: int, bold: bool = False):
    candidates = (
        [
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        ]
        if bold
        else [
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
        ]
    )
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def paste_page_card(canvas: Image.Image, page_path: Path, box: tuple[int, int, int, int]):
    x, y, w, h = box
    draw = ImageDraw.Draw(canvas)
    # Soft drop shadow + crisp border
    draw.rounded_rectangle([x + 6, y + 8, x + w + 6, y + h + 8], radius=12, fill=(215, 224, 238))
    draw.rounded_rectangle([x - 2, y - 2, x + w + 2, y + h + 2], radius=12, fill=SOFT_BLUE)
    img = Image.open(page_path).convert("RGB").resize((w, h), Image.Resampling.LANCZOS)
    canvas.paste(img, (x, y))


def generate_cover():
    w, h = 1280, 720
    img = Image.new("RGB", (w, h), WARM_WHITE)
    draw = ImageDraw.Draw(img)

    # Top accent strip
    draw.rectangle([0, 0, w, 14], fill=NAVY)
    draw.rectangle([0, 14, 340, 20], fill=LAVENDER)

    # Brand pill
    draw.rounded_rectangle([64, 68, 378, 108], radius=20, fill=NAVY)
    draw.text((88, 78), "STUDYFLOW LAB  ·  SFL-SSK-001", fill=WHITE, font=load_font(16, True))

    # Headline
    draw.text((64, 138), "The Ultimate", fill=NAVY, font=load_font(54, True))
    draw.text((64, 202), "Student Success Kit", fill=NAVY, font=load_font(54, True))

    draw.text((64, 282), "Your Complete Academic Productivity System", fill=SLATE, font=load_font(23, False))
    draw.rectangle([64, 326, 210, 333], fill=LAVENDER)

    # Edition badges
    bullets = [
        "Printable PDF Edition (58 pages · A4 & US Letter)",
        "Google Sheets Tracker (8 Tabs · Clean Master + Demo)",
        "Notion Academic Command Centre (6 Databases)",
        "AI Study Prompt Toolkit + Start-Here Guide",
    ]
    by = 368
    f_body = load_font(19, False)
    for b in bullets:
        draw.ellipse([66, by + 6, 78, by + 18], fill=GREEN)
        draw.text((92, by), b, fill=NAVY, font=f_body)
        by += 44

    # Footer tagline
    draw.text((64, 636), "Plan Smarter. Study Better. Achieve More.", fill=SLATE, font=load_font(18, True))

    # Right side: 3 real rendered PDF pages
    paste_page_card(img, MOCKUPS / "pdf-assignment-tracker-preview.png", (980, 130, 240, 340))
    paste_page_card(img, MOCKUPS / "pdf-daily-planner-preview.png", (845, 220, 250, 354))
    paste_page_card(img, MOCKUPS / "pdf-cover-preview.png", (680, 96, 280, 396))

    out = MOCKUPS / "gumroad-cover-1280x720.png"
    img.save(out, "PNG")
    print(f"Generated {out}")


def generate_thumbnail():
    s = 1000
    img = Image.new("RGB", (s, s), NAVY)
    draw = ImageDraw.Draw(img)

    # Inner calm card
    draw.rounded_rectangle([40, 40, s - 40, s - 40], radius=32, fill=WARM_WHITE)
    draw.rounded_rectangle([80, 82, 415, 126], radius=22, fill=NAVY)
    draw.text((104, 93), "STUDYFLOW LAB  ·  COMPLETE KIT", fill=WHITE, font=load_font(17, True))

    draw.text((80, 152), "The Ultimate Student", fill=NAVY, font=load_font(48, True))
    draw.text((80, 210), "Success Kit", fill=NAVY, font=load_font(48, True))
    draw.text((80, 278), "PDF  +  Google Sheets  +  Notion  +  AI Prompts", fill=SLATE, font=load_font(22, True))

    # Two real rendered PDF pages side-by-side
    paste_page_card(img, MOCKUPS / "pdf-cover-preview.png", (110, 345, 360, 509))
    paste_page_card(img, MOCKUPS / "pdf-daily-planner-preview.png", (525, 345, 360, 509))

    # Bottom strip
    draw.text((80, 892), "Plan Smarter. Study Better. Achieve More.", fill=NAVY, font=load_font(22, True))

    out = MOCKUPS / "gumroad-thumbnail-1000x1000.png"
    img.save(out, "PNG")
    print(f"Generated {out}")


def generate_formats_showcase():
    w, h = 1280, 720
    img = Image.new("RGB", (w, h), WARM_WHITE)
    draw = ImageDraw.Draw(img)

    draw.rectangle([0, 0, w, 14], fill=NAVY)
    draw.text((64, 52), "WHAT'S INCLUDED IN SFL-SSK-001 (COMPLETE EDITION)", fill=SLATE, font=load_font(17, True))
    draw.text((64, 82), "Three Connected Formats. One Calm Academic System.", fill=NAVY, font=load_font(38, True))

    cards = [
        (
            "Edition A · Printable PDF",
            "58 Pages · A4 & US Letter",
            [
                "• 12 structured academic sections",
                "• Clickable table of contents",
                "• Low-ink print-friendly layout",
                "• Year, Semester, Month, Week, Day",
                "• Exam prep, Marks & Habit logs",
            ],
        ),
        (
            "Edition B · Google Sheets",
            "8 Worksheets + Instructions",
            [
                "• Automated Dashboard KPIs & chart",
                "• Overdue & Due Today auto-flags",
                "• IFERROR-protected percentages",
                "• Clean Master + Fictional Demo",
                "• Zero macros · Free Google account",
            ],
        ),
        (
            "Edition C · Notion",
            "Academic Command Centre",
            [
                "• 6 relational databases included",
                "• Subjects, Tasks, Study Sessions",
                "• Exams, Grades & Habits views",
                "• Reusable Assignment/Review templates",
                "• Works on a free Notion account",
            ],
        ),
    ]

    card_w = 362
    gap = 33
    start_x = 64
    top_y = 166
    card_h = 440

    for idx, (badge, sub, items) in enumerate(cards):
        cx = start_x + idx * (card_w + gap)
        draw.rounded_rectangle([cx, top_y, cx + card_w, top_y + card_h], radius=20, fill=WHITE, outline=SOFT_BLUE, width=3)
        draw.rounded_rectangle([cx + 24, top_y + 24, cx + card_w - 24, top_y + 66], radius=12, fill=NAVY)
        draw.text((cx + 38, top_y + 35), badge, fill=WHITE, font=load_font(18, True))
        draw.text((cx + 24, top_y + 84), sub, fill=SLATE, font=load_font(17, True))
        draw.rectangle([cx + 24, top_y + 118, cx + 110, top_y + 123], fill=LAVENDER)

        iy = top_y + 144
        for item in items:
            draw.text((cx + 24, iy), item, fill=NAVY, font=load_font(16, False))
            iy += 48

    draw.text(
        (64, 646),
        "Plus: AI Study Prompt Toolkit  ·  Start-Here Quick Guide  ·  Personal-Use Licence",
        fill=NAVY,
        font=load_font(20, True),
    )

    out = MOCKUPS / "gumroad-formats-showcase-1280x720.png"
    img.save(out, "PNG")
    print(f"Generated {out}")


if __name__ == "__main__":
    generate_cover()
    generate_thumbnail()
    generate_formats_showcase()
