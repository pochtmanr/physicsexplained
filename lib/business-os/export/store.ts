import type { SupabaseClient } from "@supabase/supabase-js";

/** One row of public.bos_finance_records (migration 0019). */
export interface LedgerRow {
  change_sequence: string;
  record_id: string;
  revision: number;
  record_type: "sale" | "refund";
  status: "posted" | "void";
  order_id: string;
  external_order_id: string;
  subscriber_ref: string;
  plan: string;
  amount_cents: number;
  currency: string;
  occurred_at: string;
  recorded_at: string;
}

export interface PaidAccounts {
  plan: string;
  provider: string;
  status: string;
  accounts: number;
}

export interface SubscriptionFacts {
  accounts: PaidAccounts[];
  prices: Record<string, { amount_cents: number; currency: string }>;
}

export interface ExportStore {
  /** Highest change sequence written so far; "1" while the ledger is empty. */
  highWatermark(): Promise<string>;
  /** Every revision up to the watermark, in sequence order. */
  ledger(watermark: string): Promise<LedgerRow[]>;
  subscriptions(): Promise<SubscriptionFacts>;
}

const PAGE = 1000;

/** Whole-second UTC instant, the only time format the contract accepts. */
export function instant(value: string | Date): string {
  return new Date(value).toISOString().replace(/\.\d{3}Z$/, "Z");
}

export class SupabaseExportStore implements ExportStore {
  constructor(private readonly db: SupabaseClient) {}

  async highWatermark(): Promise<string> {
    const { data, error } = await this.db
      .from("bos_finance_records")
      .select("change_sequence")
      .order("change_sequence", { ascending: false })
      .limit(1);
    if (error) throw new Error("ledger_unavailable");
    return data.length > 0 ? String(data[0].change_sequence) : "1";
  }

  async ledger(watermark: string): Promise<LedgerRow[]> {
    const rows: LedgerRow[] = [];
    for (let offset = 0; ; offset += PAGE) {
      const { data, error } = await this.db
        .from("bos_finance_records")
        .select("*")
        .lte("change_sequence", watermark)
        .order("change_sequence", { ascending: true })
        .range(offset, offset + PAGE - 1);
      if (error) throw new Error("ledger_unavailable");
      for (const row of data) {
        rows.push({
          ...(row as LedgerRow),
          change_sequence: String(row.change_sequence),
          occurred_at: instant(row.occurred_at),
          recorded_at: instant(row.recorded_at),
        });
      }
      if (data.length < PAGE) return rows;
    }
  }

  async subscriptions(): Promise<SubscriptionFacts> {
    const { data, error } = await this.db.rpc("bos_export_subscriptions");
    if (error || !data) throw new Error("subscriptions_unavailable");
    return data as SubscriptionFacts;
  }
}
