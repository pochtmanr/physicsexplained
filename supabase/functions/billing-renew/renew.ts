// One renewal, with every outside effect behind a port, so the order of the
// steps can be tested (tests/billing/renew.test.ts). No Deno or Node imports:
// index.ts runs this in the edge function, vitest runs it in the repo.
//
// The rule this file exists for (audit L1): the renewal is written to
// billing_orders BEFORE Revolut is asked for an order. The row is stored under
// its reference, `renew:<user>:<due date>`, in revolut_order_id, and gets the
// real order id once Revolut answers. If that last write is lost, the payment
// webhook still finds the row by the reference (adoptRenewalOrder in
// lib/billing/db-port.ts). The unique index on revolut_order_id also makes the
// reference a lock: one period can be recorded, and so charged, only once.

export interface DueRow {
  user_id: string;
  plan: string;
  revolut_token: string | null;
  /** The due date this run read. */
  next_charge_at: string;
}

export interface RemoteOrder {
  id: string;
  token: string;
}

export interface RenewPorts {
  /** Move next_charge_at from the due date read to `nextAtIso`. False when another run got there first. */
  claim(row: DueRow, nextAtIso: string): Promise<boolean>;
  /** Insert the pending order under its reference. "exists" when this period is already recorded. Throws on any other error. */
  recordPending(ref: string, row: DueRow, amountCents: number): Promise<"recorded" | "exists">;
  /** Ask Revolut for the order that charges the saved method. Throws when refused. */
  createOrder(amountCents: number, ref: string, token: string): Promise<RemoteOrder>;
  /** Replace the reference with the real order id. Throws on error. */
  attachOrderId(ref: string, order: RemoteOrder): Promise<void>;
  markOrderFailed(ref: string): Promise<void>;
  /** Status past_due, with next_charge_at back at `dueAt`. */
  markPastDue(userId: string, dueAt: string): Promise<void>;
  /** Put next_charge_at back at `dueAt` and change nothing else, so the next run tries again. */
  releaseClaim(userId: string, dueAt: string): Promise<void>;
}

export interface RenewResult {
  userId: string;
  outcome: "charged" | "skipped" | "failed";
  note?: string;
}

/** One reference per user and billing period. Also what the webhook reads to tell a renewal from a checkout. */
export function renewalRef(userId: string, dueAt: string): string {
  return `renew:${userId}:${dueAt.slice(0, 10)}`;
}

export async function renewOne(
  row: DueRow,
  amountCents: number | undefined,
  nextAtIso: string,
  ports: RenewPorts,
): Promise<RenewResult> {
  const userId = row.user_id;
  const dueAt = row.next_charge_at;

  if (typeof amountCents !== "number") {
    return { userId, outcome: "failed", note: `unknown_plan:${row.plan}` };
  }

  // No saved card: no renewal can land, so the 48 hour grace has nothing to
  // wait for. The paid period is over; the account is past due now and the
  // user pays again through checkout, which saves a card.
  if (!row.revolut_token) {
    await ports.markPastDue(userId, dueAt);
    return { userId, outcome: "failed", note: "no_saved_card" };
  }

  if (!(await ports.claim(row, nextAtIso))) {
    return { userId, outcome: "skipped", note: "already_claimed" };
  }

  const ref = renewalRef(userId, dueAt);
  let recorded: "recorded" | "exists";
  try {
    recorded = await ports.recordPending(ref, row, amountCents);
  } catch (e) {
    // Nothing was charged. Leave the row due for the next run.
    await ports.releaseClaim(userId, dueAt);
    return { userId, outcome: "failed", note: `record_failed: ${(e as Error).message}` };
  }
  if (recorded === "exists") {
    return { userId, outcome: "skipped", note: "already_recorded" };
  }

  let order: RemoteOrder;
  try {
    order = await ports.createOrder(amountCents, ref, row.revolut_token);
  } catch (e) {
    // If Revolut did take the order after all (a timeout on our side), its
    // webhook finds the failed row by reference and activates the plan.
    await ports.markOrderFailed(ref).catch(() => {});
    await ports.markPastDue(userId, dueAt);
    return { userId, outcome: "failed", note: (e as Error).message };
  }

  try {
    await ports.attachOrderId(ref, order);
  } catch {
    // The order exists and may be paid. Not a failed renewal: the webhook
    // adopts the row by its reference.
    return { userId, outcome: "charged", note: "order_id_not_attached" };
  }
  return { userId, outcome: "charged" };
}
