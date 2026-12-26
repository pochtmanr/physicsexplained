import { NextResponse } from "next/server";
import { getSsrClient } from "@/lib/supabase-server";
import { safeNextPath } from "@/lib/auth/safe-next";
import { locales, defaultLocale } from "@/i18n/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** The sign-in page in the language of the page the reader was heading to. */
function signInPath(next: string): string {
  const first = next.split(/[/?#]/)[1] ?? "";
  const locale = (locales as readonly string[]).includes(first) ? first : defaultLocale;
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  return `${prefix}/sign-in?error=1&next=${encodeURIComponent(next)}`;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const next = safeNextPath(url.searchParams.get("next"), url.origin);

  // No code: the reader cancelled at the provider, or the provider refused.
  let failed = !code;
  if (code) {
    const db = await getSsrClient();
    const { error } = await db.auth.exchangeCodeForSession(code);
    if (error) {
      console.error("[auth] code exchange failed", error.message);
      failed = true;
    }
  } else {
    console.error("[auth] callback without a code", url.searchParams.get("error_code") ?? url.searchParams.get("error"));
  }
  return NextResponse.redirect(new URL(failed ? signInPath(next) : next, url.origin));
}
