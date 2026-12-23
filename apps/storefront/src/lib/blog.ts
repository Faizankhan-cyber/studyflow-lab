export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  category: string;
  readingTime: string;
  publishedDate: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-plan-a-college-semester-in-30-minutes",
    title: "How to Plan a College Semester in 30 Minutes Without Overcomplicating It",
    summary:
      "A practical 4-step semester setup workflow using your syllabus, assignment dates, exam calendar, and a 20-minute Sunday review.",
    category: "Semester Planning",
    readingTime: "4 min read",
    publishedDate: "2026-12-20",
    sections: [
      {
        heading: "1. Start with Fixed Academic Anchors",
        paragraphs: [
          "Before building a daily timetable, collect every fixed date from your course syllabi: midterm windows, lab practicals, project checkpoints, and final exams.",
          "Seeing the entire 16-week horizon on one Semester Planner page immediately reveals crunch weeks before they surprise you.",
        ],
      },
      {
        heading: "2. Standardise Your Task Statuses",
        paragraphs: [
          "Students often abandon planners because every tool uses different labels. Stick to four clear states everywhere: Not Started, In Progress, Completed, and On Hold.",
          "Pair each task with a simple priority (High, Medium, Low) so you always know what deserves your first focused study block.",
        ],
      },
      {
        heading: "3. Protect a 20-Minute Sunday Reset",
        paragraphs: [
          "A plan only works if it stays current. Spend 20 minutes every Sunday checking overdue assignments, logging completed study hours, and picking your top three priorities for the coming week.",
        ],
      },
    ],
  },
  {
    slug: "how-to-track-assignment-deadlines-without-last-minute-stress",
    title: "How to Track Assignment Deadlines Without Last-Minute Stress",
    summary:
      "Break multi-subject coursework into small milestones and use automated overdue flags to stay ahead of every submission.",
    category: "Assignment Management",
    readingTime: "3 min read",
    publishedDate: "2026-12-21",
    sections: [
      {
        heading: "Keep One Master Assignment List",
        paragraphs: [
          "Deadlines get missed when half of them live in WhatsApp groups, a quarter in college portals, and the rest on sticky notes. Funnel every assignment into one Master Assignment Tracker.",
        ],
      },
      {
        heading: "Work Backwards by Four Days",
        paragraphs: [
          "Set a personal draft deadline 48 to 96 hours before the official portal cutoff. That buffer absorbs unexpected lab bugs, formatting issues, or group-project delays.",
        ],
      },
    ],
  },
  {
    slug: "how-to-use-ai-responsibly-for-university-learning",
    title: "How to Use AI Responsibly for University Learning and Exam Revision",
    summary:
      "Practical ways to use AI as an active-recall tutor and error-diagnosis coach while keeping your academic work 100% original.",
    category: "Study Skills",
    readingTime: "4 min read",
    publishedDate: "2026-12-22",
    sections: [
      {
        heading: "Use AI for Active Recall, Not Outsourcing",
        paragraphs: [
          "Copying AI-generated answers skips the mental retrieval that builds exam readiness. Instead, paste your own lecture notes and ask for 10 exam-style practice questions without showing answers until you respond.",
        ],
      },
      {
        heading: "Diagnose Mock-Test Mistake Patterns",
        paragraphs: [
          "After a practice paper, categorise missed questions into concept gaps, misread prompts, calculation slips, or time pressure. Focused drills on your top two mistake types save hours of unfocused re-reading.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
