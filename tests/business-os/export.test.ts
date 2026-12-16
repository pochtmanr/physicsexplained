// @vitest-environment node
import { readFileSync } from "node:fs";
import path from "node:path";
import Ajv from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { describe, expect, it } from "vitest";
import { contentHash } from "@/lib/business-os/export/canonical";
import { handleBusinessOs, type BosDeps } from "@/lib/business-os/export/handler";
import { EMPTY_BODY_SHA256, MemoryNonceStore, canonicalString, signHmac } from "@/lib/business-os/export/hmac";
import { londonDays } from "@/lib/business-os/export/shape";
import type { ExportStore, LedgerRow, SubscriptionFacts } from "@/lib/business-os/export/store";

// The schemas and signing vectors are copies of
// /Volumes/RomanSSD/simnetiqcom/contracts/business-os/v1 (schemas/, hmac/vectors.json).
const contract = (name: string) =>
  JSON.parse(readFileSync(path.join(__dirname, "contract", name), "utf8"));
const responses = contract("responses.json");
const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
ajv.addSchema(contract("common.json"));
ajv.addSchema(responses);

function expectValid(def: string, body: unknown) {
  const validate = ajv.compile({ $ref: `${responses.$id}#/$defs/${def}` });
  const ok = validate(body);
  expect(ok ? [] : validate.errors).toEqual([]);
}

const KEY = { keyId: "bos_test_physics", secret: "test-secret", projectId: "physics", environment: "test", status: "active" } as const;
const NOW = new Date("2026-12-09T12:00:00Z");
const MONTH = "from=2026-12-01T00:00:00Z&to=2027-01-01T00:00:00Z";

function row(sequence: number, over: Partial<LedgerRow> = {}): LedgerRow {
  return {
    change_sequence: String(sequence),
    record_id: `revolut-order:order-${sequence}`,
    revision: 1,
    record_type: "sale",
    status: "posted",
    order_id: `order-${sequence}`,
    external_order_id: `rev-${sequence}`,
    subscriber_ref: `sub-${sequence}`,
    plan: "starter",
    amount_cents: 600,
    currency: "USD",
    occurred_at: "2026-12-05T10:00:00Z",
    recorded_at: "2026-12-05T10:00:01Z",
    ...over,
  };
}

const FACTS: SubscriptionFacts = {
  accounts: [
    { plan: "starter", provider: "revolut", status: "active", accounts: 2 },
    { plan: "pro", provider: "apple", status: "active", accounts: 1 },
    { plan: "pro", provider: "revolut", status: "canceled", accounts: 1 },
    { plan: "starter", provider: "revolut", status: "past_due", accounts: 1 },
    { plan: "pro", provider: "manual", status: "active", accounts: 2 },
  ],
  prices: { starter: { amount_cents: 600, currency: "USD" }, pro: { amount_cents: 2000, currency: "USD" } },
};

function deps(rows: LedgerRow[], over: Partial<BosDeps> = {}): BosDeps {
  const store: ExportStore = {
    highWatermark: async () => (rows.length ? rows[rows.length - 1].change_sequence : "1"),
    ledger: async (watermark) => rows.filter((item) => BigInt(item.change_sequence) <= BigInt(watermark)),
    subscriptions: async () => FACTS,
  };
  return {
    store,
    nonceStore: new MemoryNonceStore(),
    keys: [{ ...KEY }],
    now: () => NOW,
    environment: "test",
    projectId: "physics",
    testTransport: true,
    rateLimit: 60,
    ...over,
  };
}

let nonceCounter = 0;
function signed(target: string, key: { keyId: string; secret: string } = KEY, nonce?: string): Request {
  const timestamp = String(Math.floor(NOW.getTime() / 1000));
  const useNonce = nonce ?? `nonce-physics-${String(++nonceCounter).padStart(6, "0")}`;
  const signature = signHmac(
    key.secret,
    canonicalString({ method: "GET", requestTarget: target, timestamp, nonce: useNonce, bodySha256: EMPTY_BODY_SHA256 }),
  );
  return new Request(`http://localhost${target}`, {
    headers: {
      "x-bos-key-id": key.keyId,
      "x-bos-timestamp": timestamp,
      "x-bos-nonce": useNonce,
      "x-bos-signature": signature,
    },
  });
}

async function get(route: string, d: BosDeps) {
  const response = await handleBusinessOs(signed(`/api/business-os/v1/${route}`), d);
  return { status: response.status, body: await response.json() };
}

