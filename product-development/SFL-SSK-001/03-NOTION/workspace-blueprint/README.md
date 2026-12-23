# StudyFlow — My Academic Command Centre (Notion Workspace Blueprint)

**Product ID:** `SFL-SSK-001`  
**Edition:** Edition C — Notion Workspace  
**Terminology Alignment:** Uses the exact same Status (`Not Started`, `In Progress`, `Completed`, `On Hold`) and Priority (`High`, `Medium`, `Low`) options as the PDF and Google Sheets editions.

---

## 1. Main Dashboard Layout

```text
STUDYFLOW — MY ACADEMIC COMMAND CENTRE

WELCOME
- Quick-start callout & links to Setup Guide and Weekly Review template

TODAY
- Linked view: Study Sessions (Filter: Date is Today)
- Callout block: Top three priorities
- Linked view: Tasks (Filter: Due Date is on or before Next 7 Days AND Status != Completed)

MY SEMESTER
- Linked gallery/table view: Subjects (Current semester)
- Callout block: Semester goals
- Rollup column: Subject progress (% completed tasks & syllabus)

TASK MANAGEMENT
- Linked board/table views:
  • To-do tasks (Status = Not Started)
  • In-progress tasks (Status = In Progress)
  • Completed tasks (Status = Completed)

EXAM PREPARATION
- Linked view: Exams (Sorted by Exam Date ascending)
- Revision progress bar (Syllabus Progress %)
- Callout / toggle list: Difficult topics to revisit

MY PERFORMANCE
- Linked view: Grades (Calculated Percentage formula)
- Rollup / summary: Weekly study hours
- Linked view: Habits (Current week completion)

WEEKLY REFLECTION
- Reusable Weekly Review template button:
  • Achievements
  • Challenges
  • Next week's priorities
```

---

## 2. Six Connected Databases Schema

| Database | Properties & Types | Relations / Formulas |
| --- | --- | --- |
| **Subjects** | `Subject` (Title), `Semester` (Select), `Instructor` (Text), `Target Grade` (Select) | Related to Tasks, Study Sessions, Exams, Grades |
| **Tasks** | `Task` (Title), `Subject` (Relation), `Due Date` (Date), `Priority` (Select: High/Medium/Low), `Status` (Select: Not Started/In Progress/Completed/On Hold) | Relation → Subjects |
| **Study Sessions** | `Date` (Date), `Subject` (Relation), `Duration` (Number, hrs), `Focus Rating` (Select: 1–5) | Relation → Subjects |
| **Exams** | `Subject` (Relation), `Exam Date` (Date), `Syllabus Progress` (Number, %) | Relation → Subjects; Formula: Days Left |
| **Grades** | `Subject` (Relation), `Assessment` (Title), `Marks` (Number), `Maximum Marks` (Number) | Relation → Subjects; Formula: `if(prop("Maximum Marks") > 0, round(prop("Marks") / prop("Maximum Marks") * 1000) / 10, 0)` |
| **Habits** | `Habit` (Title), `Date` (Date), `Completion` (Checkbox), `Notes` (Text) | Grouped by week for consistency view |

---

## 3. Distribution & Independent-Account Verification Rules

- Publish the finished Notion workspace as a **public duplication link** (Allow duplicate as template = ON; Allow editing = OFF).
- Never distribute a static PDF pretending to be an editable Notion template.
- Test duplication from an independent, non-owner free Notion account before Gumroad release (Task 10).
- Remind buyers that Notion account tiers and plan features may affect certain optional features.
