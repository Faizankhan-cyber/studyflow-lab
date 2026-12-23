export type FormatId = "pdf" | "sheets" | "notion";

export interface PricingTier {
  id: "starter" | "complete" | "premium";
  name: string;
  badge?: string;
  priceInr: string;
  priceUsd: string;
  summary: string;
  included: string[];
  highlighted?: boolean;
}

export interface ProductRecord {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  promise: string;
  description: string;
  status: "launch-focus" | "planned";
  formats: FormatId[];
  priceInr: string;
  priceUsd: string;
  checkoutUrl: string | null; // Placeholder until owner approves Gumroad product in Task 05
  targetAudience: string[];
  pdfSections: { number: string; title: string; summary: string }[];
  sheetsTabs: { name: string; purpose: string; highlights: string }[];
  notionDatabases: { name: string; properties: string }[];
  systemRequirements: { format: string; requirement: string }[];
  pricingTiers: PricingTier[];
}

export const BRAND_TOKENS = {
  deepNavy: "#172554",
  lavender: "#C4B5FD",
  warmWhite: "#FAFAF7",
  softBlue: "#BFDBFE",
  slate: "#475569",
  successGreen: "#16A34A",
} as const;

export const FLAGSHIP_PRODUCT: ProductRecord = {
  id: "SFL-SSK-001",
  slug: "the-ultimate-student-success-kit",
  name: "The Ultimate Student Success Kit",
  subtitle: "Your Complete Academic Productivity System",
  promise:
    "One organised system for managing academic responsibilities throughout the semester.",
  description:
    "A connected academic productivity system built for college and university students. Organise your semester, plan study sessions, track assignments and exam revision, record marks, build study habits, and reflect on your progress—in Printable PDF, Google Sheets, and Notion.",
  status: "launch-focus",
  formats: ["pdf", "sheets", "notion"],
  priceInr: "₹399",
  priceUsd: "US$7.99",
  checkoutUrl: "sfl-ssk-001",
  targetAudience: [
    "College and university students (ages 17–25)",
    "Undergraduate students in BCA, BBA, BCom, engineering, and similar programmes",
    "Students managing multiple subjects, syllabus topics, projects, deadlines, and exams",
    "Anyone looking for a practical, consistent academic planning system without clutter",
  ],
  pdfSections: [
    {
      number: "01",
      title: "Welcome to StudyFlow",
      summary: "Welcome letter, how to use all three editions, planning style guide, quick-start checklist.",
    },
    {
      number: "02",
      title: "Academic Year Overview",
      summary: "Annual vision, academic goals, important dates, semester milestones, personal goals.",
    },
    {
      number: "03",
      title: "Semester Planner",
      summary: "Subject registration, syllabus checklist, assignment overview, exam dates, outcome goals.",
    },
    {
      number: "04",
      title: "Monthly Planner",
      summary: "Monthly calendar, top 3 academic priorities, deadlines, exam prep, monthly reflection.",
    },
    {
      number: "05",
      title: "Weekly Study Planner",
      summary: "Weekly timetable, subject allocation, study sessions, assignment schedule, weekly review.",
    },
    {
      number: "06",
      title: "Daily Study Planner",
      summary: "Top 3 priorities, time-block schedule, completed tasks, distractions log, daily reflection.",
    },
    {
      number: "07",
      title: "Subject Management",
      summary: "Subject overview, topics and chapters, learning progress, difficult topics, doubt-clearing list.",
    },
    {
      number: "08",
      title: "Assignment Tracker",
      summary: "Title, subject, due date, priority, status, submission confirmation, next action.",
    },
    {
      number: "09",
      title: "Exam Preparation",
      summary: "Exam countdown, subject-wise revision tracker, practice & mock test analysis, final checklist.",
    },
    {
      number: "10",
      title: "Performance Tracker",
      summary: "Marks record, subject-wise performance, grade tracking, strengths, weaknesses, improvement plan.",
    },
    {
      number: "11",
      title: "Personal Productivity",
      summary: "Daily habit tracker, weekly habit review, focus-session log, distraction audit, personal goals.",
    },
    {
      number: "12",
      title: "Reflection and Reset",
      summary: "Weekly & monthly reflections, semester self-assessment, what worked, next-semester action plan.",
    },
  ],
  sheetsTabs: [
    {
      name: "Dashboard",
      purpose: "Overall semester progress",
      highlights: "KPI cards (subjects, overdue assignments, study hours, average %, habit rate) and clean charts.",
    },
    {
      name: "Semester Setup",
      purpose: "Academic details",
      highlights: "Central semester and subject configuration feeding dropdowns across the workbook.",
    },
    {
      name: "Study Planner",
      purpose: "Study schedule",
      highlights: "Planned vs. completed study sessions with automatic completion-rate formulas.",
    },
    {
      name: "Assignment Tracker",
      purpose: "Assignment management",
      highlights: "Due dates, priority & status dropdowns, conditional formatting for Overdue / Due Today.",
    },
    {
      name: "Exam Tracker",
      purpose: "Exam preparation",
      highlights: "Exam dates, countdowns, and subject-wise revision progress tracking.",
    },
    {
      name: "Marks Tracker",
      purpose: "Academic performance",
      highlights: "Obtained marks, maximum marks, and IFERROR-protected percentage calculations.",
    },
    {
      name: "Habit Tracker",
      purpose: "Daily consistency",
      highlights: "Daily habit checkboxes with automatic completion percentages.",
    },
    {
      name: "Weekly Review",
      purpose: "Structured reflection",
      highlights: "Weekly achievements, challenges, and concrete next-week action points.",
    },
  ],
  notionDatabases: [
    { name: "Subjects", properties: "Subject, Semester, Instructor, Target Grade" },
    { name: "Tasks", properties: "Task, Subject, Due Date, Priority, Status" },
    { name: "Study Sessions", properties: "Date, Subject, Duration, Focus Rating" },
    { name: "Exams", properties: "Subject, Exam Date, Syllabus Progress" },
    { name: "Grades", properties: "Subject, Assessment, Marks, Maximum Marks" },
    { name: "Habits", properties: "Habit, Date, Completion, Notes" },
  ],
  systemRequirements: [
    {
      format: "PDF Edition",
      requirement: "Any standard PDF viewer (Preview, Adobe Acrobat, Chrome/Edge) or printer supporting A4 or US Letter.",
    },
    {
      format: "Google Sheets Edition",
      requirement: "A free Google account and modern web browser (no macros or paid add-ons required).",
    },
    {
      format: "Notion Edition",
      requirement: "A free Notion account (note: certain Notion plan features may vary by account tier).",
    },
  ],
  pricingTiers: [
    {
      id: "starter",
      name: "Starter Edition",
      priceInr: "₹149",
      priceUsd: "US$3.99",
      summary: "Printable and digital PDF planning system.",
      included: [
        "12-section Printable PDF (A4 & US Letter)",
        "Low-ink print-friendly option",
        "Start-Here quick-start guide",
        "Personal-use licence",
      ],
    },
    {
      id: "complete",
      name: "Complete Edition",
      badge: "Recommended Launch Edition",
      priceInr: "₹399",
      priceUsd: "US$7.99",
      summary: "All three connected formats plus the AI Study Prompt Toolkit.",
      highlighted: true,
      included: [
        "Printable PDF Edition (A4 & US Letter, ~55–70 pages)",
        "Google Sheets Edition (8 worksheets + fictional demo copy)",
        "Notion Academic Command Centre (6 connected databases)",
        "AI Study Prompt Toolkit (responsible learning prompts)",
        "Start-Here Guide, Setup Instructions & Personal-use licence",
      ],
    },
    {
      id: "premium",
      name: "Premium Edition",
      priceInr: "₹699",
      priceUsd: "US$12.99",
      summary: "Complete Edition plus planned advanced bonus resources.",
      included: [
        "Everything in Complete Edition",
        "Advanced academic bonus resources (planned post-validation)",
        "Priority product update notes",
        "Personal-use licence",
      ],
    },
  ],
};

