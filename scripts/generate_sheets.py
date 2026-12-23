#!/usr/bin/env python3
"""
StudyFlow Lab — SFL-SSK-001 Google Sheets (.xlsx) Workbook Generator
Generates:
  1. product-development/SFL-SSK-001/02-GOOGLE-SHEETS/master/StudyFlow-Student-Success-Kit-Master.xlsx
     (Clean customer master template — zero personal sample data)
  2. product-development/SFL-SSK-001/02-GOOGLE-SHEETS/demo/StudyFlow-Student-Success-Kit-Demo.xlsx
     (Fictional student demo copy showing KPIs, formulas, and conditional formatting in action)

Worksheets (8 required + Instructions):
  - Instructions
  - Dashboard
  - Semester Setup
  - Study Planner
  - Assignment Tracker
  - Exam Tracker
  - Marks Tracker
  - Habit Tracker
  - Weekly Review
"""

from datetime import date, timedelta
from pathlib import Path
import openpyxl
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Protection, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parent.parent
SHEETS_DIR = ROOT / "product-development" / "SFL-SSK-001" / "02-GOOGLE-SHEETS"

# Brand Colours
NAVY_HEX = "172554"
LAVENDER_HEX = "C4B5FD"
WARM_WHITE_HEX = "FAFAF7"
SOFT_BLUE_HEX = "BFDBFE"
SLATE_HEX = "475569"
SUCCESS_HEX = "16A34A"
INPUT_FILL = PatternFill("solid", fgColor="FFFFFF")
CALC_FILL = PatternFill("solid", fgColor="EFF6FF")
HEADER_FILL = PatternFill("solid", fgColor=NAVY_HEX)
SUBHEADER_FILL = PatternFill("solid", fgColor="E0E7FF")
CARD_FILL = PatternFill("solid", fgColor=WARM_WHITE_HEX)
OVERDUE_FILL = PatternFill("solid", fgColor="FEE2E2")
DUE_TODAY_FILL = PatternFill("solid", fgColor="FEF3C7")
DONE_FILL = PatternFill("solid", fgColor="DCFCE7")

HEADER_FONT = Font(name="Calibri", size=10, bold=True, color="FFFFFF")
TITLE_FONT = Font(name="Calibri", size=15, bold=True, color=NAVY_HEX)
SUBTITLE_FONT = Font(name="Calibri", size=10, italic=True, color=SLATE_HEX)
BOLD_NAVY = Font(name="Calibri", size=10, bold=True, color=NAVY_HEX)
BODY_FONT = Font(name="Calibri", size=10, color="1E293B")
KPI_VAL_FONT = Font(name="Calibri", size=16, bold=True, color=NAVY_HEX)

THIN_SIDE = Side(style="thin", color="CBD5E1")
CELL_BORDER = Border(left=THIN_SIDE, right=THIN_SIDE, top=THIN_SIDE, bottom=THIN_SIDE)


def style_sheet_header(ws, title: str, subtitle: str, col_count: int):
    ws.views.sheetView[0].showGridLines = True
    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=col_count)
    ws["A1"] = title
    ws["A1"].font = TITLE_FONT
    ws["A1"].alignment = Alignment(vertical="center")
    ws.row_dimensions[1].height = 26

    ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=col_count)
    ws["A2"] = subtitle
    ws["A2"].font = SUBTITLE_FONT
    ws["A2"].alignment = Alignment(vertical="center")
    ws.row_dimensions[2].height = 18


def style_table_headers(ws, row_idx: int, headers: list[str], widths: list[int]):
    ws.row_dimensions[row_idx].height = 24
    for col_idx, (text, width) in enumerate(zip(headers, widths), start=1):
        cell = ws.cell(row=row_idx, column=col_idx, value=text)
        cell.font = HEADER_FONT
        cell.fill = HEADER_FILL
        cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        cell.border = CELL_BORDER
        ws.column_dimensions[get_column_letter(col_idx)].width = width
    ws.freeze_panes = f"A{row_idx + 1}"


