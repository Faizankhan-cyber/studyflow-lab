"use client";

import { useState, type FormEvent } from "react";

export default function UnsubscribePage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/newsletter/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setMessage(data.error ?? "Could not process unsubscribe request.");
        return;
      }
      setStatus("done");
      setMessage(data.message ?? "You have been unsubscribed.");
    } catch {
      setStatus("error");
      setMessage("Network error while processing unsubscribe request.");
    }
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
      <div className="rounded-2xl border border-[#BFDBFE] bg-white p-8 shadow-sm">
        <h1 className="font-[family-name:var(--font-dm-sans)] text-2xl font-bold text-[#172554]">
          Unsubscribe from Marketing Emails
        </h1>
        <p className="mt-2 text-sm text-[#475569]">
          Enter your email address below to opt out of StudyFlow Lab newsletters
          and challenge emails immediately. Transactional order receipts from
          Gumroad are unaffected.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="unsub-email" className="block text-sm font-semibold text-[#172554]">
              Email address
            </label>
            <input
              id="unsub-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@university.edu"
              className="mt-1.5 w-full rounded-xl border border-[#BFDBFE] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#172554] focus:border-[#172554] focus:bg-white focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-xl bg-[#172554] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1e3a8a] disabled:opacity-60"
          >
            {status === "loading" ? "Processing..." : "Unsubscribe"}
          </button>
        </form>

        {status === "done" && (
          <p role="status" className="mt-4 text-sm font-semibold text-[#16A34A]">
            {message}
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="mt-4 text-sm font-semibold text-red-700">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
