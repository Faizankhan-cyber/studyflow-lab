import "server-only";
import {
  createSupabaseServerClient,
  createSupabaseServiceClient,
} from "@/lib/supabase/server";

export interface AdminAuthResult {
  authorized: boolean;
  userId?: string;
  email?: string;
  role?: "admin" | "owner";
  reason?: string;
}

/**
 * Server-side administrator authorisation guard.
 *
 * Security rules (Section 8.4 & Task 04):
 * - NEVER trusts client-supplied email headers or query params.
 * - Requires a valid Supabase Auth Bearer JWT verified via `auth.getUser()`.
 * - Verifies admin membership against `public.admin_users` (server-side)
 *   and optionally checks `ADMIN_ALLOWED_EMAILS` as a secondary allowlist.
 */
export async function verifyAdminRequest(
  authorizationHeader: string | null
): Promise<AdminAuthResult> {
  if (!authorizationHeader || !authorizationHeader.startsWith("Bearer ")) {
    return { authorized: false, reason: "Missing Bearer authentication token" };
  }

  const token = authorizationHeader.slice("Bearer ".length).trim();
  if (!token) {
    return { authorized: false, reason: "Empty Bearer authentication token" };
  }

  const authClient = createSupabaseServerClient(token);
  const serviceClient = createSupabaseServiceClient();

  if (!authClient || !serviceClient) {
    return {
      authorized: false,
      reason: "Supabase server credentials are not configured",
    };
  }

  const {
    data: { user },
    error: authError,
  } = await authClient.auth.getUser(token);

  if (authError || !user || !user.email) {
    return { authorized: false, reason: "Invalid or expired user session" };
  }

  // Primary check: authoritative `public.admin_users` table
  const { data: adminRow, error: adminErr } = await serviceClient
    .from("admin_users")
    .select("user_id, email, role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminErr) {
    return { authorized: false, reason: "Failed to verify admin role" };
  }

  if (adminRow) {
    return {
      authorized: true,
      userId: user.id,
      email: user.email,
      role: adminRow.role as "admin" | "owner",
    };
  }

  // Optional secondary check: server-only ADMIN_ALLOWED_EMAILS env allowlist
  const allowedEmails = (process.env.ADMIN_ALLOWED_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  if (allowedEmails.includes(user.email.toLowerCase())) {
    return {
      authorized: true,
      userId: user.id,
      email: user.email,
      role: "admin",
    };
  }

  return { authorized: false, reason: "User is not an authorised administrator" };
}
