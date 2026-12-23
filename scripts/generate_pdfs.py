#!/usr/bin/env python3
"""
StudyFlow Lab — SFL-SSK-001 PDF Generator
Generates:
  1. Student-Success-Kit-A4.pdf (~58 pages, searchable, clickable TOC, low-ink friendly)
  2. Student-Success-Kit-US-Letter.pdf (~58 pages, searchable, clickable TOC, low-ink friendly)
  3. Supporting customer delivery PDFs:
     - START-HERE.pdf
     - GOOGLE-SHEETS/Access-Instructions.pdf
     - GOOGLE-SHEETS/Sample-Dashboard.pdf
     - NOTION/Duplication-Link.pdf
     - NOTION/Setup-Guide.pdf
     - AI-STUDY-TOOLKIT/Study-Prompts.pdf
     - LICENSE.pdf
"""

from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4, LETTER
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parent.parent
PROD = ROOT / "product-development" / "SFL-SSK-001"

# Brand Tokens (Section 2.2)
NAVY = colors.HexColor("#172554")
LAVENDER = colors.HexColor("#C4B5FD")
WARM_WHITE = colors.HexColor("#FAFAF7")
SOFT_BLUE = colors.HexColor("#BFDBFE")
SLATE = colors.HexColor("#475569")
SUCCESS_GREEN = colors.HexColor("#16A34A")
LIGHT_RULE = colors.HexColor("#CBD5E1")
VERY_LIGHT = colors.HexColor("#F8FAFC")

SECTIONS = [
    ("01", "Welcome to StudyFlow", 3),
    ("02", "Academic Year Overview", 8),
    ("03", "Semester Planner", 12),
    ("04", "Monthly Planner", 18),
    ("05", "Weekly Study Planner", 23),
    ("06", "Daily Study Planner", 28),
    ("07", "Subject Management", 33),
    ("08", "Assignment Tracker", 38),
    ("09", "Exam Preparation", 42),
    ("10", "Performance Tracker", 47),
    ("11", "Personal Productivity", 51),
    ("12", "Reflection and Reset", 55),
]


