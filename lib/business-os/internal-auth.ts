import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

// Bearer check shared by the read endpoints under app/api/internal/business-os.
// Business OS sends `Authorization: Bearer <BOS_ACCOUNTS_TOKEN>`; without that
// env var every route is off (503). Returns a response to send back when the
// request may not continue, otherwise null.

const digest = (value: string) => new Uint8Array(createHash("sha256").update(value).digest());

function authorized(req: Request, token: string): boolean {
  const header = req.headers.get("authorization") ?? "";
  if (!header.startsWith("Bearer ")) return false;
  return timingSafeEqual(digest(header.slice("Bearer ".length)), digest(token));
}

export function rejectInternalRequest(req: Request): NextResponse | null {
  const token = process.env.BOS_ACCOUNTS_TOKEN?.trim();
  if (!token) return NextResponse.json({ error: "UNCONFIGURED" }, { status: 503 });
  if (!authorized(req, token)) return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
  return null;
}