def unlock_input_range(ws, min_row: int, max_row: int, cols: list[int]):
    for r in range(min_row, max_row + 1):
        for c in cols:
            cell = ws.cell(row=r, column=c)
            cell.fill = INPUT_FILL
            cell.font = BODY_FONT
            cell.border = CELL_BORDER
            cell.protection = Protection(locked=False)


def lock_formula_cell(cell, num_format: str | None = None):
    cell.fill = CALC_FILL
    cell.font = BOLD_NAVY
    cell.border = CELL_BORDER
    cell.protection = Protection(locked=True)
    if num_format:
        cell.number_format = num_format


def build_workbook(output_path: Path, include_demo_data: bool):
    wb = openpyxl.Workbook()
    today = date.today()

    # 1. Instructions
    ws_inst = wb.active
    ws_inst.title = "Instructions"
    style_sheet_header(
        ws_inst,
        "StudyFlow Lab — The Ultimate Student Success Kit (Google Sheets Edition)",
        "SFL-SSK-001 · Zero-Macro Template · White cells = Editable inputs | Soft-blue cells = Protected formulas",
        6,
    )
    inst_rows = [
        ("Step 1: Make a Private Copy", "In Google Sheets, click File -> Make a copy to save your own editable version in Google Drive."),
        ("Step 2: Configure Semester Setup", "Open 'Semester Setup' and enter your semester details and subjects first."),
        ("Step 3: Track Assignments & Exams", "Use the dropdowns in 'Assignment Tracker' and 'Exam Tracker' (Status: Not Started, In Progress, Completed, On Hold; Priority: High, Medium, Low)."),
        ("Step 4: Log Study, Marks & Habits", "Update 'Study Planner', 'Marks Tracker', and 'Habit Tracker' each week. Never overwrite blue formula cells."),
        ("Step 5: Weekly Review & Dashboard", "Review 'Dashboard' KPIs every Sunday and log your reflection in 'Weekly Review'."),
        ("Important Licence Note", "Personal-use licence for one individual student. Redistribution or resale is prohibited."),
    ]
    style_table_headers(ws_inst, 4, ["Step", "Guidance"], [28, 86])
    for idx, (step, text) in enumerate(inst_rows, start=5):
        ws_inst.row_dimensions[idx].height = 28
        c1 = ws_inst.cell(row=idx, column=1, value=step)
        c2 = ws_inst.cell(row=idx, column=2, value=text)
        c1.font = BOLD_NAVY
        c1.fill = CARD_FILL
        c1.border = CELL_BORDER
        c1.alignment = Alignment(vertical="center")
        c2.font = BODY_FONT
        c2.fill = INPUT_FILL
        c2.border = CELL_BORDER
        c2.alignment = Alignment(vertical="center", wrap_text=True)

    # 2. Dashboard
    ws_dash = wb.create_sheet("Dashboard")
    style_sheet_header(
        ws_dash,
        "StudyFlow Academic Dashboard",
        "Automated KPIs calculated live from your Semester Setup, Study, Assignment, Exam, Marks, and Habit sheets.",
        6,
    )
    style_table_headers(ws_dash, 4, ["Metric", "Value", "Source Sheet", "Notes"], [30, 18, 22, 44])
    kpis = [
        ("Total Subjects", '=COUNTA(\'Semester Setup\'!B6:B20)', "Semester Setup", "Active subjects registered this semester", "0"),
        ("Completed Assignments", '=COUNTIF(\'Assignment Tracker\'!E6:E55,"Completed")', "Assignment Tracker", "Assignments marked Completed", "0"),
        ("Pending Assignments", '=COUNTIF(\'Assignment Tracker\'!E6:E55,"Not Started")+COUNTIF(\'Assignment Tracker\'!E6:E55,"In Progress")+COUNTIF(\'Assignment Tracker\'!E6:E55,"On Hold")', "Assignment Tracker", "Active uncompleted assignments", "0"),
        ("Overdue Assignments", '=COUNTIF(\'Assignment Tracker\'!F6:F55,"Overdue")', "Assignment Tracker", "Uncompleted assignments past due date", "0"),
        ("Upcoming Examinations", '=COUNTIFS(\'Exam Tracker\'!C6:C35,">="&TODAY())', "Exam Tracker", "Scheduled exams from today onward", "0"),
        ("Weekly Study Hours (Completed)", '=IFERROR(SUM(\'Study Planner\'!E6:E55),0)', "Study Planner", "Total completed study hours logged", "0.0"),
        ("Average Subject Percentage", '=IFERROR(AVERAGE(\'Marks Tracker\'!F6:F55),0)', "Marks Tracker", "Average percentage across logged assessments", '0.0"%"'),
        ("Habit Completion Rate", '=IFERROR(AVERAGE(\'Habit Tracker\'!J6:J25),0)', "Habit Tracker", "Average completion rate across tracked habits", '0.0"%"'),
    ]
    for idx, (label, formula, src, note, num_fmt) in enumerate(kpis, start=5):
        ws_dash.row_dimensions[idx].height = 24
        c_lbl = ws_dash.cell(row=idx, column=1, value=label)
        c_lbl.font = BOLD_NAVY
        c_lbl.fill = CARD_FILL
        c_lbl.border = CELL_BORDER
        c_val = ws_dash.cell(row=idx, column=2, value=formula)
        lock_formula_cell(c_val, num_fmt)
        c_val.alignment = Alignment(horizontal="center", vertical="center")
        c_src = ws_dash.cell(row=idx, column=3, value=src)
        c_src.font = BODY_FONT
        c_src.border = CELL_BORDER
        c_note = ws_dash.cell(row=idx, column=4, value=note)
        c_note.font = SUBTITLE_FONT
        c_note.border = CELL_BORDER

    # Clean chart on Dashboard (Assignment Status summary)
    chart = BarChart()
    chart.title = "Assignment Progress Overview"
    chart.y_axis.title = "Count"
    data_ref = Reference(ws_dash, min_col=2, min_row=5, max_row=8)
    cats_ref = Reference(ws_dash, min_col=1, min_row=6, max_row=8)
    chart.add_data(data_ref, titles_from_data=True)
    chart.set_categories(cats_ref)
    chart.legend = None
    chart.height = 8
    chart.width = 14
    ws_dash.add_chart(chart, "A15")
    ws_dash.protection.sheet = True

    # 3. Semester Setup
    ws_sem = wb.create_sheet("Semester Setup")
    style_sheet_header(ws_sem, "Semester Setup", "Enter your current subjects, credits, instructors, and target grades.", 6)
    style_table_headers(ws_sem, 5, ["Subject Code", "Subject Name", "Semester", "Credits", "Instructor", "Target Grade"], [15, 28, 14, 10, 24, 14])
    unlock_input_range(ws_sem, 6, 20, [1, 2, 3, 4, 5, 6])
    if include_demo_data:
        demo_subjects = [
            ("CS301", "Data Structures & Algorithms", "Sem 3", 4, "Dr. R. Verma", "A"),
            ("CS302", "Database Management Systems", "Sem 3", 4, "Prof. S. Nair", "A"),
            ("CS303", "Operating Systems", "Sem 3", 3, "Dr. M. Kulkarni", "A-"),
            ("BM204", "Financial Accounting", "Sem 3", 3, "Prof. A. Mehta", "B+"),
            ("EN201", "Technical Communication", "Sem 3", 2, "Ms. P. Iyer", "A"),
        ]
        for idx, row in enumerate(demo_subjects, start=6):
            for col_i, val in enumerate(row, start=1):
                ws_sem.cell(row=idx, column=col_i, value=val)

    # 4. Study Planner
    ws_study = wb.create_sheet("Study Planner")
    style_sheet_header(ws_study, "Study Planner", "Track planned vs. completed study sessions and completion rates.", 7)
    style_table_headers(ws_study, 5, ["Date", "Subject", "Topic", "Planned Hrs", "Completed Hrs", "Status", "Completion Rate %"], [14, 24, 30, 14, 15, 16, 18])
    unlock_input_range(ws_study, 6, 55, [1, 2, 3, 4, 5, 6])
    dv_status = DataValidation(type="list", formula1='"Not Started,In Progress,Completed,On Hold"', allow_blank=True)
    ws_study.add_data_validation(dv_status)
    dv_status.add("F6:F55")
    for r in range(6, 56):
        c_rate = ws_study.cell(row=r, column=7, value=f'=IF(D{r}="","",IFERROR(E{r}/D{r}*100,0))')
        lock_formula_cell(c_rate, '0.0"%"')
    if include_demo_data:
        demo_study = [
            (today - timedelta(days=3), "Data Structures & Algorithms", "Binary Search Trees", 2.0, 2.0, "Completed"),
            (today - timedelta(days=2), "Database Management Systems", "Normalization (1NF–BCNF)", 2.0, 1.5, "In Progress"),
            (today - timedelta(days=1), "Operating Systems", "CPU Scheduling Algorithms", 1.5, 1.5, "Completed"),
            (today, "Financial Accounting", "Ratio Analysis Problems", 1.5, 0.0, "Not Started"),
        ]
        for idx, row in enumerate(demo_study, start=6):
            for col_i, val in enumerate(row, start=1):
                cell = ws_study.cell(row=idx, column=col_i, value=val)
                if col_i == 1:
                    cell.number_format = "yyyy-mm-dd"
    ws_study.protection.sheet = True

    # 5. Assignment Tracker
    ws_asg = wb.create_sheet("Assignment Tracker")
    style_sheet_header(ws_asg, "Assignment Tracker", "Manage deadlines, priorities, and automated due-date status flags.", 7)
    style_table_headers(ws_asg, 5, ["Assignment Title", "Subject", "Due Date", "Priority", "Status", "Auto Flag", "Notes / Next Action"], [30, 24, 14, 12, 16, 15, 30])
    unlock_input_range(ws_asg, 6, 55, [1, 2, 3, 4, 5, 7])
    dv_prio = DataValidation(type="list", formula1='"High,Medium,Low"', allow_blank=True)
    dv_asg_status = DataValidation(type="list", formula1='"Not Started,In Progress,Completed,On Hold"', allow_blank=True)
    ws_asg.add_data_validation(dv_prio)
    ws_asg.add_data_validation(dv_asg_status)
    dv_prio.add("D6:D55")
    dv_asg_status.add("E6:E55")
    for r in range(6, 56):
        c_flag = ws_asg.cell(
            row=r,
            column=6,
            value=f'=IF(C{r}="","",IF(E{r}="Completed","Completed",IF(C{r}<TODAY(),"Overdue",IF(C{r}=TODAY(),"Due Today","Upcoming"))))',
        )
        lock_formula_cell(c_flag)
    ws_asg.conditional_formatting.add("F6:F55", CellIsRule(operator="equal", formula=['"Overdue"'], fill=OVERDUE_FILL))
    ws_asg.conditional_formatting.add("F6:F55", CellIsRule(operator="equal", formula=['"Due Today"'], fill=DUE_TODAY_FILL))
    ws_asg.conditional_formatting.add("F6:F55", CellIsRule(operator="equal", formula=['"Completed"'], fill=DONE_FILL))
    if include_demo_data:
        demo_asg = [
            ("Database ER Diagram", "Database Management Systems", today - timedelta(days=4), "High", "Completed", "Submitted on portal"),
            ("OS Lab 04 — Deadlocks", "Operating Systems", today - timedelta(days=1), "High", "In Progress", "Finish test cases tonight"),
            ("Financial Ratio Case Study", "Financial Accounting", today, "Medium", "In Progress", "Proofread summary"),
            ("Algorithm Complexity Report", "Data Structures & Algorithms", today + timedelta(days=6), "Medium", "Not Started", "Outline sections 1–3"),
        ]
        for idx, row in enumerate(demo_asg, start=6):
            for col_i, val in enumerate(row, start=1):
                target_col = col_i if col_i < 6 else 7
                cell = ws_asg.cell(row=idx, column=target_col, value=val)
                if col_i == 3:
                    cell.number_format = "yyyy-mm-dd"
    ws_asg.protection.sheet = True

    # 6. Exam Tracker
    ws_exam = wb.create_sheet("Exam Tracker")
    style_sheet_header(ws_exam, "Exam Tracker", "Track examination dates, countdowns, and syllabus revision percentages.", 7)
    style_table_headers(ws_exam, 5, ["Subject", "Exam Name", "Exam Date", "Days Left", "Chapters Done", "Total Chapters", "Revision %"], [26, 22, 14, 12, 14, 15, 14])
    unlock_input_range(ws_exam, 6, 35, [1, 2, 3, 5, 6])
    for r in range(6, 36):
        c_days = ws_exam.cell(row=r, column=4, value=f'=IF(C{r}="","",MAX(0,C{r}-TODAY()))')
        lock_formula_cell(c_days, "0")
        c_rev = ws_exam.cell(row=r, column=7, value=f'=IF(F{r}="","",IFERROR(E{r}/F{r}*100,0))')
        lock_formula_cell(c_rev, '0.0"%"')
    ws_exam.conditional_formatting.add("G6:G35", CellIsRule(operator="lessThan", formula=["50"], fill=OVERDUE_FILL))
    if include_demo_data:
        demo_exams = [
            ("Data Structures & Algorithms", "Midterm Exam", today + timedelta(days=12), 4, 6),
            ("Database Management Systems", "Midterm Exam", today + timedelta(days=15), 3, 5),
            ("Operating Systems", "Lab Practical", today + timedelta(days=9), 2, 5),
        ]
        for idx, (subj, name, dt, done, tot) in enumerate(demo_exams, start=6):
            ws_exam.cell(row=idx, column=1, value=subj)
            ws_exam.cell(row=idx, column=2, value=name)
            c_dt = ws_exam.cell(row=idx, column=3, value=dt)
            c_dt.number_format = "yyyy-mm-dd"
            ws_exam.cell(row=idx, column=5, value=done)
            ws_exam.cell(row=idx, column=6, value=tot)
    ws_exam.protection.sheet = True

    # 7. Marks Tracker
    ws_marks = wb.create_sheet("Marks Tracker")
    style_sheet_header(ws_marks, "Marks Tracker", "Record obtained and maximum marks with automatic percentage calculation.", 7)
    style_table_headers(ws_marks, 5, ["Date", "Subject", "Assessment", "Obtained Marks", "Maximum Marks", "Percentage %", "Notes"], [14, 26, 24, 15, 15, 15, 28])
    unlock_input_range(ws_marks, 6, 55, [1, 2, 3, 4, 5, 7])
    for r in range(6, 56):
        c_pct = ws_marks.cell(row=r, column=6, value=f'=IF(E{r}="","",IFERROR(D{r}/E{r}*100,0))')
        lock_formula_cell(c_pct, '0.0"%"')
    if include_demo_data:
        demo_marks = [
            (today - timedelta(days=10), "Data Structures & Algorithms", "Quiz 1", 18, 20, "Strong on recursion"),
            (today - timedelta(days=7), "Database Management Systems", "Lab Test 1", 23, 25, "Review outer joins"),
            (today - timedelta(days=4), "Operating Systems", "Quiz 1", 15, 20, "Revise paging calculations"),
        ]
        for idx, (dt, subj, asmt, obt, mx, note) in enumerate(demo_marks, start=6):
            c_dt = ws_marks.cell(row=idx, column=1, value=dt)
            c_dt.number_format = "yyyy-mm-dd"
            ws_marks.cell(row=idx, column=2, value=subj)
            ws_marks.cell(row=idx, column=3, value=asmt)
            ws_marks.cell(row=idx, column=4, value=obt)
            ws_marks.cell(row=idx, column=5, value=mx)
            ws_marks.cell(row=idx, column=7, value=note)
    ws_marks.protection.sheet = True

    # 8. Habit Tracker
    ws_hab = wb.create_sheet("Habit Tracker")
    style_sheet_header(ws_hab, "Habit Tracker", "Mark 1 for completed and 0 for missed each day (Mon–Sun) to calculate completion rate.", 10)
    style_table_headers(ws_hab, 5, ["Habit", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Days Done", "Completion %"], [30, 8, 8, 8, 8, 8, 8, 8, 12, 15])
    unlock_input_range(ws_hab, 6, 25, [1, 2, 3, 4, 5, 6, 7, 8])
    for r in range(6, 26):
        c_done = ws_hab.cell(row=r, column=9, value=f'=IF(A{r}="","",SUM(B{r}:H{r}))')
        lock_formula_cell(c_done, "0")
        c_rate = ws_hab.cell(row=r, column=10, value=f'=IF(A{r}="","",IFERROR(I{r}/COUNT(B{r}:H{r})*100,0))')
        lock_formula_cell(c_rate, '0.0"%"')
    if include_demo_data:
        demo_habits = [
            ("2-hour focused study block", [1, 1, 1, 0, 1, 1, 0]),
            ("Review lecture notes same day", [1, 1, 0, 1, 1, 0, 1]),
            ("No phone during study sessions", [1, 0, 1, 1, 1, 1, 1]),
            ("Sleep before 11:30 PM", [1, 1, 1, 1, 0, 0, 1]),
        ]
        for idx, (h_name, days) in enumerate(demo_habits, start=6):
            ws_hab.cell(row=idx, column=1, value=h_name)
            for d_i, val in enumerate(days, start=2):
                ws_hab.cell(row=idx, column=d_i, value=val)
    ws_hab.protection.sheet = True

    # 9. Weekly Review
    ws_rev = wb.create_sheet("Weekly Review")
    style_sheet_header(ws_rev, "Weekly Review", "Capture weekly achievements, blockers, and next week's top priorities.", 5)
    style_table_headers(ws_rev, 5, ["Week Starting", "Key Achievements", "Main Challenges", "Top 3 Priorities Next Week", "One Process Improvement"], [16, 30, 30, 32, 28])
    unlock_input_range(ws_rev, 6, 25, [1, 2, 3, 4, 5])
    if include_demo_data:
        c_dt = ws_rev.cell(row=6, column=1, value=today - timedelta(days=7))
        c_dt.number_format = "yyyy-mm-dd"
        ws_rev.cell(row=6, column=2, value="Completed DBMS ER Diagram early; logged 5 focused sessions.")
        ws_rev.cell(row=6, column=3, value="Fell behind on OS Lab 04 due to late start.")
        ws_rev.cell(row=6, column=4, value="1. Finish OS Lab 04  2. Start DSA midterm revision  3. Complete Accounting report")
        ws_rev.cell(row=6, column=5, value="Start assignments at least 4 days before deadline.")

    output_path.parent.mkdir(parents=True, exist_ok=True)
    wb.save(output_path)
    print(f"Generated {output_path}")


def main():
    build_workbook(
        SHEETS_DIR / "master" / "StudyFlow-Student-Success-Kit-Master.xlsx",
        include_demo_data=False,
    )
    build_workbook(
        SHEETS_DIR / "demo" / "StudyFlow-Student-Success-Kit-Demo.xlsx",
        include_demo_data=True,
    )


if __name__ == "__main__":
    main()
