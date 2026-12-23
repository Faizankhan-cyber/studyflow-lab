#!/usr/bin/env python3
"""
StudyFlow Lab — Free 7-Day Student Productivity Challenge PDF Generator (Section 10.1)
Generates a printable, low-ink-friendly A4 PDF with:
  1. Overview & Rules
  2. Simple Weekly Timetable
  3. Daily Study Goals & Distraction Tracker (Days 1–7)
  4. Daily Reflection Sheet (Days 1–7)
  5. Weekly Progress Review
"""

from pathlib import Path
import shutil
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parent.parent
OUT_DELIVERY = ROOT / "product-development" / "SFL-SSK-001" / "05-DELIVERY" / "free-sample" / "7-Day-Student-Productivity-Challenge.pdf"
OUT_PUBLIC = ROOT / "apps" / "storefront" / "public" / "downloads" / "7-Day-Student-Productivity-Challenge.pdf"

NAVY = colors.HexColor("#172554")
LAVENDER = colors.HexColor("#C4B5FD")
WARM_WHITE = colors.HexColor("#FAFAF7")
SOFT_BLUE = colors.HexColor("#BFDBFE")
SLATE = colors.HexColor("#475569")
LIGHT_RULE = colors.HexColor("#CBD5E1")
VERY_LIGHT = colors.HexColor("#F8FAFC")


def header_footer(c: canvas.Canvas, w: float, h: float, m: float, page_num: int, subtitle: str):
    c.setFillColor(colors.white)
    c.rect(0, 0, w, h, stroke=0, fill=1)
    c.setStrokeColor(SOFT_BLUE)
    c.setLineWidth(1)
    c.line(m, h - 13 * mm, w - m, h - 13 * mm)
    c.setFillColor(NAVY)
    c.setFont("Helvetica-Bold", 8)
    c.drawString(m, h - 11 * mm, "STUDYFLOW LAB  |  FREE 7-DAY STUDENT PRODUCTIVITY CHALLENGE")
    c.setFillColor(SLATE)
    c.setFont("Helvetica", 8)
    c.drawRightString(w - m, h - 11 * mm, subtitle)

    c.setStrokeColor(LIGHT_RULE)
    c.setLineWidth(0.5)
    c.line(m, 12 * mm, w - m, 12 * mm)
    c.setFillColor(SLATE)
    c.setFont("Helvetica", 7.5)
    c.drawString(m, 8 * mm, "Plan Smarter. Study Better. Achieve More. · studyflow-lab.vercel.app")
    c.drawRightString(w - m, 8 * mm, f"Page {page_num}")


def draw_title(c: canvas.Canvas, w: float, h: float, m: float, kicker: str, title: str, sub: str) -> float:
    y = h - 23 * mm
    c.setFillColor(SLATE)
    c.setFont("Helvetica-Bold", 8)
    c.drawString(m, y, kicker.upper())
    y -= 7 * mm
    c.setFillColor(NAVY)
    c.setFont("Helvetica-Bold", 17)
    c.drawString(m, y, title)
    y -= 5.5 * mm
    c.setFillColor(SLATE)
    c.setFont("Helvetica", 9)
    c.drawString(m, y, sub)
    y -= 4 * mm
    c.setStrokeColor(LAVENDER)
    c.setLineWidth(1.5)
    c.line(m, y, m + 42 * mm, y)
    return y - 6 * mm


