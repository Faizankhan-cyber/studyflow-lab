# Product Requirements Document (PRD) — StudyFlow Lab

**Document Status:** Draft v1.0 (Task 01)  
**Product ID:** `SFL-SSK-001`  
**Flagship Product:** The Ultimate Student Success Kit  
**Subtitle:** Your Complete Academic Productivity System  

---

## 1. Product Vision & Goals

StudyFlow Lab builds practical digital tools that help college and university students organise academic responsibilities, study consistently, and manage their learning journey.

### Initial Business Goals
- Build a high-quality, cohesive flagship product (`SFL-SSK-001`).
- Validate usability and demand with 10–20 student beta testers.
- Launch a clean, mobile-first custom storefront with real product previews.
- Deliver a reliable Gumroad checkout and digital file delivery journey.
- Achieve the first 10 paying customers and iterate from real feedback.

### Non-Goals for v1
- Do **not** build a recurring membership or subscription product before recurring customer demand is proven.
- Do **not** build a custom public file-download endpoint while Gumroad handles v1 digital delivery.
- Do **not** fabricate reviews, testimonials, scarcity timers, or grade-improvement guarantees.

---

## 2. Target Audience

- **Primary users:** College and university students (approx. ages 17–25), including undergraduate students in BCA, BBA, BCom, engineering, and similar programmes.
- **Core need:** Managing multiple subjects, syllabus topics, assignments, exams, habits, and academic reflections without overcomplicated tools.
- **Initial markets:** India and international markets supported by Gumroad creator payouts and buyer payment methods (to be confirmed before launch).

---

## 3. Brand Identity & Design Tokens

- **Brand:** StudyFlow Lab
- **Tagline:** *Plan Smarter. Study Better. Achieve More.*
- **Typography:** Inter or DM Sans (clear hierarchy, strong contrast, readable sizes; no decorative worksheet fonts).

| Token | Hex | Usage |
| --- | --- | --- |
| Deep Navy | `#172554` | Primary brand colour, headings |
| Lavender | `#C4B5FD` | Secondary accents |
| Warm White | `#FAFAF7` | Page backgrounds |
| Soft Blue | `#BFDBFE` | Highlights and supporting elements |
| Slate | `#475569` | Secondary text |
| Success Green | `#16A34A` | Positive status indicators |

---

## 4. Flagship Product Specification (`SFL-SSK-001`)

All three editions must share identical terminology, status values (`Not Started`, `In Progress`, `Completed`, `On Hold`), priority values (`High`, `Medium`, `Low`), and tracking concepts.

### 4.1 Edition A — Printable PDF
- **Target length:** ~55–70 pages.
- **Formats:** Searchable PDF in both **A4** (`Student-Success-Kit-A4.pdf`) and **US Letter** (`Student-Success-Kit-US-Letter.pdf`), with a low-ink print-friendly option and clickable table of contents / section links.
- **12 Required Sections:**
  1. Welcome to StudyFlow (welcome letter, how to use all 3 editions, planning style, reflection, quick-start checklist)
  2. Academic Year Overview
  3. Semester Planner
  4. Monthly Planner
  5. Weekly Study Planner
  6. Daily Study Planner
  7. Subject Management
  8. Assignment Tracker
  9. Exam Preparation
  10. Performance Tracker
  11. Personal Productivity (habits, focus log, distraction audit, personal goals)
  12. Reflection and Reset

### 4.2 Edition B — Google Sheets
- **8 Required Worksheets:** `Dashboard`, `Semester Setup`, `Study Planner`, `Assignment Tracker`, `Exam Tracker`, `Marks Tracker`, `Habit Tracker`, `Weekly Review` (plus an instructions sheet or guide).
- **Required Features:**
  - Data validation dropdowns for controlled fields (status, priority).
  - Frozen header rows and protected formula cells.
  - Clear visual distinction between editable inputs and calculated cells.
  - Conditional formatting for overdue assignments and low-progress areas.
  - Zero-macro design; all formulas tested against blank cells, zero denominators, and date boundaries.
  - Two copies: clean customer master (view-only, "Make a copy") and fictional-data demo copy.
- **Dashboard Metrics:** Total subjects, completed/pending/overdue assignments, upcoming exams, weekly study hours, average subject percentage, habit completion rate.

### 4.3 Edition C — Notion Workspace
- **Workspace Name:** `StudyFlow — My Academic Command Centre`
- **6 Required Databases:** `Subjects`, `Tasks`, `Study Sessions`, `Exams`, `Grades`, `Habits`.
- **Dashboard Sections:** Welcome, Today, My Semester, Task Management, Exam Preparation, My Performance, Weekly Reflection.
- **Requirements:** Relations and rollups where helpful, linked database views, reusable templates (assignments, study sessions, weekly reviews), beginner-friendly layout, setup guide with screenshots, verified duplication link tested on an independent Notion account.

### 4.4 Supporting Package Contents & Licensing
- **Customer ZIP (`StudyFlow-Student-Success-Kit.zip`):**
  - `START-HERE.pdf`
  - `PDF-PLANNER/` (`A4-Version.pdf`, `US-Letter-Version.pdf`)
  - `GOOGLE-SHEETS/` (`Access-Instructions.pdf`, `Sample-Dashboard.pdf`)
  - `NOTION/` (`Duplication-Link.pdf`, `Setup-Guide.pdf`)
  - `AI-STUDY-TOOLKIT/` (`Study-Prompts.pdf`)
  - `LICENSE.pdf` (single-individual personal-use licence; no redistribution/resale/sublicensing)
- **Strict exclusion:** Never include private master-editing links, secrets, internal working files, or customer data in the ZIP.

---

## 5. Proposed Pricing (Subject to Validation)

| Tier | India Indicative | International Indicative | Contents |
| --- | --- | --- | --- |
| Starter | ₹149 | US\$3.99 | PDF edition |
| Complete *(Launch focus)* | ₹399 | US\$7.99 | PDF + Google Sheets + Notion + AI prompt toolkit |
| Premium | ₹699 | US\$12.99 | Complete + advanced bonus resources |

> **Launch strategy:** Validate the **Complete Edition** first as a single Gumroad product before expanding into multiple tiers.

---

## 6. Storefront & Lead Magnet Requirements

### Required Storefront Pages
1. Homepage (headline, value prop, featured product, real previews, format breakdown, free 7-Day Challenge, consent-based email signup, FAQ, footer)
2. Product Catalogue
3. Product Detail Page (title, ID, audience, what's included, format breakdown, real previews, system requirements, pricing/currency, licence summary, refund/support info, Gumroad checkout CTA)
4. About
5. Contact
6. FAQ
7. Privacy Policy
8. Terms and Conditions
9. Refund Policy
10. Thank You Page
11. Optional Customer Account / Purchase History (only if implemented securely)

### Free Lead Magnet
- **The 7-Day Student Productivity Challenge:** Daily study goals, simple timetable, distraction tracker, daily reflection sheet, weekly progress review. Offered free with explicit, optional email marketing consent.

---

## 7. Definition of Success (v1)

1. `SFL-SSK-001` is complete, consistent across PDF/Sheets/Notion, and QA-verified.
2. Storefront is responsive, accessible, honest (no fake proof), and clearly presents real previews.
3. Gumroad checkout, delivery, and idempotent sale/refund notification handling are tested end-to-end.
4. Customer data is protected via RLS and server-side admin authorisation.
5. Owner approves live deployment and first 10 real students successfully purchase and use the kit.