describe("signing", () => {
  it("matches the contract's signature vectors", () => {
    for (const vector of contract("hmac-vectors.json").vectors) {
      expect(signHmac(vector.secret_utf8, vector.canonical_utf8), vector.id).toBe(vector.signature_hex);
    }
  });

  it("refuses unsigned, replayed and foreign-project requests", async () => {
    const d = deps([]);
    const bare = await handleBusinessOs(new Request("http://localhost/api/business-os/v1/health"), d);
    expect(bare.status).toBe(403);
    expect((await bare.json()).error.code).toBe("missing_auth_headers");

    const target = "/api/business-os/v1/health";
    expect((await handleBusinessOs(signed(target, KEY, "nonce-replay-000001"), d)).status).toBe(200);
    const replay = await handleBusinessOs(signed(target, KEY, "nonce-replay-000001"), d);
    expect((await replay.json()).error.code).toBe("nonce_replayed");

    const foreign = deps([], { keys: [{ ...KEY, projectId: "doppler" }] });
    expect((await get("health", foreign)).body.error.code).toBe("project_mismatch");

    const wrongSecret = await handleBusinessOs(signed(target, { ...KEY, secret: "other" }), d);
    expect((await wrongSecret.json()).error.code).toBe("invalid_signature");
  });

  it("is off without keys and unknown routes are 404", async () => {
    expect((await get("health", deps([], { keys: [] }))).status).toBe(503);
    expect((await get("finance/unknown", deps([]))).status).toBe(404);
  });
});

describe("every route answers in the contract's shape", () => {
  const rows = [
    row(2),
    row(3, { plan: "pro", amount_cents: 2000, occurred_at: "2026-12-06T10:00:00Z" }),
    // Order 4 was paid, then refunded.
    row(4, { occurred_at: "2026-12-07T10:00:00Z" }),
    row(5, { record_id: "revolut-refund:order-4", record_type: "refund", order_id: "order-4", occurred_at: "2026-12-08T10:00:00Z" }),
    // Order 6 was paid, then voided: it must not count.
    row(6, { occurred_at: "2026-12-08T11:00:00Z" }),
    row(7, { record_id: "revolut-order:order-6", order_id: "order-6", revision: 2, status: "void", occurred_at: "2026-12-08T11:00:00Z" }),
  ];
  const cases: Array<[string, string]> = [
    ["capabilities", "capabilities"],
    ["health", "health"],
    [`overview?${MONTH}&basis=purchase`, "overview"],
    [`finance/summary?${MONTH}&basis=purchase&currency=GBP&timezone=Europe%2FLondon`, "financeSummary"],
    [`finance/daily?${MONTH}&basis=purchase`, "financeDaily"],
    ["finance/records?limit=100", "recordsPage"],
    [`finance/balances?${MONTH}&as_of=2026-12-09T12:00:00Z`, "financeBalances"],
    [`finance/reconciliation?${MONTH}`, "financeReconciliation"],
    [`subscriptions/summary?${MONTH}`, "subscriptionsSummary"],
    [`operations/daily?${MONTH}`, "operationsDaily"],
    [`analytics/report?provider=ga4&report=ga4_overview_daily&${MONTH}`, "analyticsReport"],
  ];
  for (const [route, def] of cases) {
    it(route.split("?")[0], async () => {
      const { status, body } = await get(route, deps(rows));
      expect(status).toBe(200);
      expect(body.project_id).toBe("physics");
      expectValid(def, body);
    });
  }

  it("an empty ledger is still valid everywhere", async () => {
    for (const [route, def] of cases) {
      const { status, body } = await get(route, deps([]));
      expect(status, route).toBe(200);
      expectValid(def, body);
    }
    const page = (await get("finance/records", deps([]))).body;
    expect(page.high_watermark).toBe("1");
    expect(page.records).toEqual([]);
  });

  it("counts sales and refunds in the currency charged and leaves GBP unknown", async () => {
    const { body } = await get(`finance/summary?${MONTH}`, deps(rows));
    const usd = body.native_currency_subtotals[0];
    expect(usd.currency).toBe("USD");
    // 6.00 + 20.00 + 6.00 (order 4); the voided order 6 is left out.
    expect(usd.metrics.gross_customer_sales.amount).toBe("32.00");
    expect(usd.metrics.refunded_principal.amount).toBe("6.00");
    expect(usd.metrics.store_and_processor_fees.amount).toBeNull();
    expect(body.metrics.gross_customer_sales).toMatchObject({ amount: null, reason: "missing_fx_evidence" });
    expect(body.coverage.missing).toContain("apple_app_store_sales");
  });

  it("reports a measured zero when nothing was sold", async () => {
    const { body } = await get(`finance/summary?${MONTH}`, deps([]));
    expect(body.metrics.gross_customer_sales).toMatchObject({ amount: "0.00", quality: "actual" });
    expect(body.metrics.sales_tax.amount).toBeNull();
    expect(body.native_currency_subtotals).toEqual([]);
  });

  it("counts subscriptions and prices only the web ones", async () => {
    const { body } = await get(`subscriptions/summary?${MONTH}`, deps(rows));
    expect(body.metrics.active_contracts.value).toBe(3);
    // Active plus cancelled-but-still-paid; past due has no access. A plan granted
    // from Business OS (manual) gives access but is no contract and no MRR.
    expect(body.metrics.paid_access_accounts.value).toBe(6);
    expect(body.metrics.mrr).toMatchObject({ amount: "12.00", currency: "USD", quality: "estimated" });
  });

  it("counts a subscriber's first payment as a new contract", async () => {
    const renewals = [row(2), row(3, { subscriber_ref: "sub-2", occurred_at: "2026-12-06T10:00:00Z" })];
    const { body } = await get(`operations/daily?${MONTH}`, deps(renewals));
    const count = (date: string) => body.buckets.find((bucket: { date: string }) => bucket.date === date).flows[0].count;
    expect(count("2026-12-05")).toBe(1);
    expect(count("2026-12-06")).toBe(0);
    // The period runs past the data cutoff: it stops at today, which carries the stocks.
    const last = body.buckets[body.buckets.length - 1];
    expect(last.date).toBe("2026-12-09");
    expect(last.stocks.map((stock: { name: string }) => stock.name)).toEqual(["paid_access_accounts", "active_contracts"]);
  });
});

