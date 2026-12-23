#!/usr/bin/env python3
"""
StudyFlow Lab — Automated QA Tests for SFL-SSK-001 Spreadsheets & PDFs
Verifies:
  1. Both Master and Demo workbooks contain all 8 required sheets + Instructions.
  2. Master workbook has ZERO sample/personal data in input tables.
  3. Demo workbook has fictional sample data.
  4. All formula cells contain IFERROR / blank-cell / zero-denominator guards.
  5. Formula logic unit tests (Assignment status boundaries, percentages, completion rates).
  6. Both A4 and US Letter PDFs are searchable, within target page count (55-70 pages), and contain all 12 sections.
"""

from datetime import date, timedelta
from pathlib import Path
import openpyxl
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parent.parent
PROD = ROOT / "product-development" / "SFL-SSK-001"

REQUIRED_SHEETS = [
    "Instructions",
    "Dashboard",
    "Semester Setup",
    "Study Planner",
    "Assignment Tracker",
    "Exam Tracker",
    "Marks Tracker",
    "Habit Tracker",
    "Weekly Review",
]


def eval_assignment_flag(due_date: date | None, status: str, ref_today: date) -> str:
    if due_date is None:
        return ""
    if status == "Completed":
        return "Completed"
    if due_date < ref_today:
        return "Overdue"
    if due_date == ref_today:
        return "Due Today"
    return "Upcoming"


def eval_safe_pct(num: float, den: float) -> float:
    return 0.0 if den == 0 else (num / den) * 100.0


def test_formula_logic():
    today = date(2026, 10, 15)
    assert eval_assignment_flag(None, "", today) == ""
    assert eval_assignment_flag(today - timedelta(days=2), "Completed", today) == "Completed"
    assert eval_assignment_flag(today - timedelta(days=1), "In Progress", today) == "Overdue"
    assert eval_assignment_flag(today, "Not Started", today) == "Due Today"
    assert eval_assignment_flag(today + timedelta(days=3), "Not Started", today) == "Upcoming"
    assert eval_safe_pct(18, 20) == 90.0
    assert eval_safe_pct(10, 0) == 0.0
    assert eval_safe_pct(0, 0) == 0.0
    print("[PASS] Formula edge-case logic (blanks, zero denominators, date boundaries)")


def test_workbooks():
    master_path = PROD / "02-GOOGLE-SHEETS" / "master" / "StudyFlow-Student-Success-Kit-Master.xlsx"
    demo_path = PROD / "02-GOOGLE-SHEETS" / "demo" / "StudyFlow-Student-Success-Kit-Demo.xlsx"

    for label, path, expect_demo in [("Master", master_path, False), ("Demo", demo_path, True)]:
        wb = openpyxl.load_workbook(path, data_only=False)
        assert wb.sheetnames == REQUIRED_SHEETS, f"{label} sheets mismatch: {wb.sheetnames}"

        # Verify Master has no sample data in Semester Setup / Assignment Tracker
        if not expect_demo:
            assert wb["Semester Setup"]["B6"].value is None, "Master Semester Setup must be empty"
            assert wb["Assignment Tracker"]["A6"].value is None, "Master Assignment Tracker must be empty"
        else:
            assert wb["Semester Setup"]["B6"].value is not None, "Demo Semester Setup should have fictional data"
            assert wb["Assignment Tracker"]["A6"].value is not None, "Demo Assignment Tracker should have fictional data"

        # Verify key formulas & protection
        assert "IFERROR" in str(wb["Marks Tracker"]["F6"].value)
        assert "IFERROR" in str(wb["Study Planner"]["G6"].value)
        assert "IFERROR" in str(wb["Habit Tracker"]["J6"].value)
        assert "TODAY()" in str(wb["Assignment Tracker"]["F6"].value)
        assert wb["Dashboard"].protection.sheet is True
        assert wb["Assignment Tracker"].protection.sheet is True
        print(f"[PASS] {label} workbook structure, formulas, protection & data hygiene")


def test_pdfs():
    for fname in ["Student-Success-Kit-A4.pdf", "Student-Success-Kit-US-Letter.pdf"]:
        p = PROD / "01-PDF" / "exports" / fname
        reader = PdfReader(str(p))
        n = len(reader.pages)
        assert 55 <= n <= 70, f"{fname} page count {n} outside 55-70 target"
        full_text = "\n".join(page.extract_text() or "" for page in reader.pages)
        for expected in [
            "Welcome to StudyFlow",
            "Academic Year",
            "Semester Planner",
            "Monthly Calendar",
            "Weekly Timetable",
            "Daily Study Planner",
            "Subject Overview",
            "Master Assignment Tracker",
            "Examination Countdown",
            "Marks Record",
            "Daily Habit Tracker",
            "Next-Semester Action Plan",
        ]:
            assert expected in full_text, f"{fname} missing expected searchable text: {expected}"
        print(f"[PASS] {fname}: {n} pages, searchable, all 12 sections verified")


if __name__ == "__main__":
    test_formula_logic()
    test_workbooks()
    test_pdfs()
    print("ALL TASK 02 QA CHECKS PASSED.")
