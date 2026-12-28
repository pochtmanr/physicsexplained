import { NextResponse } from "next/server";
import { isForeignOrigin } from "@/lib/auth/same-origin";
import { enforceIpRateLimit, getClientIp, hashIp } from "@/lib/rate-limit";
import { getRequestClient, getServiceClient } from "@/lib/supabase-server";
import { formatTicketNumber, isHoneypotFilled, validateSupportRequest } from "@/lib/support/validate";
import { verifyTurnstile } from "@/lib/turnstile";

export const dynamic = "force-dynamic";

// A support ticket from the /support form or the iOS app. Stored in
// support_tickets (migration 0037); Business OS reads them through
// app/api/internal/business-os/support and answers by email. Body (JSON):
//   category           billing | account | app_problem | content_error | ask_tutor | other
//   email              required without a session; empty with one means the account's email
//   name               optional
//   message            10 to 5000 characters
//   locale             optional, e.g. "en", "he"
//   source             web | ios
//   page_url, app_version, os_version, device   optional
//   client_request_id  optional uuid; a repeat returns the first ticket's number
//   turnstile_token    required without a session
//   website            honeypot: filled in means a bot, answered with a fake success
// Answers { ok: true, number: "PX-000123" } or { ok: false, error: <code> }.
// docs/support.md has the whole flow.

const HOUR_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

type ErrorCode = "BAD_REQUEST" | "CAPTCHA" | "RATE_LIMITED" | "DB_ERR";
const STATUS: Record<ErrorCode, number> = { BAD_REQUEST: 400, CAPTCHA: 403, RATE_LIMITED: 429, DB_ERR: 500 };

const fail = (error: ErrorCode) => NextResponse.json({ ok: false, error }, { status: STATUS[error] });
const done = (number: number | string) => NextResponse.json({ ok: true, number: formatTicketNumber(number) });

export async function POST(req: Request) {
  // A form on another site may not post here in a visitor's name.
  if (isForeignOrigin(req)) return fail("BAD_REQUEST");

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return fail("BAD_REQUEST");
  }

  // Bots that fill every field get the answer a person would, and nothing is stored.
  if (isHoneypotFilled(body)) return done(0);

  let user: Awaited<ReturnType<typeof getRequestClient>>["user"] = null;
  try {
    ({ user } = await getRequestClient(req));
  } catch (err) {
    console.error("[support] caller lookup failed:", err);
    return fail("DB_ERR");
  }

  const checked = validateSupportRequest(body, user?.email);
  if (!checked.ok) return fail("BAD_REQUEST");
  const { ticket } = checked;

  try {
    const ip = getClientIp(req.headers);
    const ipHash = hashIp(ip);

    const limit = await enforceIpRateLimit({ routeKey: "support", max: RATE_LIMIT_MAX, windowMs: HOUR_MS, ipHash });
    if (!limit.ok) return fail("RATE_LIMITED");

    const db = getServiceClient();

    // A retry of a request that already went through (the answer was lost on
    // the way back) gets the same number. Looked up before the captcha, whose
    // token can be spent only once.
    if (ticket.clientRequestId) {
      const existing = await db
        .from("support_tickets")
        .select("number")
        .eq("client_request_id", ticket.clientRequestId)
        .maybeSingle();
      if (existing.error) {
        console.error("[support] lookup failed:", existing.error.message);
        return fail("DB_ERR");
      }
      if (existing.data) return done((existing.data as { number: number }).number);
    }

    // No session: prove a person is sending this. A signed-in caller (the iOS
    // app's bearer token, or the site's session cookie) is already known.
    if (!user) {
      const token = (body as { turnstile_token?: unknown }).turnstile_token;
      const captcha = await verifyTurnstile(typeof token === "string" ? token : "", ip);
      if (!captcha.ok) return fail("CAPTCHA");
    }

    const { data, error } = await db.rpc("support_ticket_submit", {
      p_user_id: user?.id ?? null,
      p_email: ticket.email,
      p_name: ticket.name,
      p_category: ticket.category,
      p_message: ticket.message,
      p_locale: ticket.locale,
      p_source: ticket.source,
      p_page_url: ticket.pageUrl,
      p_app_version: ticket.appVersion,
      p_os_version: ticket.osVersion,
      p_device: ticket.device,
      p_user_agent: req.headers.get("user-agent")?.slice(0, 500) ?? null,
      p_ip_hash: ipHash,
      p_client_request_id: ticket.clientRequestId,
    });
    const number = typeof data === "number" || typeof data === "string" ? Number(data) : NaN;
    if (error || !Number.isFinite(number)) {
      console.error("[support] insert failed:", error?.message ?? "no ticket number returned");
      return fail("DB_ERR");
    }
    return done(number);
  } catch (err) {
    console.error("[support] unexpected error:", err);
    return fail("DB_ERR");
  }
}
