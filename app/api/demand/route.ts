import { NextResponse } from "next/server";
import { locales } from "@/i18n/config";
import { isForeignOrigin } from "@/lib/auth/same-origin";
import { enforceIpRateLimit, getClientIp, hashIp } from "@/lib/rate-limit";
import { getServiceClient } from "@/lib/supabase-server";
import { verifyTurnstile } from "@/lib/turnstile";

export const dynamic = "force-dynamic";

// First-party content demand: a 404 hit, a page shown in English in place of a
// translation, or a "Request this topic" request. Stored in
// content_demand_events (migration 0024) with a hashed IP; Business OS reads
// the totals. Body (JSON):
//   kind      "404" | "locale_fallback" | "request"
//   path      the page the visitor was on
//   target    what is missing: a site path; defaults to `path`
//   locale    the page's locale
//   referrer  the previous page on this site, if any
//   email     requests only, optional: to be told when the topic is out
//   token     requests only: the Turnstile response

type Kind = "404" | "locale_fallback" | "request";
const KINDS: readonly Kind[] = ["404", "locale_fallback", "request"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HOUR_MS = 60 * 60 * 1000;
const LIMITS: Record<Kind, number> = { "404": 60, locale_fallback: 60, request: 10 };

const str = (value: unknown) => (typeof value === "string" ? value.trim() : "");

/** A site path without query, fragment or locale prefix; null if not one. */
function sitePath(value: unknown): string | null {
  const raw = str(value);
  if (!raw.startsWith("/") || raw.startsWith("//")) return null;
  let p = raw.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  const first = p.split("/")[1];
  if ((locales as readonly string[]).includes(first)) p = p.slice(first.length + 1) || "/";
  // Only URL-safe path characters: no backslash (a browser reads "/\\host" as another site), spaces or markup.
  return p.length <= 300 && /^\/([A-Za-z0-9_.%~-]+(\/[A-Za-z0-9_.%~-]+)*)?$/.test(p) ? p : null;
}

/** The path of a same-site referrer URL, else null. */
function referrerPath(value: unknown, req: Request): string | null {
  try {
    const url = new URL(str(value));
    return url.host === new URL(req.url).host || url.host === req.headers.get("host") ? sitePath(url.pathname) : null;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  if (isForeignOrigin(req)) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  }

  const kind = str(body.kind) as Kind;
  const path = sitePath(body.path);
  const target = body.target === undefined ? path : sitePath(body.target);
  const locale = str(body.locale);
  const email = kind === "request" ? str(body.email) : "";
  if (!KINDS.includes(kind) || !path || !target) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  if (locale && !(locales as readonly string[]).includes(locale)) {
    return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  }
  if (email && (!EMAIL_RE.test(email) || email.length > 320)) {
    return NextResponse.json({ error: "BAD_EMAIL" }, { status: 400 });
  }

  const ip = getClientIp(req.headers);
  if (kind === "request" && !(await verifyTurnstile(str(body.token), ip)).ok) {
    return NextResponse.json({ error: "CAPTCHA" }, { status: 400 });
  }
  const ipHash = hashIp(ip);
  const limit = await enforceIpRateLimit({ routeKey: `demand:${kind}`, max: LIMITS[kind], windowMs: HOUR_MS, ipHash });
  if (!limit.ok) return NextResponse.json({ error: "RATE_LIMITED" }, { status: 429 });

  const { error } = await getServiceClient().rpc("content_demand_record", {
    p_kind: kind,
    p_path: path,
    p_target: target,
    p_locale: locale || null,
    p_referrer_path: referrerPath(body.referrer, req),
    p_email: email || null,
    p_ip_hash: ipHash,
  });
  if (error) {
    console.error("[demand] record failed:", error.message);
    return NextResponse.json({ error: "UNAVAILABLE" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
