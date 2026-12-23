import { NextResponse } from "next/server";
import { sendIdempotentEmail } from "@/lib/email/service";
import { createSupabaseServiceClient } from "@/lib/supabase/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: { email?: string; consent?: boolean; source?: string };
  try {
    body = (await request.json()) as {
      email?: string;
      consent?: boolean;
      source?: string;
    };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const email = (body.email ?? "").trim().toLowerCase();
  const consent = body.consent === true;
  const source = (body.source ?? "7-day-challenge").trim().slice(0, 120);

  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (!consent) {
    return NextResponse.json(
      {
        ok: false,
        error: "Explicit consent is required to receive emails from StudyFlow Lab.",
      },
      { status: 400 }
    );
  }

  const supabase = createSupabaseServiceClient();
  const nowIso = new Date().toISOString();

  if (!supabase) {
    return NextResponse.json({
      ok: true,
      mode: "preview",
      message:
        "Consent validated. Database persistence will activate once Supabase environment variables are connected.",
    });
  }

  const { error: upsertErr } = await supabase
    .from("email_subscriptions")
    .upsert(
      {
        email,
        source,
        consented_at: nowIso,
        unsubscribed_at: null,
      },
      { onConflict: "email" }
    );

  if (upsertErr) {
    return NextResponse.json(
      { ok: false, error: "Could not save subscription right now." },
      { status: 500 }
    );
  }

  const appUrl = (
    process.env.NEXT_PUBLIC_APP_URL ?? "https://studyflow-lab.vercel.app"
  ).replace(/\/+$/, "");
  const downloadUrl = `${appUrl}/downloads/7-Day-Student-Productivity-Challenge.pdf`;

  await sendIdempotentEmail({
    eventKey: `challenge_welcome:${email}`,
    emailType: "marketing_challenge",
    to: email,
    subject: "Your Free 7-Day Student Productivity Challenge — StudyFlow Lab",
    text: [
      "Welcome to the Free 7-Day Student Productivity Challenge from StudyFlow Lab!",
      "",
      `Download your printable 7-Day Challenge PDF here: ${downloadUrl}`,
      "",
      "Day 1 Action: Block your Simple 7-Day Timetable and write your top 3 study goals.",
      "",
      `To unsubscribe at any time, visit: ${appUrl}/unsubscribe?email=${encodeURIComponent(email)}`,
    ].join("\n"),
  });

  return NextResponse.json({
    ok: true,
    mode: "persisted",
    downloadUrl: "/downloads/7-Day-Student-Productivity-Challenge.pdf",
    message:
      "You are subscribed with recorded consent! Your 7-Day Challenge PDF is ready below and has been sent to your email.",
  });
}
