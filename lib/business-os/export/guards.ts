import { TIMEZONE } from "./constants";

const INSTANT = /^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}Z$/;
export const MAX_RANGE_DAYS = 366;
export const MAX_PAGE_SIZE = 500;
const DAY_MS = 86_400_000;

export type Resync = { drop_cursor: true; endpoint: string; reuse_original_from_to: boolean };

export class GuardError extends Error {
  constructor(
    readonly status: 400 | 403 | 410 | 422,
    readonly code: string,
    readonly retryable: boolean,
    message: string,
    readonly resync?: Resync,
  ) {
    super(message);
  }
}

export interface IntervalQuery {
  from: string;
  to: string;
  snapshotId: string | null;
}

export function readInstant(value: string | null, name: string, required: boolean): string | null {
  if (!value) {
    if (required) throw new GuardError(400, "missing_required_parameter", false, `Missing ${name}.`);
    return null;
  }
  if (!INSTANT.test(value) || Number.isNaN(Date.parse(value))) {
    throw new GuardError(400, "malformed_parameter", false, `${name} must be a UTC instant.`);
  }
  return value;
}

export function assertRange(from: string, to: string): void {
  if (from >= to) throw new GuardError(422, "invalid_interval", false, "from must be before to.");
  if (Date.parse(to) - Date.parse(from) > MAX_RANGE_DAYS * DAY_MS) {
    throw new GuardError(422, "interval_too_large", false, "The interval exceeds 366 days.");
  }
}

/** Physics reports sales when the customer pays; no other basis exists here. */
function assertBasis(value: string | null): void {
  if (!value || value === "purchase") return;
  if (value === "settled_cash" || value === "earned_management" || value === "sms_legacy") {
    throw new GuardError(422, "unsupported_basis", false, `${value} is not supported.`);
  }
  throw new GuardError(400, "malformed_parameter", false, "basis is not a known value.");
}

function assertTimezone(value: string | null): void {
  if (!value || value === TIMEZONE) return;
  throw new GuardError(422, "unknown_timezone", false, "Only Europe/London is available.");
}

function assertCurrency(value: string | null): void {
  if (!value || value === "GBP") return;
  throw new GuardError(400, "malformed_parameter", false, "reporting currency must be GBP.");
}

export function readPageLimit(value: string | null): number {
  if (!value) return 100;
  if (!/^[1-9][0-9]*$/.test(value)) {
    throw new GuardError(400, "malformed_parameter", false, "limit must be a positive integer.");
  }
  const limit = Number(value);
  if (limit > MAX_PAGE_SIZE) throw new GuardError(422, "page_limit_too_large", false, "limit exceeds 500.");
  return limit;
}

export function readInterval(params: URLSearchParams): IntervalQuery {
  const from = readInstant(params.get("from"), "from", true) as string;
  const to = readInstant(params.get("to"), "to", true) as string;
  assertRange(from, to);
  assertTimezone(params.get("timezone"));
  assertBasis(params.get("basis"));
  assertCurrency(params.get("currency"));
  return { from, to, snapshotId: params.get("snapshot_id") };
}

export function assertEmptyGetBody(body: Uint8Array): void {
  if (body.byteLength > 0) {
    throw new GuardError(400, "unexpected_body", false, "GET requests must have an empty body.");
  }
}