class PlannerBuilder:
    def __init__(self, output_path: Path, pagesize, size_label: str):
        self.output_path = output_path
        self.pagesize = pagesize
        self.w, self.h = pagesize
        self.m = 16 * mm
        self.size_label = size_label
        self.page_num = 0
        self.c = canvas.Canvas(str(output_path), pagesize=pagesize)
        self.c.setTitle(f"StudyFlow Lab — The Ultimate Student Success Kit ({size_label})")
        self.c.setAuthor("StudyFlow Lab")
        self.c.setSubject("SFL-SSK-001 — Your Complete Academic Productivity System")

    def new_page(self, section_label: str = "", bookmark_key: str | None = None):
        if self.page_num > 0:
            self.c.showPage()
        self.page_num += 1
        # Low-ink white background with subtle top accent rule
        self.c.setFillColor(colors.white)
        self.c.rect(0, 0, self.w, self.h, stroke=0, fill=1)

        if bookmark_key:
            self.c.bookmarkPage(bookmark_key)
            self.c.addOutlineEntry(section_label, bookmark_key, level=0)

        if self.page_num > 1:
            # Header bar (low-ink hairline + clean label)
            self.c.setStrokeColor(SOFT_BLUE)
            self.c.setLineWidth(1)
            self.c.line(self.m, self.h - 13 * mm, self.w - self.m, self.h - 13 * mm)
            self.c.setFillColor(NAVY)
            self.c.setFont("Helvetica-Bold", 8)
            self.c.drawString(self.m, self.h - 11 * mm, "STUDYFLOW LAB  |  THE ULTIMATE STUDENT SUCCESS KIT")
            if section_label:
                self.c.setFillColor(SLATE)
                self.c.setFont("Helvetica", 8)
                self.c.drawRightString(self.w - self.m, self.h - 11 * mm, section_label)

            # Footer
            self.c.setStrokeColor(LIGHT_RULE)
            self.c.setLineWidth(0.5)
            self.c.line(self.m, 12 * mm, self.w - self.m, 12 * mm)
            self.c.setFillColor(SLATE)
            self.c.setFont("Helvetica", 7.5)
            self.c.drawString(self.m, 8 * mm, f"SFL-SSK-001 ({self.size_label}) · Personal-Use Licence Only · Plan Smarter. Study Better. Achieve More.")
            self.c.drawRightString(self.w - self.m, 8 * mm, f"Page {self.page_num}")

    def page_title(self, kicker: str, title: str, subtitle: str = "") -> float:
        y = self.h - 23 * mm
        self.c.setFillColor(SLATE)
        self.c.setFont("Helvetica-Bold", 8)
        self.c.drawString(self.m, y, kicker.upper())
        y -= 7 * mm
        self.c.setFillColor(NAVY)
        self.c.setFont("Helvetica-Bold", 17)
        self.c.drawString(self.m, y, title)
        if subtitle:
            y -= 5.5 * mm
            self.c.setFillColor(SLATE)
            self.c.setFont("Helvetica", 9)
            self.c.drawString(self.m, y, subtitle)
        y -= 4 * mm
        self.c.setStrokeColor(LAVENDER)
        self.c.setLineWidth(1.5)
        self.c.line(self.m, y, self.m + 42 * mm, y)
        return y - 6 * mm

    def draw_table(self, top_y: float, headers: list[str], col_fracs: list[float], rows: int, row_h: float = 8.5 * mm, prefill: list[list[str]] | None = None) -> float:
        avail_w = self.w - 2 * self.m
        col_ws = [avail_w * f for f in col_fracs]
        header_h = 8 * mm

        # Header row (soft tint for low-ink readability)
        self.c.setFillColor(VERY_LIGHT)
        self.c.setStrokeColor(NAVY)
        self.c.setLineWidth(0.8)
        self.c.rect(self.m, top_y - header_h, avail_w, header_h, stroke=1, fill=1)

        x = self.m
        self.c.setFillColor(NAVY)
        self.c.setFont("Helvetica-Bold", 8)
        for h_text, cw in zip(headers, col_ws):
            self.c.drawString(x + 2 * mm, top_y - header_h + 2.5 * mm, h_text)
            x += cw

        y = top_y - header_h
        self.c.setStrokeColor(LIGHT_RULE)
        self.c.setLineWidth(0.5)
        for r in range(rows):
            y -= row_h
            self.c.rect(self.m, y, avail_w, row_h, stroke=1, fill=0)
            x = self.m
            for idx, cw in enumerate(col_ws):
                if idx > 0:
                    self.c.line(x, y, x, y + row_h)
                if prefill and r < len(prefill) and idx < len(prefill[r]):
                    self.c.setFillColor(SLATE)
                    self.c.setFont("Helvetica", 8)
                    self.c.drawString(x + 2 * mm, y + 2.5 * mm, prefill[r][idx])
                x += cw
        return y - 5 * mm

    def draw_lined_box(self, top_y: float, title: str, lines: int, line_gap: float = 7.5 * mm) -> float:
        avail_w = self.w - 2 * self.m
        box_h = 9 * mm + lines * line_gap
        self.c.setStrokeColor(SOFT_BLUE)
        self.c.setLineWidth(0.8)
        self.c.roundRect(self.m, top_y - box_h, avail_w, box_h, 2 * mm, stroke=1, fill=0)
        self.c.setFillColor(NAVY)
        self.c.setFont("Helvetica-Bold", 9)
        self.c.drawString(self.m + 3 * mm, top_y - 6 * mm, title)
        self.c.setStrokeColor(LIGHT_RULE)
        self.c.setLineWidth(0.4)
        for i in range(1, lines + 1):
            ly = top_y - 7 * mm - i * line_gap
            self.c.line(self.m + 3 * mm, ly, self.w - self.m - 3 * mm, ly)
        return top_y - box_h - 5 * mm

    def draw_checklist(self, top_y: float, title: str, items: list[str], gap: float = 7.2 * mm) -> float:
        self.c.setFillColor(NAVY)
        self.c.setFont("Helvetica-Bold", 10)
        self.c.drawString(self.m, top_y, title)
        y = top_y - 6 * mm
        for item in items:
            self.c.setStrokeColor(NAVY)
            self.c.setLineWidth(0.7)
            self.c.rect(self.m, y - 0.5 * mm, 3.5 * mm, 3.5 * mm, stroke=1, fill=0)
            self.c.setFillColor(SLATE)
            self.c.setFont("Helvetica", 9)
            self.c.drawString(self.m + 6 * mm, y, item)
            y -= gap
        return y - 3 * mm

    def draw_paragraph_block(self, top_y: float, lines: list[str], font_size: float = 9.5, leading: float = 5.2 * mm) -> float:
        self.c.setFillColor(SLATE)
        self.c.setFont("Helvetica", font_size)
        y = top_y
        for line in lines:
            self.c.drawString(self.m, y, line)
            y -= leading
        return y - 3 * mm

    def build(self):
        # PAGE 1: Cover
        self.new_page("Cover")
        self.c.setFillColor(WARM_WHITE)
        self.c.rect(self.m, self.m, self.w - 2 * self.m, self.h - 2 * self.m, stroke=0, fill=1)
        self.c.setStrokeColor(NAVY)
        self.c.setLineWidth(2)
        self.c.rect(self.m, self.m, self.w - 2 * self.m, self.h - 2 * self.m, stroke=1, fill=0)

        # Top badge
        self.c.setFillColor(NAVY)
        self.c.roundRect(self.m + 12 * mm, self.h - 46 * mm, 52 * mm, 9 * mm, 2 * mm, stroke=0, fill=1)
        self.c.setFillColor(colors.white)
        self.c.setFont("Helvetica-Bold", 8.5)
        self.c.drawString(self.m + 16 * mm, self.h - 43 * mm, "STUDYFLOW LAB  ·  SFL-SSK-001")

        # Main title
        self.c.setFillColor(NAVY)
        self.c.setFont("Helvetica-Bold", 30)
        self.c.drawString(self.m + 12 * mm, self.h - 76 * mm, "The Ultimate")
        self.c.drawString(self.m + 12 * mm, self.h - 90 * mm, "Student Success Kit")

        self.c.setFillColor(SLATE)
        self.c.setFont("Helvetica", 13)
        self.c.drawString(self.m + 12 * mm, self.h - 104 * mm, "Your Complete Academic Productivity System")

        self.c.setStrokeColor(LAVENDER)
        self.c.setLineWidth(3)
        self.c.line(self.m + 12 * mm, self.h - 112 * mm, self.m + 72 * mm, self.h - 112 * mm)

        self.c.setFillColor(NAVY)
        self.c.setFont("Helvetica-Bold", 11)
        self.c.drawString(self.m + 12 * mm, self.h - 128 * mm, "Plan Smarter. Study Better. Achieve More.")

        self.c.setFillColor(SLATE)
        self.c.setFont("Helvetica", 10)
        cover_points = [
            f"Printable PDF Edition — {self.size_label} (Low-Ink Friendly)",
            "12 Structured Academic Sections · Searchable & Clickable Navigation",
            "Consistent Terminology with Google Sheets & Notion Editions",
            "Designed for College & University Students",
        ]
        cy = self.h - 144 * mm
        for pt in cover_points:
            self.c.drawString(self.m + 12 * mm, cy, f"•  {pt}")
            cy -= 7 * mm

        # Student ownership box at bottom
        self.c.setStrokeColor(SOFT_BLUE)
        self.c.setLineWidth(1)
        self.c.setFillColor(colors.white)
        self.c.roundRect(self.m + 12 * mm, self.m + 16 * mm, self.w - 2 * self.m - 24 * mm, 36 * mm, 2 * mm, stroke=1, fill=1)
        self.c.setFillColor(NAVY)
        self.c.setFont("Helvetica-Bold", 9)
        self.c.drawString(self.m + 17 * mm, self.m + 44 * mm, "THIS PLANNER BELONGS TO")
        self.c.setFillColor(SLATE)
        self.c.setFont("Helvetica", 9)
        self.c.drawString(self.m + 17 * mm, self.m + 34 * mm, "Name: _______________________________________   Academic Year: _______________")
        self.c.drawString(self.m + 17 * mm, self.m + 23 * mm, "Programme / Major: ___________________________   Semester: ___________________")

        # PAGE 2: Clickable Table of Contents
        self.new_page("Table of Contents", bookmark_key="toc")
        y = self.page_title("Navigation", "Table of Contents", "Click any section below to jump directly to its starting page.")
        for num, sec_title, target_pg in SECTIONS:
            row_h = 11 * mm
            self.c.setStrokeColor(SOFT_BLUE)
            self.c.setFillColor(VERY_LIGHT)
            self.c.roundRect(self.m, y - row_h + 2 * mm, self.w - 2 * self.m, row_h - 1.5 * mm, 1.5 * mm, stroke=1, fill=1)
            self.c.setFillColor(NAVY)
            self.c.setFont("Helvetica-Bold", 10)
            self.c.drawString(self.m + 4 * mm, y - 5.5 * mm, f"Section {num}  —  {sec_title}")
            self.c.setFillColor(SLATE)
            self.c.setFont("Helvetica-Bold", 9)
            self.c.drawRightString(self.w - self.m - 4 * mm, y - 5.5 * mm, f"Page {target_pg}")
            # Clickable internal link to section bookmark
            self.c.linkRect(
                "",
                f"sec_{num}",
                (self.m, y - row_h + 2 * mm, self.w - self.m, y + 0.5 * mm),
                relative=0,
                thickness=0,
            )
            y -= row_h + 1 * mm

        # SECTION 01 (Pages 3-7): Welcome to StudyFlow
        self.new_page("Section 01 — Welcome to StudyFlow", bookmark_key="sec_01")
        y = self.page_title("Section 01", "Welcome to StudyFlow Lab", "One organised system for managing academic responsibilities throughout the semester.")
        y = self.draw_paragraph_block(y, [
            "Welcome to The Ultimate Student Success Kit (SFL-SSK-001).",
            "This system was built to replace scattered notes, missed deadlines, and last-minute exam",
            "stress with a calm, repeatable workflow you can actually maintain all semester.",
            "",
            "All three editions — Printable PDF, Google Sheets, and Notion — share identical",
            "terminology so you can switch or combine formats without re-learning your system:",
            "  • Status values: Not Started, In Progress, Completed, On Hold",
            "  • Priority values: High, Medium, Low",
            "",
            "Reminder: No planner guarantees grades or examination outcomes. Consistent planning,",
            "focused study sessions, and regular reflection build the habits that support your learning.",
        ])
        self.draw_lined_box(y - 2 * mm, "My Personal Commitment for This Semester", 7)

        # Page 4: How to Use the Three Editions
        self.new_page("Section 01 — Welcome to StudyFlow")
        y = self.page_title("Section 01", "How to Use the Three Editions", "Pick one primary edition or combine them across your week.")
        y = self.draw_table(
            y,
            ["Edition", "Best For", "Recommended Rhythm"],
            [0.24, 0.38, 0.38],
            3,
            row_h=20 * mm,
            prefill=[
                ["Printable PDF", "Writing by hand, screen-free focus", "Daily & weekly planning + reflections"],
                ["Google Sheets", "Calculations, percentages, charts", "Weekly marks, habits & assignment audit"],
                ["Notion Workspace", "Central digital command centre", "Syllabi, linked tasks, study logs"],
            ],
        )
        self.draw_lined_box(y - 4 * mm, "My Chosen Workflow Setup", 6)

        # Page 5: Choosing a Planning Style
        self.new_page("Section 01 — Welcome to StudyFlow")
        y = self.page_title("Section 01", "Choosing Your Planning Style", "Keep your system simple enough to use even during exam week.")
        y = self.draw_checklist(y, "Identify what works best for you (tick all that apply):", [
            "Paper-first: Print Weekly & Daily pages; review Google Sheets every Sunday.",
            "Digital-first: Live in Notion daily; print Exam Countdown & Revision sheets.",
            "Tracker-first: Manage deadlines and marks in Google Sheets; keep daily tasks on paper.",
            "Minimalist: Start with only Semester Planner, Assignment Tracker, and Weekly Review.",
        ], gap=9 * mm)
        self.draw_lined_box(y - 4 * mm, "Tools & Habits I Will Drop to Reduce Clutter", 7)

        # Page 6: Academic Starting-Point Reflection
        self.new_page("Section 01 — Welcome to StudyFlow")
        y = self.page_title("Section 01", "Academic Starting-Point Reflection", "Take 10 minutes to assess where you are starting from today.")
        y = self.draw_lined_box(y, "1. What worked well in my previous semester?", 4)
        y = self.draw_lined_box(y, "2. Where did I lose the most time or fall behind?", 4)
        y = self.draw_lined_box(y, "3. Which subjects or skills need extra attention this term?", 4)
        self.draw_lined_box(y, "4. One realistic study habit I want to build first:", 3)

        # Page 7: Quick-Start Checklist
        self.new_page("Section 01 — Welcome to StudyFlow")
        y = self.page_title("Section 01", "15-Minute Quick-Start Checklist", "Complete these steps on Day 1 to launch your semester.")
        y = self.draw_checklist(y, "Setup Steps:", [
            "Write your Academic Year Vision and 3 core semester goals (Section 02–03).",
            "List all registered subjects, credits, and instructors in Semester Setup.",
            "Copy every known assignment deadline into the Assignment Tracker.",
            "Enter all midterm and final exam dates into Exam Preparation.",
            "Block fixed classes and 2–3 realistic daily study windows in your Weekly Timetable.",
            "Pick 3–5 daily study habits to track (do not overload with 15 habits).",
            "Schedule a recurring 20-minute Sunday Weekly Review.",
        ], gap=9 * mm)
        self.draw_lined_box(y - 4 * mm, "Quick-Start Notes & Questions", 5)

        # SECTION 02 (Pages 8-11): Academic Year Overview
        self.new_page("Section 02 — Academic Year Overview", bookmark_key="sec_02")
        y = self.page_title("Section 02", "Academic Year Vision & Priorities", "Define what a successful academic year looks like for you.")
        y = self.draw_lined_box(y, "Academic Year Vision Statement", 5)
        y = self.draw_lined_box(y, "Top 3 Academic Priorities for This Year", 5)
        self.draw_lined_box(y, "Skills, Projects & Internships to Explore", 5)

        self.new_page("Section 02 — Academic Year Overview")
        y = self.page_title("Section 02", "Annual Academic Goals", "Break each annual goal into measurable actions and target dates.")
        self.draw_table(y, ["Goal", "Why It Matters", "Key Actions", "Target Date", "Status"], [0.22, 0.22, 0.28, 0.14, 0.14], 12, row_h=14 * mm)

        self.new_page("Section 02 — Academic Year Overview")
        y = self.page_title("Section 02", "Important Academic Dates & Semester Milestones", "Record registration windows, holidays, project reviews, and exam periods.")
        self.draw_table(y, ["Month / Date", "Milestone or Event", "Category", "Preparation Needed"], [0.18, 0.34, 0.16, 0.32], 16, row_h=10.5 * mm)

        self.new_page("Section 02 — Academic Year Overview")
        y = self.page_title("Section 02", "Personal Development Goals", "Balance coursework with reading, health, communication, and career readiness.")
        y = self.draw_table(y, ["Area", "Personal Goal", "Weekly Action", "Review Check"], [0.18, 0.32, 0.32, 0.18], 8, row_h=14 * mm)
        self.draw_lined_box(y - 2 * mm, "Support Network (Mentors, Study Partners, Faculty Office Hours)", 5)

        # SECTION 03 (Pages 12-17): Semester Planner
        self.new_page("Section 03 — Semester Planner", bookmark_key="sec_03")
        y = self.page_title("Section 03", "Semester Overview & Outcome Goals", "Anchor the entire semester on one clear dashboard page.")
        y = self.draw_lined_box(y, "Semester Details (Term, Start Date, End Date, Total Credits)", 3)
        y = self.draw_lined_box(y, "Top 3 Semester Outcome Goals", 5)
        self.draw_lined_box(y, "Key Risks & How I Will Prevent Falling Behind", 5)

        self.new_page("Section 03 — Semester Planner")
        y = self.page_title("Section 03", "Subject Registration", "Central directory of all subjects, codes, credits, and instructors.")
        self.draw_table(y, ["Code", "Subject Name", "Credits", "Instructor / Office Hours", "Target Grade"], [0.13, 0.30, 0.10, 0.32, 0.15], 10, row_h=15 * mm)

        for idx in (1, 2):
            self.new_page("Section 03 — Semester Planner")
            y = self.page_title("Section 03", f"Subject-Wise Syllabus Checklist ({idx}/2)", "Track units, chapters, lectures, and revision status per subject.")
            self.draw_table(y, ["Subject", "Unit / Topic", "Lectures", "Notes", "Revised", "Status"], [0.18, 0.36, 0.10, 0.10, 0.10, 0.16], 18, row_h=9.5 * mm)

        self.new_page("Section 03 — Semester Planner")
        y = self.page_title("Section 03", "Semester Assignment & Project Overview", "Master timeline of major graded submissions across all subjects.")
        self.draw_table(y, ["Subject", "Assignment / Project", "Weight %", "Due Date", "Priority", "Status"], [0.16, 0.34, 0.10, 0.14, 0.12, 0.14], 16, row_h=10.5 * mm)

        self.new_page("Section 03 — Semester Planner")
        y = self.page_title("Section 03", "Semester Examination Schedule", "Log every quiz, internal assessment, midterm, practical, and final exam.")
        self.draw_table(y, ["Date & Time", "Subject", "Exam Type", "Syllabus Scope", "Room / Mode"], [0.18, 0.22, 0.16, 0.28, 0.16], 15, row_h=11 * mm)

        # SECTION 04 (Pages 18-22): Monthly Planner
        self.new_page("Section 04 — Monthly Planner", bookmark_key="sec_04")
        y = self.page_title("Section 04", "Monthly Calendar Overview", "Month: _______________________   Year: ________")
        self.draw_table(y, ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], [1/7]*7, 5, row_h=32 * mm)

        self.new_page("Section 04 — Monthly Planner")
        y = self.page_title("Section 04", "Monthly Academic Priorities & Deadlines", "Focus on the three outcomes that move your semester forward most.")
        y = self.draw_lined_box(y, "Three Most Important Academic Priorities This Month", 4)
        self.draw_table(y, ["Due Date", "Subject", "Assignment / Exam", "Priority", "Status"], [0.16, 0.20, 0.36, 0.13, 0.15], 12, row_h=10 * mm)

        self.new_page("Section 04 — Monthly Planner")
        y = self.page_title("Section 04", "Monthly Exam Preparation Plan", "Map revision blocks before exam pressure peaks.")
        self.draw_table(y, ["Week", "Subjects to Revise", "Chapters / Practice Sets", "Completion %"], [0.14, 0.28, 0.42, 0.16], 8, row_h=18 * mm)

        self.new_page("Section 04 — Monthly Planner")
        y = self.page_title("Section 04", "Monthly Calendar (Blank Reusable Copy)", "Month: _______________________   Year: ________")
        self.draw_table(y, ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], [1/7]*7, 5, row_h=32 * mm)

        self.new_page("Section 04 — Monthly Planner")
        y = self.page_title("Section 04", "Monthly Reflection", "Review progress at month-end and adjust your plan.")
        y = self.draw_lined_box(y, "Biggest Academic Wins This Month", 4)
        y = self.draw_lined_box(y, "Tasks or Topics That Slipped (and Why)", 4)
        y = self.draw_lined_box(y, "Key Adjustments for Next Month", 4)
        self.draw_lined_box(y, "Energy, Sleep & Consistency Check", 3)

        # SECTION 05 (Pages 23-27): Weekly Study Planner
        self.new_page("Section 05 — Weekly Study Planner", bookmark_key="sec_05")
        y = self.page_title("Section 05", "Weekly Timetable", "Week Starting: ___________________   Focus Theme: ___________________")
        self.draw_table(
            y,
            ["Time", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            [0.125]*8,
            14,
            row_h=11.5 * mm,
            prefill=[[f"{h:02d}:00"] for h in range(8, 22)],
        )

        self.new_page("Section 05 — Weekly Study Planner")
        y = self.page_title("Section 05", "Weekly Subject Allocation & Study Sessions", "Plan realistic study hours per subject and track actual completion.")
        self.draw_table(y, ["Subject", "Planned Hrs", "Completed Hrs", "Key Topics Planned", "Status"], [0.22, 0.13, 0.14, 0.37, 0.14], 12, row_h=13 * mm)

        self.new_page("Section 05 — Weekly Study Planner")
        y = self.page_title("Section 05", "Weekly Assignment Schedule", "Break assignments into small daily milestones so nothing is rushed.")
        self.draw_table(y, ["Assignment", "Subject", "Next Step", "Target Day", "Priority", "Status"], [0.24, 0.16, 0.26, 0.12, 0.10, 0.12], 14, row_h=11.5 * mm)

        self.new_page("Section 05 — Weekly Study Planner")
        y = self.page_title("Section 05", "Weekly Study Session Log", "Record focused sessions to measure true study consistency.")
        self.draw_table(y, ["Date", "Subject", "Topic Studied", "Duration", "Focus (1–5)"], [0.14, 0.20, 0.38, 0.14, 0.14], 16, row_h=10.5 * mm)

        self.new_page("Section 05 — Weekly Study Planner")
        y = self.page_title("Section 05", "Weekly Progress Review", "Run this 15-minute reset every Sunday evening.")
        y = self.draw_lined_box(y, "What I Completed & Felt Proud Of", 4)
        y = self.draw_lined_box(y, "What Blocked My Focus This Week", 4)
        y = self.draw_lined_box(y, "Top 3 Priorities for Next Week", 4)
        self.draw_lined_box(y, "One Small Process Improvement", 3)

        # SECTION 06 (Pages 28-32): Daily Study Planner
        for day_idx in range(1, 6):
            self.new_page("Section 06 — Daily Study Planner", bookmark_key="sec_06" if day_idx == 1 else None)
            y = self.page_title("Section 06", f"Daily Study Planner — Sheet {day_idx}", "Date: _______________   Day: _______________   Energy Level: 1  2  3  4  5")
            y = self.draw_lined_box(y, "Today's Top 3 Academic Priorities", 3, line_gap=7 * mm)
            y = self.draw_table(
                y,
                ["Time Block", "Planned Study / Class Activity", "Done"],
                [0.20, 0.68, 0.12],
                10,
                row_h=8.5 * mm,
                prefill=[[f"{h:02d}:00"] for h in [7, 8, 10, 12, 14, 16, 18, 19, 20, 21]],
            )
            y = self.draw_lined_box(y, "Distractions Encountered & How I Handled Them", 2, line_gap=6.5 * mm)
            self.draw_lined_box(y, "End-of-Day Reflection (1 Win + 1 Task for Tomorrow)", 2, line_gap=6.5 * mm)

        # SECTION 07 (Pages 33-37): Subject Management
        self.new_page("Section 07 — Subject Management", bookmark_key="sec_07")
        y = self.page_title("Section 07", "Subject Overview Sheet", "Duplicate this spread for each subject you are taking this semester.")
        y = self.draw_lined_box(y, "Subject Name, Code, Instructor, Credits & Target Grade", 3)
        y = self.draw_lined_box(y, "Textbooks, Reference Links & Assessment Weightage", 4)
        self.draw_table(y, ["Chapter / Topic", "Read", "Notes", "Practice", "Status"], [0.46, 0.12, 0.12, 0.14, 0.16], 10, row_h=9.5 * mm)

        self.new_page("Section 07 — Subject Management")
        y = self.page_title("Section 07", "Topics & Chapters Learning Progress", "Track conceptual clarity across every syllabus chapter.")
        self.draw_table(y, ["Subject", "Chapter / Topic", "Confidence (L/M/H)", "Last Reviewed", "Next Review"], [0.18, 0.36, 0.16, 0.15, 0.15], 16, row_h=10.5 * mm)

        self.new_page("Section 07 — Subject Management")
        y = self.page_title("Section 07", "Difficult Topics Tracker", "Isolate challenging concepts early instead of discovering them before exams.")
        self.draw_table(y, ["Subject", "Difficult Topic", "Why It Is Hard", "Action / Resource", "Resolved"], [0.16, 0.24, 0.24, 0.24, 0.12], 14, row_h=11.5 * mm)

        self.new_page("Section 07 — Subject Management")
        y = self.page_title("Section 07", "Doubt-Clearing Checklist", "Bring this sheet to faculty office hours, tutorials, or study groups.")
        self.draw_table(y, ["Subject", "Specific Question / Doubt", "Who / Where to Ask", "Cleared"], [0.16, 0.46, 0.26, 0.12], 15, row_h=11 * mm)

        self.new_page("Section 07 — Subject Management")
        y = self.page_title("Section 07", "Subject Notes & Key Formulas Summary", "Condense high-value definitions, theorems, or frameworks onto one page.")
        self.draw_lined_box(y, "Core Concepts & Quick Reference Notes", 20, line_gap=8.5 * mm)

        # SECTION 08 (Pages 38-41): Assignment Tracker
        for pg in range(1, 3):
            self.new_page("Section 08 — Assignment Tracker", bookmark_key="sec_08" if pg == 1 else None)
            y = self.page_title("Section 08", f"Master Assignment Tracker ({pg}/2)", "Status values: Not Started · In Progress · Completed · On Hold | Priority: High · Medium · Low")
            self.draw_table(y, ["Assignment Title", "Subject", "Due Date", "Priority", "Status", "Submitted"], [0.28, 0.16, 0.14, 0.12, 0.16, 0.14], 16, row_h=10.5 * mm)

        self.new_page("Section 08 — Assignment Tracker")
        y = self.page_title("Section 08", "Major Project Breakdown Worksheet", "Split large projects or lab reports into concrete milestones.")
        y = self.draw_lined_box(y, "Project Title, Subject, Group Members & Final Deadline", 3)
        self.draw_table(y, ["Milestone / Deliverable", "Owner", "Target Date", "Status", "Notes / Next Action"], [0.30, 0.14, 0.14, 0.14, 0.28], 12, row_h=11 * mm)

        self.new_page("Section 08 — Assignment Tracker")
        y = self.page_title("Section 08", "Submission Confirmation & Feedback Log", "Keep proof of submission and record grading feedback for improvement.")
        self.draw_table(y, ["Assignment", "Submitted On", "Portal / Receipt", "Score", "Key Feedback"], [0.24, 0.14, 0.18, 0.12, 0.32], 14, row_h=11.5 * mm)

        # SECTION 09 (Pages 42-46): Exam Preparation
        self.new_page("Section 09 — Exam Preparation", bookmark_key="sec_09")
        y = self.page_title("Section 09", "Examination Countdown", "Map every exam date and count backwards to start revision on time.")
        self.draw_table(y, ["Exam / Subject", "Exam Date", "Days Left", "Syllabus %", "Target Revision Date"], [0.28, 0.16, 0.14, 0.16, 0.26], 14, row_h=11.5 * mm)

        self.new_page("Section 09 — Exam Preparation")
        y = self.page_title("Section 09", "Subject-Wise Revision Tracker", "Use three structured passes: First Review, Active Recall, and Timed Practice.")
        self.draw_table(y, ["Subject", "Chapter / Unit", "Pass 1", "Pass 2", "Pass 3", "Confidence"], [0.18, 0.36, 0.10, 0.10, 0.10, 0.16], 16, row_h=10.5 * mm)

        self.new_page("Section 09 — Exam Preparation")
        y = self.page_title("Section 09", "Chapter Completion Checklist", "Verify lecture notes, textbook problems, and past paper coverage.")
        self.draw_table(y, ["Chapter", "Notes Done", "Summary Sheet", "Past Questions", "Status"], [0.36, 0.16, 0.16, 0.16, 0.16], 16, row_h=10.5 * mm)

        self.new_page("Section 09 — Exam Preparation")
        y = self.page_title("Section 09", "Practice-Test & Mock-Test Analysis", "Turn every mock test into targeted error correction.")
        self.draw_table(y, ["Date", "Subject / Paper", "Score", "Time Used", "Top Mistake Pattern", "Fix Action"], [0.12, 0.22, 0.10, 0.12, 0.22, 0.22], 14, row_h=11.5 * mm)

        self.new_page("Section 09 — Exam Preparation")
        y = self.page_title("Section 09", "Final 72-Hour Revision Checklist", "Stay calm and organised during the final days before an exam.")
        y = self.draw_checklist(y, "Exam Readiness Checklist:", [
            "Review high-priority formulas, definitions, and summary sheets.",
            "Re-solve previously missed mock-test questions (skip brand-new cramming).",
            "Confirm exam hall, reporting time, ID card, and permitted calculator/stationery.",
            "Pack bag the night before and protect 7–8 hours of sleep.",
            "Plan a 10-minute post-exam decompression break before the next subject.",
        ], gap=9 * mm)
        self.draw_lined_box(y - 4 * mm, "Final Revision Focus Notes", 8)

        # SECTION 10 (Pages 47-50): Performance Tracker
        self.new_page("Section 10 — Performance Tracker", bookmark_key="sec_10")
        y = self.page_title("Section 10", "Marks Record", "Log quizzes, assignments, labs, midterms, and finals accurately.")
        self.draw_table(y, ["Date", "Subject", "Assessment", "Obtained", "Max", "Percentage %"], [0.13, 0.20, 0.28, 0.12, 0.11, 0.16], 16, row_h=10.5 * mm)

        self.new_page("Section 10 — Performance Tracker")
        y = self.page_title("Section 10", "Subject-Wise Performance & Grade Tracking", "Compare current performance against your target grades.")
        self.draw_table(y, ["Subject", "Internal %", "Exam %", "Overall %", "Target Grade", "Actual Grade"], [0.26, 0.14, 0.14, 0.15, 0.15, 0.16], 12, row_h=13 * mm)

        self.new_page("Section 10 — Performance Tracker")
        y = self.page_title("Section 10", "Strengths & Weaknesses Analysis", "Identify patterns across assessments instead of focusing on a single mark.")
        y = self.draw_lined_box(y, "Academic Strengths (Subjects, Question Types, Study Methods That Work)", 7)
        self.draw_lined_box(y - 2 * mm, "Weaknesses & Recurring Error Patterns (Time Management, Concept Gaps, Careless Errors)", 7)

        self.new_page("Section 10 — Performance Tracker")
        y = self.page_title("Section 10", "Academic Improvement Plan", "Convert performance insights into concrete next actions.")
        self.draw_table(y, ["Subject / Area", "Current Gap", "Specific Study Action", "Review Date"], [0.20, 0.26, 0.38, 0.16], 12, row_h=13 * mm)

        # SECTION 11 (Pages 51-54): Personal Productivity
        self.new_page("Section 11 — Personal Productivity", bookmark_key="sec_11")
        y = self.page_title("Section 11", "Daily Habit Tracker (31-Day Grid)", "Track 5–8 sustainable study and wellbeing habits.")
        self.draw_table(y, ["Habit", "W1", "W2", "W3", "W4", "Days Done / 31", "Rate %"], [0.36, 0.10, 0.10, 0.10, 0.10, 0.13, 0.11], 12, row_h=13 * mm)

        self.new_page("Section 11 — Personal Productivity")
        y = self.page_title("Section 11", "Weekly Habit Review", "Spot which habits stick effortlessly and which need an easier trigger.")
        self.draw_table(y, ["Week", "Strongest Habit", "Hardest Habit", "Environment Tweak"], [0.14, 0.26, 0.26, 0.34], 10, row_h=15 * mm)

        self.new_page("Section 11 — Personal Productivity")
        y = self.page_title("Section 11", "Focus-Session Log (Deep Work / Pomodoro)", "Log distraction-free blocks to build concentration stamina.")
        self.draw_table(y, ["Date", "Subject / Task", "Start–End", "Minutes", "Focus (1–5)", "Notes"], [0.13, 0.27, 0.15, 0.11, 0.12, 0.22], 16, row_h=10.5 * mm)

        self.new_page("Section 11 — Personal Productivity")
        y = self.page_title("Section 11", "Distraction Audit & Personal Goal Tracker", "Notice recurring interruptions and design simple friction against them.")
        y = self.draw_table(y, ["Distraction Trigger", "When It Happens", "Replacement Habit / Fix"], [0.30, 0.26, 0.44], 8, row_h=11 * mm)
        self.draw_lined_box(y - 2 * mm, "Personal Goals Outside Coursework (Health, Reading, Projects)", 5)

        # SECTION 12 (Pages 55-58): Reflection and Reset
        self.new_page("Section 12 — Reflection and Reset", bookmark_key="sec_12")
        y = self.page_title("Section 12", "Weekly & Monthly Reflection Template", "Regular reflection keeps small slips from becoming semester-long problems.")
        y = self.draw_lined_box(y, "1. Key Achievements & Progress Made", 5)
        y = self.draw_lined_box(y, "2. Challenges Faced & Lessons Learned", 5)
        self.draw_lined_box(y, "3. Top 3 Priorities for the Next Period", 5)

        self.new_page("Section 12 — Reflection and Reset")
        y = self.page_title("Section 12", "Semester Self-Assessment", "Honest end-of-semester review across every dimension.")
        self.draw_table(
            y,
            ["Dimension", "Rating (1–5)", "Evidence & Notes"],
            [0.30, 0.16, 0.54],
            8,
            row_h=18 * mm,
            prefill=[
                ["Attendance & Lectures"],
                ["Assignment Timeliness"],
                ["Exam Revision Start"],
                ["Daily Study Consistency"],
                ["Focus & Distraction Control"],
                ["Marks & Concept Mastery"],
                ["Sleep, Rest & Balance"],
                ["Overall System Adherence"],
            ],
        )

        self.new_page("Section 12 — Reflection and Reset")
        y = self.page_title("Section 12", "What Worked & What Did Not", "Keep what helped; drop what added friction.")
        y = self.draw_lined_box(y, "What Worked Well (Keep Doing)", 8)
        self.draw_lined_box(y - 2 * mm, "What Did Not Work (Stop or Redesign)", 8)

        self.new_page("Section 12 — Reflection and Reset")
        y = self.page_title("Section 12", "Next-Semester Action Plan", "Carry forward three concrete improvements into your next term.")
        y = self.draw_lined_box(y, "1. Planning & Schedule Upgrade", 4)
        y = self.draw_lined_box(y, "2. Study & Exam Preparation Upgrade", 4)
        y = self.draw_lined_box(y, "3. Habits, Focus & Balance Upgrade", 4)
        self.draw_paragraph_block(y - 2 * mm, [
            "Thank you for using StudyFlow Lab — The Ultimate Student Success Kit (SFL-SSK-001).",
            "Plan Smarter. Study Better. Achieve More.",
        ])

        self.c.save()
        print(f"Generated {self.output_path} ({self.page_num} pages)")


def build_simple_doc_pdf(output_path: Path, title: str, subtitle: str, sections: list[tuple[str, list[str]]]):
    output_path.parent.mkdir(parents=True, exist_ok=True)
    w, h = A4
    m = 18 * mm
    c = canvas.Canvas(str(output_path), pagesize=A4)
    c.setTitle(f"StudyFlow Lab — {title}")
    c.setAuthor("StudyFlow Lab")

    def draw_header(page_n: int):
        c.setFillColor(colors.white)
        c.rect(0, 0, w, h, stroke=0, fill=1)
        c.setStrokeColor(SOFT_BLUE)
        c.setLineWidth(1)
        c.line(m, h - 14 * mm, w - m, h - 14 * mm)
        c.setFillColor(NAVY)
        c.setFont("Helvetica-Bold", 8.5)
        c.drawString(m, h - 11.5 * mm, "STUDYFLOW LAB  |  SFL-SSK-001")
        c.setFillColor(SLATE)
        c.setFont("Helvetica", 8)
        c.drawRightString(w - m, h - 11.5 * mm, title)
        c.setStrokeColor(LIGHT_RULE)
        c.line(m, 12 * mm, w - m, 12 * mm)
        c.drawString(m, 8 * mm, "Plan Smarter. Study Better. Achieve More. · Personal-Use Licence Only")
        c.drawRightString(w - m, 8 * mm, f"Page {page_n}")

    page_n = 1
    draw_header(page_n)
    y = h - 26 * mm
    c.setFillColor(NAVY)
    c.setFont("Helvetica-Bold", 19)
    c.drawString(m, y, title)
    y -= 6.5 * mm
    c.setFillColor(SLATE)
    c.setFont("Helvetica", 10)
    c.drawString(m, y, subtitle)
    y -= 4.5 * mm
    c.setStrokeColor(LAVENDER)
    c.setLineWidth(2)
    c.line(m, y, m + 45 * mm, y)
    y -= 9 * mm

    for heading, lines in sections:
        if y < 38 * mm:
            c.showPage()
            page_n += 1
            draw_header(page_n)
            y = h - 24 * mm

        c.setFillColor(NAVY)
        c.setFont("Helvetica-Bold", 11.5)
        c.drawString(m, y, heading)
        y -= 6 * mm

        c.setFillColor(SLATE)
        c.setFont("Helvetica", 9.5)
        for line in lines:
            if y < 22 * mm:
                c.showPage()
                page_n += 1
                draw_header(page_n)
                y = h - 24 * mm
                c.setFillColor(SLATE)
                c.setFont("Helvetica", 9.5)
            c.drawString(m, y, line)
            y -= 5 * mm
        y -= 4 * mm

    c.save()
    print(f"Generated {output_path} ({page_n} pages)")


def main():
    exports_dir = PROD / "01-PDF" / "exports"
    exports_dir.mkdir(parents=True, exist_ok=True)

    # Main 58-page planners (A4 & US Letter)
    PlannerBuilder(exports_dir / "Student-Success-Kit-A4.pdf", A4, "A4").build()
    PlannerBuilder(exports_dir / "Student-Success-Kit-US-Letter.pdf", LETTER, "US Letter").build()

    # Supporting delivery PDFs
    delivery_root = PROD / "05-DELIVERY" / "complete-edition"

    build_simple_doc_pdf(
        delivery_root / "START-HERE.pdf",
        "START HERE — Quick-Start Guide",
        "Welcome to SFL-SSK-001 — The Ultimate Student Success Kit",
        [
            ("1. What Is Inside Your Download Package", [
                "• PDF-PLANNER/ — Printable & searchable A4 and US Letter editions (58 pages each).",
                "• GOOGLE-SHEETS/ — Access instructions + Sample Dashboard overview.",
                "• NOTION/ — Duplication link instructions + step-by-step Setup Guide.",
                "• AI-STUDY-TOOLKIT/ — Responsible AI study prompts for learning and revision.",
                "• LICENSE.pdf — Your personal-use licence terms.",
            ]),
            ("2. Recommended 15-Minute Setup", [
                "Step 1: Choose your primary edition (PDF for paper/tablet, Sheets for tracking, or Notion).",
                "Step 2: Enter your semester subjects and instructors first.",
                "Step 3: Add every known assignment deadline and examination date.",
                "Step 4: Block a recurring 20-minute Sunday Weekly Review.",
            ]),
            ("3. Consistent Terminology Across All Formats", [
                "• Status values: Not Started, In Progress, Completed, On Hold.",
                "• Priority values: High, Medium, Low.",
                "• Note: StudyFlow Lab helps organise your academic work; it does not guarantee grades.",
            ]),
        ],
    )

    build_simple_doc_pdf(
        delivery_root / "GOOGLE-SHEETS" / "Access-Instructions.pdf",
        "Google Sheets Edition — Access Instructions",
        "How to copy and set up your 8-worksheet Student Success Kit tracker",
        [
            ("1. Requirements", [
                "• You need a free Google account and a modern web browser.",
                "• No macros, scripts, or paid add-ons are required.",
            ]),
            ("2. How to Make Your Own Private Copy", [
                "Step 1: Open the view-only Master Template link provided on your Gumroad receipt",
                "        (or upload StudyFlow-Student-Success-Kit-Master.xlsx to Google Drive).",
                "Step 2: In Google Sheets, click File -> Make a copy.",
                "Step 3: Save the copy into your own Google Drive folder.",
                "Step 4: Never request edit access to the shared view-only master template.",
            ]),
            ("3. Workbook Structure (8 Core Tabs + Instructions)", [
                "• Dashboard — Automated KPI cards (subjects, pending/overdue tasks, study hours, marks %, habits).",
                "• Semester Setup — Enter your semester and subject list first.",
                "• Study Planner — Plan and track completed study sessions.",
                "• Assignment Tracker — Auto-flags Overdue, Due Today, Upcoming, and Completed.",
                "• Exam Tracker — Exam countdowns and revision progress.",
                "• Marks Tracker — Obtained vs. maximum marks with IFERROR-protected percentages.",
                "• Habit Tracker — Daily completion grid and habit rates.",
                "• Weekly Review — Structured weekly reflection and next actions.",
            ]),
            ("4. Demo Copy Included", [
                "• Review the Fictional Demo Copy first to see how charts and KPIs update automatically.",
                "• Do not overwrite formula cells (shaded light blue/navy); edit only input columns.",
            ]),
        ],
    )

    build_simple_doc_pdf(
        delivery_root / "GOOGLE-SHEETS" / "Sample-Dashboard.pdf",
        "Google Sheets — Sample Dashboard Reference",
        "Overview of automated KPIs and formulas included in the Google Sheets edition",
        [
            ("Automated Dashboard KPIs", [
                "• Total Subjects — Counts active subjects from Semester Setup.",
                "• Completed Assignments — Counts rows marked Completed in Assignment Tracker.",
                "• Pending Assignments — Counts Not Started, In Progress, and On Hold assignments.",
                "• Overdue Assignments — Highlights uncompleted tasks past TODAY().",
                "• Upcoming Examinations — Counts exams with dates >= TODAY().",
                "• Weekly Study Hours — Sums completed study duration from Study Planner.",
                "• Average Subject Percentage — Averages IFERROR-protected scores from Marks Tracker.",
                "• Habit Completion Rate — Calculates completed vs. tracked habit days.",
            ]),
            ("Core Formulas Verified Against Edge Cases", [
                "• Assignment Status: =IF(D2=\"Completed\",\"Completed\",IF(C2<TODAY(),\"Overdue\",IF(C2=TODAY(),\"Due Today\",\"Upcoming\")))",
                "• Subject Percentage: =IFERROR(Obtained_Marks/Maximum_Marks*100,0)",
                "• Study Completion Rate: =IFERROR(Completed_Sessions/Planned_Sessions*100,0)",
                "• Habit Completion Rate: =IFERROR(Completed_Days/Tracked_Days*100,0)",
            ]),
        ],
    )

    build_simple_doc_pdf(
        delivery_root / "NOTION" / "Duplication-Link.pdf",
        "Notion Edition — Duplication Instructions",
        "StudyFlow — My Academic Command Centre",
        [
            ("1. How to Duplicate Into Your Notion Workspace", [
                "• Open the verified StudyFlow Notion duplication URL included in your Gumroad delivery.",
                "• Sign in to your free Notion account.",
                "• Click 'Duplicate' in the top-right corner to copy the workspace into your account.",
                "• Wait 10–20 seconds while Notion duplicates all 6 connected databases.",
            ]),
            ("2. Important Notes", [
                "• Pre-launch placeholder: Live public Notion duplication link is inserted only after",
                "  independent-account duplication testing in Task 10.",
                "• Notion account tiers and plan features may affect certain advanced features.",
                "• All 6 databases (Subjects, Tasks, Study Sessions, Exams, Grades, Habits) work on Free plans.",
            ]),
        ],
    )

    build_simple_doc_pdf(
        delivery_root / "NOTION" / "Setup-Guide.pdf",
        "Notion Edition — Step-by-Step Setup Guide",
        "Configuring StudyFlow — My Academic Command Centre",
        [
            ("Dashboard Sections", [
                "• WELCOME — Quick links and start-of-semester checklist.",
                "• TODAY — Today's study schedule, top 3 priorities, upcoming deadlines.",
                "• MY SEMESTER — Current subjects, semester goals, subject progress rollups.",
                "• TASK MANAGEMENT — Linked views for To-do, In-progress, and Completed tasks.",
                "• EXAM PREPARATION — Upcoming exams, revision progress, difficult topics.",
                "• MY PERFORMANCE — Grades, study hours, and habit consistency.",
                "• WEEKLY REFLECTION — Achievements, challenges, and next week's priorities.",
            ]),
            ("6 Connected Databases", [
                "1. Subjects: Subject, Semester, Instructor, Target Grade",
                "2. Tasks: Task, Subject (Relation), Due Date, Priority, Status",
                "3. Study Sessions: Date, Subject (Relation), Duration, Focus Rating",
                "4. Exams: Subject (Relation), Exam Date, Syllabus Progress",
                "5. Grades: Subject (Relation), Assessment, Marks, Maximum Marks",
                "6. Habits: Habit, Date, Completion, Notes",
            ]),
            ("Reusable Templates Included", [
                "• New Assignment Template (checklist for outline, draft, review, submit).",
                "• Study Session Template (goal, key notes, questions to clarify).",
                "• Weekly Review Template (wins, blockers, top 3 priorities).",
            ]),
        ],
    )

    build_simple_doc_pdf(
        delivery_root / "AI-STUDY-TOOLKIT" / "Study-Prompts.pdf",
        "AI Study Prompt Toolkit",
        "Practical, responsible AI prompts for active learning and exam preparation",
        [
            ("Responsible Academic Use Principle", [
                "Use AI as a study tutor to clarify concepts, test your understanding, and structure",
                "revision plans—never to plagiarise or submit unoriginal work as your own.",
            ]),
            ("1. Concept Explanation (Feynman Technique)", [
                "Prompt: \"Explain [TOPIC] from [SUBJECT] at an undergraduate level in three steps:",
                "(1) a plain-language analogy, (2) the formal definition, and (3) one worked example.",
                "Then ask me 3 short check-for-understanding questions.\"",
            ]),
            ("2. Syllabus-to-Revision Plan Breakdown", [
                "Prompt: \"I have [N] days until my [SUBJECT] exam covering these chapters: [LIST].",
                "I can study [HOURS] hours per day. Build a realistic revision schedule with active",
                "recall blocks, mock-test days, and a 20% buffer for difficult topics.\"",
            ]),
            ("3. Active Recall Quiz Generator", [
                "Prompt: \"Based on my notes below, generate 10 exam-style questions (5 conceptual,",
                "3 applied, 2 common misconception traps). Do not show answers until I reply.\"",
            ]),
            ("4. Mock-Test Error Diagnosis", [
                "Prompt: \"Here are 5 questions I missed on my practice test and my reasoning for each.",
                "Categorise each mistake (concept gap, misread prompt, calculation slip, time pressure)",
                "and suggest one targeted drill for the top two categories.\"",
            ]),
            ("5. Assignment Structuring & Self-Review", [
                "Prompt: \"Review my assignment outline for [TOPIC] against this rubric: [RUBRIC].",
                "Identify missing arguments, unclear transitions, or weak evidence without rewriting",
                "the essay for me.\"",
            ]),
        ],
    )

    build_simple_doc_pdf(
        delivery_root / "LICENSE.pdf",
        "Personal-Use Licence Agreement",
        "StudyFlow Lab — SFL-SSK-001 (The Ultimate Student Success Kit)",
        [
            ("1. Grant of Licence", [
                "One purchase of The Ultimate Student Success Kit grants one individual buyer a",
                "non-exclusive, non-transferable, personal-use licence to download, print, duplicate,",
                "and customise the included files solely for their own academic planning.",
            ]),
            ("2. Prohibited Uses", [
                "• You may NOT redistribute, share publicly, upload to shared drives, or gift copies.",
                "• You may NOT resell, sublicense, or commercially repackage any file or template.",
                "• You may NOT remove StudyFlow Lab copyright or brand notices.",
            ]),
            ("3. Updates, Support & Disclaimer", [
                "• Minor corrections and template improvements may be provided at StudyFlow Lab's discretion.",
                "• For download or access support, contact StudyFlow Lab with your Gumroad receipt.",
                "• This product is an organisational tool and does not guarantee academic grades or outcomes.",
                "• Governed by applicable law and Gumroad platform policies.",
            ]),
        ],
    )


if __name__ == "__main__":
    main()