describe("records", () => {
  const rows = [row(2), row(3), row(4)];

  it("hashes each record the way the contract does and sends no personal data", async () => {
    const { body } = await get("finance/records", deps(rows));
    for (const record of body.records) expect(contentHash(record)).toBe(record.content_hash);
    expect(JSON.stringify(body)).not.toMatch(/@|user_id/);
  });

  it("pages to the cutoff, then picks up only what is new", async () => {
    const d = deps(rows);
    const first = (await get("finance/records?limit=2", d)).body;
    expect(first.records.map((record: { change_sequence: string }) => record.change_sequence)).toEqual(["2", "3"]);
    expect(first.page.has_more).toBe(true);

    const second = (await get(`finance/records?limit=2&cursor=${first.page.next_cursor}`, d)).body;
    expect(second.records.map((record: { change_sequence: string }) => record.change_sequence)).toEqual(["4"]);
    expect(second.snapshot_id).toBe(first.snapshot_id);
    expect(second.page.next_cursor).toBeNull();

    rows.push(row(5));
    const next = (await get(`finance/records?limit=2&cursor=${second.page.next_sync_checkpoint}`, d)).body;
    expect(next.records.map((record: { change_sequence: string }) => record.change_sequence)).toEqual(["5"]);
    expectValid("recordsPage", next);
  });

  it("rejects a cursor used with another query or after it expires", async () => {
    const d = deps(rows);
    const first = (await get("finance/records?limit=1", d)).body;
    const other = await get(`finance/records?limit=1&from=2026-12-01T00:00:00Z&cursor=${first.page.next_cursor}`, d);
    expect(other.body.error.code).toBe("cursor_query_mismatch");
    const later = deps(rows, { now: () => new Date(NOW.getTime() + 25 * 3600_000) });
    const timestamp = String(Math.floor(later.now().getTime() / 1000));
    const target = `/api/business-os/v1/finance/records?limit=1&cursor=${first.page.next_cursor}`;
    const signature = signHmac(
      KEY.secret,
      canonicalString({ method: "GET", requestTarget: target, timestamp, nonce: "nonce-expired-000001", bodySha256: EMPTY_BODY_SHA256 }),
    );
    const expired = await handleBusinessOs(
      new Request(`http://localhost${target}`, {
        headers: { "x-bos-key-id": KEY.keyId, "x-bos-timestamp": timestamp, "x-bos-nonce": "nonce-expired-000001", "x-bos-signature": signature },
      }),
      later,
    );
    expect(expired.status).toBe(410);
    expect((await expired.json()).error.resync.drop_cursor).toBe(true);
  });
});

describe("London days", () => {
  it("follows the clock change", () => {
    const days = londonDays("2026-03-28T00:00:00Z", "2026-03-30T23:00:00Z", "2026-12-09T12:00:00Z");
    expect(days.map((day) => [day.date, day.from, day.to, day.partial])).toEqual([
      ["2026-03-28", "2026-03-28T00:00:00Z", "2026-03-29T00:00:00Z", false],
      // 23 hours: clocks go forward.
      ["2026-03-29", "2026-03-29T00:00:00Z", "2026-03-29T23:00:00Z", false],
      ["2026-03-30", "2026-03-29T23:00:00Z", "2026-03-30T23:00:00Z", false],
    ]);
  });

  it("marks the days the request or the data only partly covers", () => {
    const days = londonDays("2026-12-08T06:00:00Z", "2026-12-12T00:00:00Z", "2026-12-09T12:00:00Z");
    expect(days.map((day) => [day.date, day.partial, day.coveredFrom, day.coveredTo])).toEqual([
      ["2026-12-08", true, "2026-12-08T06:00:00Z", "2026-12-09T00:00:00Z"],
      ["2026-12-09", true, "2026-12-09T00:00:00Z", "2026-12-09T12:00:00Z"],
    ]);
  });
});
