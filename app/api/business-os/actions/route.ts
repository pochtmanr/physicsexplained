import { handleBusinessOsAction } from "@/lib/business-os/actions/handler";
import { PROJECT_ID } from "@/lib/business-os/export/constants";
import { parseExportKeys, type BosEnvironment } from "@/lib/business-os/export/keys";
import { SupabaseNonceStore } from "@/lib/business-os/export/nonce-store";
import { getServiceClient } from "@/lib/supabase-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const unavailable = () =>
  Response.json({ ok: false, error: "UNCONFIGURED" }, { status: 503, headers: { "cache-control": "private, no-store" } });

// Account actions from Business OS (grant a plan, reset the free quota, delete
// an account). Signed like the finance export, with its own keys in
// BOS_ACTION_KEYS (same JSON shape as BOS_EXPORT_KEYS, never the same secret)
// and BOS_ENVIRONMENT; without them the route answers 503.
export async function POST(request: Request): Promise<Response> {
  const environment = process.env.BOS_ENVIRONMENT as BosEnvironment | undefined;
  if (environment !== "production" && environment !== "staging" && environment !== "test") return unavailable();
  let keys;
  try {
    keys = parseExportKeys(process.env.BOS_ACTION_KEYS);
  } catch {
    return unavailable();
  }
  if (keys.length === 0) return unavailable();
  const db = getServiceClient();
  const limit = Number(process.env.BOS_RATE_LIMIT_PER_MINUTE ?? "60");
  try {
    return await handleBusinessOsAction(request, {
      db,
      keys,
      nonceStore: new SupabaseNonceStore({
        rpc: async (fn, args) => {
          const result = await db.rpc(fn, args);
          return { data: result.data, error: result.error };
        },
      }),
      now: () => new Date(),
      environment,
      projectId: PROJECT_ID,
      testTransport: false,
      rateLimit: Number.isFinite(limit) && limit > 0 ? Math.floor(limit) : 60,
    });
  } catch {
    // The nonce store (database) did not answer.
    return unavailable();
  }
}
