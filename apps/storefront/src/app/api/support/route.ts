import { NextResponse } from "next/server";
import { sendIdempotentEmail } from "@/lib/email/service";
import { createSupabaseServiceClient } from "@/lib/supabase/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: { name?: string; email?: string; subject?: string; message?: string };
  try {
    body = (await request.json()) as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim().toLowerCase();
  const subject = (body.subject ?? "Support Request").trim().slice(0, 160);
  const message = (body.message ?? "").trim();

  if (!name || !email || !EMAIL_REGEX.test(email) || message.length < 5) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please provide a valid name, email address, and message.",
      },
      { status: 400 }
    );
  }

  const supabase = createSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json({
      ok: true,
      mode: "preview",
      message:
        "Support message validated. Ticket storage and admin alerts activate once Supabase is configured.",
    });
  }

  const { data: ticket, error: insertErr } = await supabase
    .from("support_tickets")
    .insert({
      email,
      subject: `[${name}] ${subject}`,
      message,
      status: "open",
    })
    .select("id")
    .single();

  if (insertErr || !ticket) {
    return NextResponse.json(
      { ok: false, error: "Could not save support ticket." },
      { status: 500 }
    );
  }

  const adminEmail = (
    process.env.ADMIN_NOTIFICATION_EMAIL ?? "admin@studyflowlab.example"
  ).trim();

  await sendIdempotentEmail({
    eventKey: `support_ticket:${ticket.id}`,
    emailType: "support_alert",
    to: adminEmail,
    subject: `[StudyFlow Support] ${subject}`,
    text: `New support ticket #${ticket.id}\nFrom: ${name} <${email}>\n\n${message}`,
  });

  return NextResponse.json({
    ok: true,
    mode: "persisted",
    ticket_id: ticket.id,
    message: "Your support request has been received.",
  });
}
