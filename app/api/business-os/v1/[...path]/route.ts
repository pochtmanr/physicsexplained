import { handleBusinessOs } from "@/lib/business-os/export/handler";
import { productionDeps } from "@/lib/business-os/export/production";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Signed, read-only finance export for Business OS, the company's internal
// dashboard. Every request carries an HMAC signature made with a key from
// BOS_EXPORT_KEYS; without BOS_ENVIRONMENT and that variable the export is off.
// Contract: /Volumes/RomanSSD/simnetiqcom/contracts/business-os/v1.
export async function GET(request: Request): Promise<Response> {
  try {
    return await handleBusinessOs(request, productionDeps());
  } catch {
    return Response.json(
      { error: { code: "temporary_unavailable", message: "The export is temporarily unavailable.", retryable: true } },
      { status: 503, headers: { "cache-control": "private, no-store" } },
    );
  }
}
