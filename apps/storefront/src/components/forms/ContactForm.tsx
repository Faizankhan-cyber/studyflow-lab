"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Product Question");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "submitted">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setFeedback("Please fill in your name, email address, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Unable to submit support request.");
        return;
      }
      setStatus("submitted");
      setFeedback(data.message ?? "Support message received.");
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your message.");
    }
  }

  if (status === "submitted") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#16A34A]/40 bg-white p-6"
      >
        <p className="text-base font-bold text-[#16A34A]">
          Support request received
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
          Thank you, <strong className="text-[#172554]">{name}</strong>.{" "}
          {feedback}
        </p>
        <button
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setMessage("");
            setStatus("idle");
          }}
          className="mt-4 text-xs font-semibold text-[#172554] underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-[#BFDBFE] bg-white p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-[#172554]"
          >
            Your name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Aarav Sharma"
            className="mt-1.5 w-full rounded-xl border border-[#BFDBFE] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#172554] focus:border-[#172554] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#172554]/20"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-[#172554]"
          >
            Email address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@university.edu"
            className="mt-1.5 w-full rounded-xl border border-[#BFDBFE] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#172554] focus:border-[#172554] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#172554]/20"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-sm font-semibold text-[#172554]"
        >
          Topic
        </label>
        <select
          id="contact-subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[#BFDBFE] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#172554] focus:border-[#172554] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#172554]/20"
        >
          <option value="Product Question">Product Question</option>
          <option value="Download or Template Access">
            Download or Template Access
          </option>
          <option value="Order & Refund Inquiry">Order &amp; Refund Inquiry</option>
          <option value="Feedback & Suggestions">Feedback &amp; Suggestions</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-[#172554]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can help. If asking about an order, please include your Gumroad receipt reference."
          className="mt-1.5 w-full rounded-xl border border-[#BFDBFE] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#172554] focus:border-[#172554] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#172554]/20"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-xs font-semibold text-red-700">
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-xl bg-[#172554] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] focus-visible:ring-offset-2 disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? "Sending..." : "Send Support Message"}
      </button>
    </form>
  );
}