def draw_table(c: canvas.Canvas, w: float, m: float, top_y: float, headers: list[str], fracs: list[float], rows: int, row_h: float, prefill: list[list[str]] | None = None) -> float:
    avail_w = w - 2 * m
    col_ws = [avail_w * f for f in fracs]
    hh = 8 * mm
    c.setFillColor(VERY_LIGHT)
    c.setStrokeColor(NAVY)
    c.setLineWidth(0.8)
    c.rect(m, top_y - hh, avail_w, hh, stroke=1, fill=1)
    x = m
    c.setFillColor(NAVY)
    c.setFont("Helvetica-Bold", 8)
    for h_txt, cw in zip(headers, col_ws):
        c.drawString(x + 2 * mm, top_y - hh + 2.5 * mm, h_txt)
        x += cw

    y = top_y - hh
    c.setStrokeColor(LIGHT_RULE)
    c.setLineWidth(0.5)
    for r in range(rows):
        y -= row_h
        c.rect(m, y, avail_w, row_h, stroke=1, fill=0)
        x = m
        for idx, cw in enumerate(col_ws):
            if idx > 0:
                c.line(x, y, x, y + row_h)
            if prefill and r < len(prefill) and idx < len(prefill[r]):
                c.setFillColor(SLATE)
                c.setFont("Helvetica", 8)
                c.drawString(x + 2 * mm, y + 2.5 * mm, prefill[r][idx])
            x += cw
    return y - 5 * mm


def draw_lined_box(c: canvas.Canvas, w: float, m: float, top_y: float, title: str, lines: int, gap: float = 7.5 * mm) -> float:
    avail_w = w - 2 * m
    bh = 9 * mm + lines * gap
    c.setStrokeColor(SOFT_BLUE)
    c.setLineWidth(0.8)
    c.roundRect(m, top_y - bh, avail_w, bh, 2 * mm, stroke=1, fill=0)
    c.setFillColor(NAVY)
    c.setFont("Helvetica-Bold", 9)
    c.drawString(m + 3 * mm, top_y - 6 * mm, title)
    c.setStrokeColor(LIGHT_RULE)
    c.setLineWidth(0.4)
    for i in range(1, lines + 1):
        ly = top_y - 7 * mm - i * gap
        c.line(m + 3 * mm, ly, w - m - 3 * mm, ly)
    return top_y - bh - 5 * mm


