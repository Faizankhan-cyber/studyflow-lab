"use client";

import { useState } from "react";
import { FLAGSHIP_PRODUCT, type FormatId } from "@/lib/products";

const TABS: { id: FormatId; label: string; subtitle: string }[] = [
  { id: "pdf", label: "Printable PDF", subtitle: "A4 & US Letter · 12 Sections" },
  { id: "sheets", label: "Google Sheets", subtitle: "8 Connected Worksheets" },
  { id: "notion", label: "Notion Workspace", subtitle: "6 Relational Databases" },
];

export function KitPreviewTabs() {
  const [active, setActive] = useState<FormatId>("pdf");

  return (
    <div className="rounded-2xl border border-[#BFDBFE] bg-white p-5 shadow-sm sm:p-8">
      <div className="flex flex-col gap-4 border-b border-[#BFDBFE]/60 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
            Inside SFL-SSK-001 — System Structure Preview
          </p>
          <h3 className="mt-1 text-lg font-bold text-[#172554]">
            Consistent terminology across all three formats
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Product edition previews"
          className="inline-flex flex-wrap gap-1.5 rounded-xl bg-[#FAFAF7] p-1.5 ring-1 ring-[#BFDBFE]/70"
        >
          {TABS.map((tab) => {
            const selected = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`preview-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`preview-panel-${tab.id}`}
                onClick={() => setActive(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] sm:text-sm ${
                  selected
                    ? "bg-[#172554] text-white shadow-xs"
                    : "text-[#475569] hover:bg-[#BFDBFE]/30 hover:text-[#172554]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* PDF Panel */}
      {active === "pdf" && (
        <div
          role="tabpanel"
          id="preview-panel-pdf"
          aria-labelledby="preview-tab-pdf"
          className="mt-6 grid gap-6 lg:grid-cols-5"
        >
          <div className="rounded-xl border border-[#BFDBFE]/80 bg-[#FAFAF7] p-4 lg:col-span-2">
            <div className="flex items-center justify-between border-b border-[#BFDBFE]/70 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#172554]">
                Real Exported PDF Pages
              </span>
              <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-[#475569] ring-1 ring-[#BFDBFE]">
                58 Pages · A4 &amp; US Letter
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { src: "/previews/pdf-cover-preview.png", label: "Cover Page" },
                { src: "/previews/pdf-toc-preview.png", label: "Clickable Contents" },
                { src: "/previews/pdf-daily-planner-preview.png", label: "Daily Study Planner" },
                { src: "/previews/pdf-assignment-tracker-preview.png", label: "Assignment Tracker" },
              ].map((img) => (
                <figure
                  key={img.src}
                  className="overflow-hidden rounded-lg border border-[#BFDBFE]/80 bg-white p-1.5 shadow-2xs"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={`StudyFlow Lab SFL-SSK-001 ${img.label} real PDF preview`}
                    className="h-auto w-full rounded object-cover"
                    loading="lazy"
                  />
                  <figcaption className="mt-1.5 text-center text-[11px] font-medium text-[#475569]">
                    {img.label}
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-[#475569]">
              Rendered directly from{" "}
              <code className="rounded bg-white px-1 py-0.5 text-[10px] text-[#172554]">
                Student-Success-Kit-A4.pdf
              </code>{" "}
              (searchable, low-ink friendly).
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-sm font-semibold text-[#172554]">
              All 12 Included PDF Sections
            </p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {FLAGSHIP_PRODUCT.pdfSections.map((sec) => (
                <div
                  key={sec.number}
                  className="rounded-xl border border-[#BFDBFE]/60 bg-[#FAFAF7] p-3"
                >
                  <p className="text-xs font-bold text-[#172554]">
                    <span className="mr-1.5 rounded bg-[#C4B5FD]/40 px-1.5 py-0.5 text-[11px]">
                      {sec.number}
                    </span>
                    {sec.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    {sec.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Google Sheets Panel */}
      {active === "sheets" && (
        <div
          role="tabpanel"
          id="preview-panel-sheets"
          aria-labelledby="preview-tab-sheets"
          className="mt-6 space-y-5"
        >
          <div className="overflow-x-auto rounded-xl border border-[#BFDBFE] bg-[#FAFAF7] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#172554]">
                Assignment Tracker &amp; Dashboard Preview (Fictional Sample Data)
              </span>
              <span className="rounded-full bg-[#16A34A]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#16A34A]">
                Zero Macros · Protected Formulas
              </span>
            </div>
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#BFDBFE] bg-[#172554] text-white">
                  <th className="rounded-tl-lg px-3 py-2 font-semibold">Assignment</th>
                  <th className="px-3 py-2 font-semibold">Subject</th>
                  <th className="px-3 py-2 font-semibold">Due Date</th>
                  <th className="px-3 py-2 font-semibold">Priority</th>
                  <th className="rounded-tr-lg px-3 py-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#BFDBFE]/60 bg-white text-[#475569]">
                <tr>
                  <td className="px-3 py-2 font-medium text-[#172554]">Database ER Diagram</td>
                  <td className="px-3 py-2">DBMS</td>
                  <td className="px-3 py-2">14 Oct</td>
                  <td className="px-3 py-2">High</td>
                  <td className="px-3 py-2">
                    <span className="rounded-full bg-[#16A34A]/15 px-2 py-0.5 font-semibold text-[#16A34A]">
                      Completed
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-medium text-[#172554]">Financial Ratio Report</td>
                  <td className="px-3 py-2">Accounting</td>
                  <td className="px-3 py-2">19 Oct</td>
                  <td className="px-3 py-2">High</td>
                  <td className="px-3 py-2">
                    <span className="rounded-full bg-[#BFDBFE]/70 px-2 py-0.5 font-semibold text-[#172554]">
                      In Progress
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-medium text-[#172554]">Algorithm Complexity Notes</td>
                  <td className="px-3 py-2">Algorithms</td>
                  <td className="px-3 py-2">24 Oct</td>
                  <td className="px-3 py-2">Medium</td>
                  <td className="px-3 py-2">
                    <span className="rounded-full bg-[#C4B5FD]/40 px-2 py-0.5 font-semibold text-[#172554]">
                      Not Started
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FLAGSHIP_PRODUCT.sheetsTabs.map((sheet) => (
              <div
                key={sheet.name}
                className="rounded-xl border border-[#BFDBFE]/60 bg-[#FAFAF7] p-3.5"
              >
                <p className="text-xs font-bold text-[#172554]">{sheet.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  {sheet.highlights}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notion Panel */}
      {active === "notion" && (
        <div
          role="tabpanel"
          id="preview-panel-notion"
          aria-labelledby="preview-tab-notion"
          className="mt-6 grid gap-6 lg:grid-cols-5"
        >
          <div className="rounded-xl border border-[#BFDBFE]/80 bg-[#FAFAF7] p-5 lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#172554]">
              StudyFlow — My Academic Command Centre
            </p>
            <p className="mt-1 text-xs text-[#475569]">
              Beginner-friendly dashboard layout with linked views and reusable templates:
            </p>
            <ul className="mt-4 space-y-2 text-xs text-[#172554]">
              {[
                "TODAY — Study schedule, top 3 priorities, upcoming deadlines",
                "MY SEMESTER — Current subjects, semester goals, subject progress",
                "TASK MANAGEMENT — To-do, In-progress, Completed views",
                "EXAM PREPARATION — Upcoming exams, revision progress, difficult topics",
                "MY PERFORMANCE — Grades, study hours, habit consistency",
                "WEEKLY REFLECTION — Achievements, challenges, next week's priorities",
              ].map((block) => (
                <li
                  key={block}
                  className="rounded-lg bg-white px-3 py-2 font-medium ring-1 ring-[#BFDBFE]/60"
                >
                  {block}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-sm font-semibold text-[#172554]">
              6 Connected Notion Databases
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {FLAGSHIP_PRODUCT.notionDatabases.map((db) => (
                <div
                  key={db.name}
                  className="rounded-xl border border-[#BFDBFE]/60 bg-[#FAFAF7] p-4"
                >
                  <p className="text-xs font-bold text-[#172554]">{db.name}</p>
                  <p className="mt-1 text-xs text-[#475569]">
                    <span className="font-medium text-[#172554]">Properties:</span>{" "}
                    {db.properties}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-[#475569]">
              Delivered via an official Notion duplication link (tested on an independent account) with a step-by-step setup guide.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
