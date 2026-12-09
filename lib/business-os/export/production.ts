import "server-only";
import { getServiceClient } from "@/lib/supabase-server";
import { PROJECT_ID } from "./constants";
import type { BosDeps } from "./handler";
import { parseExportKeys, type BosEnvironment } from "./keys";
import { SupabaseNonceStore } from "./nonce-store";
import { SupabaseExportStore } from "./store";

function environmentFrom(value: string | undefined): BosEnvironment {
  if (value === "production" || value === "staging" || value === "test") return value;
  throw new Error("BOS_ENVIRONMENT is not set");
}

/** Reads BOS_ENVIRONMENT, BOS_EXPORT_KEYS and BOS_RATE_LIMIT_PER_MINUTE. Throws when the export is not configured. */
export function productionDeps(): BosDeps {
  const limit = Number(process.env.BOS_RATE_LIMIT_PER_MINUTE ?? "60");
  const db = getServiceClient();
  return {
    store: new SupabaseExportStore(db),
    nonceStore: new SupabaseNonceStore({
      rpc: async (fn, args) => {
        const result = await db.rpc(fn, args);
        return { data: result.data, error: result.error };
      },
    }),
    keys: parseExportKeys(process.env.BOS_EXPORT_KEYS),
    now: () => new Date(),
    environment: environmentFrom(process.env.BOS_ENVIRONMENT),
    projectId: PROJECT_ID,
    testTransport: false,
    rateLimit: Number.isFinite(limit) && limit > 0 ? Math.floor(limit) : 60,
  };
}