export const PRODUCTS: ProductRecord[] = [FLAGSHIP_PRODUCT];

export function getProductBySlug(slug: string): ProductRecord | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export const FAQ_ITEMS = [
  {
    question: "What formats are included in The Ultimate Student Success Kit?",
    answer:
      "The Complete Edition includes three connected formats using identical terminology and status labels: a Printable PDF edition (both A4 and US Letter, with a low-ink option), an 8-worksheet Google Sheets tracker with a fictional demo copy, and a 6-database Notion workspace template, plus an AI Study Prompt Toolkit and Start-Here guide.",
  },
  {
    question: "Do I need paid software to use the templates?",
    answer:
      "No. The PDF works in any free PDF reader or standard printer, the Google Sheets template requires only a free Google account (with zero macros), and the Notion template can be duplicated into a free Notion account.",
  },
  {
    question: "How will I receive my files after purchasing?",
    answer:
      "Checkout and initial digital delivery are handled through Gumroad. After completing payment, Gumroad sends your receipt and download link for the StudyFlow-Student-Success-Kit.zip package, which includes the PDFs, Google Sheets 'Make a copy' instructions, and the Notion duplication link.",
  },
  {
    question: "Can I share the templates with classmates or resell them?",
    answer:
      "No. Each purchase grants a personal-use licence for one individual student. You may print and customise the files for your own academic planning, but redistribution, sharing the files publicly, resale, or commercial repackaging is not permitted.",
  },
  {
    question: "Does this kit guarantee higher grades or exam results?",
    answer:
      "No productivity tool can guarantee grades or examination outcomes. StudyFlow Lab is designed to help you organise your semester, track deadlines, and study more consistently—your results depend on your own effort and study practice.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "Because digital products are delivered immediately upon purchase, please review the full product details, system requirements, and previews carefully before buying. If you experience a technical issue with your download or template access, contact us and we will help resolve it promptly. See our Refund Policy page for full details.",
  },
];
