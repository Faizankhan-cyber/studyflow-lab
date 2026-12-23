import { NextResponse } from "next/server";
import { createSupabaseServiceClient } from "@/lib/supabase/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: { email?: string };
  try {
    body = (await request.json()) as { email?: string };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const email = (body.email ?? "").trim().toLowerCase();
  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  const supabase = createSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json({
      ok: true,
      mode: "preview",
      message:
        "Unsubscribe request acknowledged (Supabase is not configured in this preview environment).",
    });
  }

  const { error } = await supabase
    .from("email_subscriptions")
    .update({ unsubscribed_at: new Date().toISOString() })
    .ilike("email", email);

  if (error) {
    return NextResponse.json(
      { ok: false, error: "Could not process unsubscribe request." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    mode: "persisted",
    message: "You have been unsubscribed from StudyFlow Lab marketing emails.",
  });
}
