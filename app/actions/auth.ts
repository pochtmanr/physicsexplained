"use server";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { getSsrClient } from "@/lib/supabase-server";
import { safeNextPath } from "@/lib/auth/safe-next";
import { SITE } from "@/lib/seo/config";

/**
 * Origin the auth provider sends the browser back to. The request's Origin
 * header is caller-controlled, so production always uses the configured site
 * URL; the header is honoured only in development (localhost, LAN devices).
 */
async function callbackOrigin(): Promise<string> {
  const site = new URL(SITE.baseUrl).origin;
  if (process.env.NODE_ENV === "production") return site;
  return (await headers()).get("origin") ?? site;
}

export async function signInWithEmail(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const origin = await callbackOrigin();
  const next = safeNextPath(String(formData.get("next") ?? "/"), origin);
  // Cloudflare Turnstile token. Supabase Auth verifies it server-side when
  // CAPTCHA is enabled in the dashboard; harmless (ignored) until then.
  const captchaToken = String(formData.get("cf-turnstile-response") ?? "") || undefined;
  if (!email) return { error: "Email required" };

  const db = await getSsrClient();
  const { error } = await db.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
      captchaToken,
    },
  });
  if (error) return { error: error.message };
  return { ok: true };
}

const OAUTH_PROVIDERS = ["apple", "google"] as const;
export type OAuthProvider = (typeof OAUTH_PROVIDERS)[number];

/**
 * Starts a provider sign-in and sends the browser to the provider. Returns
 * `{ error: true }` when it could not start; the reason is logged here and
 * never sent to the client.
 */
export async function signInWithProvider(provider: OAuthProvider, rawNext: string) {
  // A server action is a public endpoint: the argument is not trusted.
  if (!OAUTH_PROVIDERS.includes(provider)) return { error: true as const };
  const db = await getSsrClient();
  const origin = await callbackOrigin();
  const next = safeNextPath(rawNext, origin);
  const { data, error } = await db.auth.signInWithOAuth({
    provider,
    options: { redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}` },
  });
  if (error || !data?.url) {
    console.error("[auth] sign-in start failed", provider, error?.message);
    return { error: true as const };
  }
  redirect(data.url);
}

export async function signOut() {
  const db = await getSsrClient();
  await db.auth.signOut();
  redirect("/");
}
