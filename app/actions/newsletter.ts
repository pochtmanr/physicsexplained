"use server";

import { headers } from "next/headers";
import { getServerSupabase } from "@/lib/supabase/server";
import { enforceIpRateLimit, getClientIp } from "@/lib/rate-limit";

/** `code` names the outcome; the form translates it (common.footer.newsletter*). */
export interface NewsletterResult {
  ok: boolean;
  code: "success" | "invalid" | "rateLimited" | "error";
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function subscribeToNewsletter(
  _prevState: NewsletterResult | null,
  formData: FormData,
): Promise<NewsletterResult> {
  const email = String(formData.get("email") ?? "").trim();

  if (!EMAIL_RE.test(email) || email.length > 320) {
    return { ok: false, code: "invalid" };
  }

  const limit = await enforceIpRateLimit({
    routeKey: "newsletter",
    max: 5,
    windowMs: 60 * 60 * 1000,
    ip: getClientIp(await headers()),
  });
  if (!limit.ok) {
    return { ok: false, code: "rateLimited" };
  }

  const supabase = getServerSupabase();

  const { error } = await supabase
    .from("newsletter_subscribers")
    .insert({ email });

  if (error) {
    // 23505 = unique_violation on email
    if (error.code === "23505") {
      return { ok: true, code: "success" };
    }
    console.error("[newsletter] insert failed:", error);
    return { ok: false, code: "error" };
  }

  return { ok: true, code: "success" };
}
