"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export function ChallengeSignupForm() {
  const [email, setEmail] = useState("");
  const [consented, setConsented] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "submitted">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (!consented) {
      setStatus("error");
      setFeedback(
        "Please tick the consent box so we can send you the 7-Day Challenge and study resources."
      );
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const params = new URLSearchParams(window.location.search);
      const utmSource = params.get("utm_source");
      const source = utmSource ? `7-day-challenge:${utmSource}` : "7-day-challenge";

      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, consent: true, source }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Unable to complete signup right now.");
        return;
      }
      setStatus("submitted");
      setFeedback(
        data.message ??
          "Consent recorded. You can unsubscribe at any time."
      );
    } catch {
      setStatus("error");
      setFeedback("Network error while submitting your request.");
    }
  }

  if (status === "submitted") {
    return (
      <div
        role="status"
        className="rounded-xl border border-[#16A34A]/40 bg-white p-6 text-left"
      >
        <p className="text-sm font-bold text-[#16A34A]">
          Thank you — consent recorded
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
          {feedback}{" "}
          <Link href="/unsubscribe" className="font-semibold text-[#172554] underline">
            Manage / unsubscribe
          </Link>
          .
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <a
            href="/downloads/7-Day-Student-Productivity-Challenge.pdf"
            download="7-Day-Student-Productivity-Challenge.pdf"
            className="inline-flex rounded-xl bg-[#172554] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1e3a8a]"
          >
            Download 7-Day Challenge PDF
          </a>
          <button
            type="button"
            onClick={() => {
              setEmail("");
              setConsented(false);
              setStatus("idle");
            }}
            className="text-xs font-semibold text-[#172554] underline hover:text-[#1e3a8a]"
          >
            Use another email
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label
          htmlFor="challenge-email"
          className="block text-sm font-semibold text-[#172554]"
        >
          Student email address
        </label>
        <div className="mt-1.5 flex flex-col gap-3 sm:flex-row">
          <input
            id="challenge-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder="you@university.edu"
            aria-describedby="challenge-consent-note"
            className="flex-1 rounded-xl border border-[#BFDBFE] bg-white px-4 py-3 text-sm text-[#172554] placeholder:text-[#475569]/70 focus:border-[#172554] focus:outline-none focus:ring-2 focus:ring-[#172554]/25"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="rounded-xl bg-[#172554] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] focus-visible:ring-offset-2 disabled:opacity-60"
          >
            {status === "loading" ? "Submitting..." : "Get the Free Challenge"}
          </button>
        </div>
      </div>

      <div className="flex items-start gap-2.5">
        <input
          id="challenge-consent"
          name="consent"
          type="checkbox"
          checked={consented}
          onChange={(e) => {
            setConsented(e.target.checked);
            if (status === "error") setStatus("idle");
          }}
          className="mt-1 h-4 w-4 rounded border-[#475569] text-[#172554] focus:ring-2 focus:ring-[#172554]"
        />
        <label
          htmlFor="challenge-consent"
          id="challenge-consent-note"
          className="text-xs leading-relaxed text-[#475569]"
        >
          I agree to receive the Free 7-Day Student Productivity Challenge and
          occasional study tips or product updates from StudyFlow Lab. I can
          unsubscribe at any time. View our{" "}
          <Link href="/privacy" className="font-semibold text-[#172554] underline">
            Privacy Policy
          </Link>
          .
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="text-xs font-semibold text-red-700">
          {feedback}
        </p>
      )}
    </form>
  );
}
