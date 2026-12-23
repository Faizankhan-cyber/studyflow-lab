"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export function ChallengeSignupForm() {
  const [email, setEmail] = useState("");
  const [consented, setConsented] = useState(false);
  const [status, setStatus] = useState<"idle" | "error" | "submitted">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!consented) {
      setStatus("error");
      setErrorMessage(
        "Please tick the consent box so we can send you the 7-Day Challenge and study resources."
      );
      return;
    }

    // Backend persistence to Supabase `email_subscriptions` is wired in Task 04 / Task 07.
    setErrorMessage("");
    setStatus("submitted");
  }

  if (status === "submitted") {
    return (
      <div
        role="status"
        className="rounded-xl border border-[#16A34A]/40 bg-white p-6 text-left"
      >
        <p className="text-sm font-bold text-[#16A34A]">
          Consent recorded (Pre-launch preview)
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
          Thank you for signing up with{" "}
          <strong className="font-semibold text-[#172554]">{email}</strong>.
          Automated delivery for the Free 7-Day Student Productivity Challenge
          will be activated once backend email workflows are connected in Tasks
          04 &amp; 07. You can unsubscribe at any time.
        </p>
        <button
          type="button"
          onClick={() => {
            setEmail("");
            setConsented(false);
            setStatus("idle");
          }}
          className="mt-4 text-xs font-semibold text-[#172554] underline hover:text-[#1e3a8a]"
        >
          Reset form
        </button>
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
            className="rounded-xl bg-[#172554] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] focus-visible:ring-offset-2"
          >
            Get the Free Challenge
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
          {errorMessage}
        </p>
      )}
    </form>
  );
}
