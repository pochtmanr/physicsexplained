// Validation for POST /api/support. Pure: no database, no request, so the
// rules can be tested on their own. The wire format is snake_case because the
// iOS app and Business OS are written against the same names.

export const SUPPORT_CATEGORIES = ["billing", "account", "app_problem", "content_error", "ask_tutor", "other"] as const;
export type SupportCategory = (typeof SUPPORT_CATEGORIES)[number];

export const SUPPORT_SOURCES = ["web", "ios"] as const;
export type SupportSource = (typeof SUPPORT_SOURCES)[number];

export const SUPPORT_MESSAGE_MIN = 10;
export const SUPPORT_MESSAGE_MAX = 5000;

/** A ticket ready to store: trimmed, within the table's limits. */
export interface SupportTicketInput {
  category: SupportCategory;
  email: string;
  name: string | null;
  message: string;
  locale: string | null;
  source: SupportSource;
  pageUrl: string | null;
  appVersion: string | null;
  osVersion: string | null;
  device: string | null;
  clientRequestId: string | null;
}

export type SupportValidation = { ok: true; ticket: SupportTicketInput } | { ok: false };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const LOCALE_RE = /^[A-Za-z]{2,3}([-_][A-Za-z0-9]{2,8})*$/;

const INVALID: SupportValidation = { ok: false };

/** A trimmed string; "" for a missing value; null when the value is not a string. */
function text(value: unknown): string | null {
  if (value === undefined || value === null) return "";
  return typeof value === "string" ? value.trim() : null;
}

/** Technical details never fail a ticket: too long is cut, not a string is dropped. */
function detail(value: unknown, max: number): string | null {
  const s = text(value);
  return s ? s.slice(0, max) : null;
}

/** A page address: kept only when it is an http(s) URL, so no `javascript:` link is ever stored. */
function pageAddress(value: unknown, max: number): string | null {
  const s = detail(value, max);
  if (!s) return null;
  try {
    const { protocol } = new URL(s);
    return protocol === "https:" || protocol === "http:" ? s : null;
  } catch {
    return null;
  }
}

/** True when the hidden `website` field was filled in, which only a bot does. */
export function isHoneypotFilled(body: unknown): boolean {
  if (typeof body !== "object" || body === null) return false;
  const value = (body as Record<string, unknown>).website;
  return typeof value === "string" && value.trim() !== "";
}

/**
 * Checks a request body. `accountEmail` is the signed-in caller's email, used
 * when the email field is empty; anonymous callers must send one.
 */
export function validateSupportRequest(body: unknown, accountEmail?: string | null): SupportValidation {
  if (typeof body !== "object" || body === null || Array.isArray(body)) return INVALID;
  const b = body as Record<string, unknown>;

  const category = text(b.category) as SupportCategory | null;
  if (!category || !SUPPORT_CATEGORIES.includes(category)) return INVALID;

  const source = text(b.source) as SupportSource | null;
  if (!source || !SUPPORT_SOURCES.includes(source)) return INVALID;

  const message = text(b.message);
  if (message === null || message.length < SUPPORT_MESSAGE_MIN || message.length > SUPPORT_MESSAGE_MAX) return INVALID;

  const sent = text(b.email);
  if (sent === null) return INVALID;
  const email = sent || (accountEmail ?? "").trim();
  if (!EMAIL_RE.test(email) || email.length > 320) return INVALID;

  const name = text(b.name);
  if (name === null || name.length > 200) return INVALID;

  const requestId = text(b.client_request_id);
  if (requestId === null || (requestId !== "" && !UUID_RE.test(requestId))) return INVALID;

  const locale = detail(b.locale, 10);

  return {
    ok: true,
    ticket: {
      category,
      email,
      name: name || null,
      message,
      locale: locale && LOCALE_RE.test(locale) ? locale : null,
      source,
      pageUrl: pageAddress(b.page_url, 500),
      appVersion: detail(b.app_version, 80),
      osVersion: detail(b.os_version, 80),
      device: detail(b.device, 80),
      clientRequestId: requestId ? requestId.toLowerCase() : null,
    },
  };
}

/** A ticket number as readers see it: 123 → "PX-000123". */
export function formatTicketNumber(number: number | string): string {
  return `PX-${String(number).padStart(6, "0")}`;
}
