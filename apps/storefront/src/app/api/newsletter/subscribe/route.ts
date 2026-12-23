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
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  ).replace(/\/+$/, "");

  await sendIdempotentEmail({
    eventKey: `challenge_welcome:${email}`,
    emailType: "marketing_challenge",
    to: email,
    subject: "Welcome to the 7-Day Student Productivity Challenge — StudyFlow Lab",
    text: [
      "Welcome to the Free 7-Day Student Productivity Challenge from StudyFlow Lab!",
      "",
      "Day 1 Action: Write your top 3 academic priorities and block two distraction-free study sessions.",
      "",
      `To unsubscribe at any time, visit: ${appUrl}/unsubscribe?email=${encodeURIComponent(email)}`,
    ].join("\n"),
  });

  return NextResponse.json({
    ok: true,
    mode: "persisted",
    message:
      "You are subscribed with recorded consent. You can unsubscribe at any time.",
  });
}
