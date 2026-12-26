import { NextResponse } from "next/server";
import { getSsrClient } from "@/lib/supabase-server";
import { safeNextPath } from "@/lib/auth/safe-next";
import { locales, defaultLocale } from "@/i18n/config";
import { welcomePath } from "@/lib/profile/survey";
import { needsWelcome } from "@/lib/profile/survey-store";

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
  // A reader who has not seen the welcome flow goes there first, then on to `next`.
  let welcome: string | null = null;
  if (code) {
    const db = await getSsrClient();
    const { error } = await db.auth.exchangeCodeForSession(code);
    if (error) {
      console.error("[auth] code exchange failed", error.message);
      failed = true;
    } else if (await needsWelcome(db)) {
      welcome = welcomePath(next, locales, defaultLocale);
    }
  } else {
    console.error("[auth] callback without a code", url.searchParams.get("error_code") ?? url.searchParams.get("error"));
  }
  return NextResponse.redirect(new URL(failed ? signInPath(next) : (welcome ?? next), url.origin));
}
