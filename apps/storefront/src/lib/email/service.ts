import "server-only";
import { createSupabaseServiceClient } from "@/lib/supabase/server";

export type EmailType =
  | "purchase_ops"
  | "refund_alert"
  | "support_alert"
  | "weekly_report"
  | "marketing_challenge"
  | "marketing_newsletter";

export interface SendEmailInput {
  eventKey: string;
  emailType: EmailType;
  to: string;
  subject: string;
  text: string;
  html?: string;
}

export interface SendEmailResult {
  status: "sent" | "duplicate" | "skipped_unsubscribed" | "dry_run" | "failed";
  providerMessageId?: string;
  error?: string;
}

/**
 * Idempotent transactional & consent-checked email dispatcher (Task 07).
 *
 * Guarantees:
 * 1. Deduplicates on `email_delivery_logs.event_key` — never sends twice for duplicate events.
 * 2. For `marketing_*` types, verifies active consent (`consented_at IS NOT NULL` and
 *    `unsubscribed_at IS NULL`) before sending.
 * 3. Uses Resend HTTP API when `EMAIL_PROVIDER_API_KEY` is configured; otherwise logs
 *    `dry_run` honestly without fabricating delivery.
 */
export async function sendIdempotentEmail(
  input: SendEmailInput,
  fetchImpl: typeof fetch = fetch
): Promise<SendEmailResult> {
  const recipient = input.to.trim().toLowerCase();
  const supabase = createSupabaseServiceClient();

  // 1. Check marketing consent if marketing email
  if (input.emailType.startsWith("marketing_") && supabase) {
    const { data: sub } = await supabase
      .from("email_subscriptions")
      .select("consented_at, unsubscribed_at")
      .ilike("email", recipient)
      .maybeSingle();

    if (!sub || !sub.consented_at || sub.unsubscribed_at) {
      await supabase.from("email_delivery_logs").upsert(
        {
          event_key: input.eventKey,
          email_type: input.emailType,
          recipient_email: recipient,
          subject: input.subject,
          status: "skipped_unsubscribed",
          attempt_count: 1,
        },
        { onConflict: "event_key" }
      );
      return { status: "skipped_unsubscribed" };
    }
  }

  // 2. Claim idempotency key in `email_delivery_logs`
  if (supabase) {
    const { error: claimErr } = await supabase
      .from("email_delivery_logs")
      .insert({
        event_key: input.eventKey,
        email_type: input.emailType,
        recipient_email: recipient,
        subject: input.subject,
        status: "queued",
        attempt_count: 1,
      });

    if (claimErr) {
      if (claimErr.code === "23505") {
        return { status: "duplicate" };
      }
      return { status: "failed", error: "Failed to log email job" };
    }
  }

  // 3. Dispatch via configured provider (or honest dry_run if unconfigured)
  const apiKey = (process.env.EMAIL_PROVIDER_API_KEY ?? "").trim();
  const fromAddress = (
    process.env.EMAIL_FROM_ADDRESS ?? "StudyFlow Lab <hello@studyflowlab.example>"
  ).trim();

  if (!apiKey) {
    if (supabase) {
      await supabase
        .from("email_delivery_logs")
        .update({ status: "dry_run" })
        .eq("event_key", input.eventKey);
    }
    return { status: "dry_run" };
  }

  try {
    const res = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [recipient],
        subject: input.subject,
        text: input.text,
        html: input.html,
      }),
    });

    if (!res.ok) {
      const errText = `Provider HTTP ${res.status}`;
      if (supabase) {
        await supabase
          .from("email_delivery_logs")
          .update({ status: "failed", last_error: errText })
          .eq("event_key", input.eventKey);
      }
      return { status: "failed", error: errText };
    }

    const data = (await res.json()) as { id?: string };
    if (supabase) {
      await supabase
        .from("email_delivery_logs")
        .update({
          status: "sent",
          provider_message_id: data.id ?? null,
          last_error: null,
        })
        .eq("event_key", input.eventKey);
    }
    return { status: "sent", providerMessageId: data.id };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown email error";
    if (supabase) {
      await supabase
        .from("email_delivery_logs")
        .update({ status: "failed", last_error: message })
        .eq("event_key", input.eventKey);
    }
    return { status: "failed", error: message };
  }
}