def build_pdf():
    OUT_DELIVERY.parent.mkdir(parents=True, exist_ok=True)
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)

    w, h = A4
    m = 16 * mm
    c = canvas.Canvas(str(OUT_DELIVERY), pagesize=A4)
    c.setTitle("StudyFlow Lab — Free 7-Day Student Productivity Challenge")
    c.setAuthor("StudyFlow Lab")

    # Page 1: Cover & Challenge Rules
    header_footer(c, w, h, m, 1, "Welcome & Challenge Rules")
    y = draw_title(
        c, w, h, m,
        "Free 7-Day Reset",
        "The 7-Day Student Productivity Challenge",
        "Build steady study momentum in one week — without complicated apps or burnout.",
    )
    c.setFillColor(SLATE)
    c.setFont("Helvetica", 9.5)
    intro = [
        "How this 7-day challenge works (15 minutes of planning + focused study each day):",
        "  1. Set your Simple 7-Day Timetable (Page 2) around fixed classes and energy peaks.",
        "  2. Each morning, write 3 concrete Daily Study Goals (Pages 3–4).",
        "  3. Log every distraction trigger in the Distraction Tracker so you can remove friction.",
        "  4. Spend 5 minutes each evening on your Daily Reflection Sheet (Pages 5–6).",
        "  5. Complete the Weekly Progress Review on Day 7 (Page 7).",
    ]
    for line in intro:
        c.drawString(m, y, line)
        y -= 5.5 * mm

    y -= 4 * mm
    y = draw_lined_box(c, w, m, y, "My 7-Day Academic Goal (What I Want Finished by Day 7)", 4)
    draw_lined_box(c, w, m, y, "My Study Environment Rules (Phone Placement, Website Blockers, Break Rule)", 5)

    # Page 2: Simple 7-Day Timetable
    c.showPage()
    header_footer(c, w, h, m, 2, "Simple Weekly Timetable")
    y = draw_title(
        c, w, h, m,
        "Step 1",
        "Simple 7-Day Study Timetable",
        "Block fixed classes first, then schedule 1–2 realistic focus blocks per day.",
    )
    draw_table(
        c, w, m, y,
        ["Time", "Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"],
        [0.125] * 8,
        14,
        11.5 * mm,
        prefill=[[f"{hr:02d}:00"] for hr in range(8, 22)],
    )

    # Page 3: Daily Study Goals (Days 1–7)
    c.showPage()
    header_footer(c, w, h, m, 3, "Daily Study Goals")
    y = draw_title(
        c, w, h, m,
        "Step 2",
        "Daily Study Goals (Days 1–7)",
        "Define 1–3 clear, finishable study targets each day instead of vague 'study more' notes.",
    )
    draw_table(
        c, w, m, y,
        ["Day", "Top Academic Goal(s) for Today", "Target Hrs", "Actual Hrs", "Done?"],
        [0.10, 0.56, 0.12, 0.12, 0.10],
        7,
        24 * mm,
        prefill=[[f"Day {d}"] for d in range(1, 8)],
    )

    # Page 4: Distraction Tracker
    c.showPage()
    header_footer(c, w, h, m, 4, "Distraction Tracker")
    y = draw_title(
        c, w, h, m,
        "Step 3",
        "7-Day Distraction Tracker",
        "Notice what pulls you out of focus—and design one small fix for tomorrow.",
    )
    draw_table(
        c, w, m, y,
        ["Day", "Distraction Trigger", "Time Lost", "Why It Happened", "Tomorrow's Fix"],
        [0.10, 0.25, 0.13, 0.26, 0.26],
        14,
        12 * mm,
    )

    # Page 5: Daily Reflection Sheet (Days 1–4)
    c.showPage()
    header_footer(c, w, h, m, 5, "Daily Reflection (Days 1–4)")
    y = draw_title(
        c, w, h, m,
        "Step 4",
        "Daily Reflection Sheet — Days 1 to 4",
        "Spend 5 minutes each night closing the loop on your study day.",
    )
    for d in range(1, 5):
        y = draw_lined_box(c, w, m, y, f"Day {d} — Win of the Day + Focus Rating (1–5) + First Task Tomorrow", 3, gap=6.8 * mm)

    # Page 6: Daily Reflection Sheet (Days 5–7)
    c.showPage()
    header_footer(c, w, h, m, 6, "Daily Reflection (Days 5–7)")
    y = draw_title(
        c, w, h, m,
        "Step 4",
        "Daily Reflection Sheet — Days 5 to 7",
        "Finish strong and notice which study hours gave you the best concentration.",
    )
    for d in range(5, 8):
        y = draw_lined_box(c, w, m, y, f"Day {d} — Win of the Day + Focus Rating (1–5) + First Task Tomorrow", 4, gap=7 * mm)

    # Page 7: Weekly Progress Review & Next Steps
    c.showPage()
    header_footer(c, w, h, m, 7, "Weekly Progress Review")
    y = draw_title(
        c, w, h, m,
        "Step 5",
        "Day 7 — Weekly Progress Review",
        "Review your full week and carry your best habit forward.",
    )
    y = draw_lined_box(c, w, m, y, "1. Total Focused Study Hours & Biggest Academic Wins This Week", 4)
    y = draw_lined_box(c, w, m, y, "2. Most Frequent Distraction & How I Will Prevent It Next Week", 4)
    y = draw_lined_box(c, w, m, y, "3. Top 3 Priorities for Next Week", 4)

    c.setFillColor(NAVY)
    c.setFont("Helvetica-Bold", 9.5)
    c.drawString(m, y - 2 * mm, "Ready for a full-semester system? Explore SFL-SSK-001 (PDF + Google Sheets + Notion):")
    c.setFillColor(SLATE)
    c.setFont("Helvetica", 9)
    c.drawString(m, y - 7.5 * mm, "https://studyflow-lab.vercel.app/products/the-ultimate-student-success-kit")

    c.save()
    shutil.copy2(OUT_DELIVERY, OUT_PUBLIC)
    print(f"Generated {OUT_DELIVERY} and copied to {OUT_PUBLIC}")


if __name__ == "__main__":
    build_pdf()
