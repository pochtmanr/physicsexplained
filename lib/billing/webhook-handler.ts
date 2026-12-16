import type { PlanId } from "./plans";

export type WebhookEventType = "ORDER_COMPLETED" | "ORDER_FAILED" | "ORDER_CANCELLED" | "UNKNOWN";

export interface WebhookEvent {
  type: WebhookEventType;
  orderId: string;
  externalRef: string;
  payload: {
    customer_id?: string;
    payment_method_token?: string;
  };
}

export interface DbPort {
  getOrder(orderId: string): Promise<{ user_id: string; plan: PlanId; state: string } | null>;
  updateOrderState(orderId: string, state: "completed" | "failed" | "refunded"): Promise<void>;
  activatePlan(args: {
    userId: string;
    plan: PlanId;
    revolutCustomerId?: string;
    revolutToken?: string;
  }): Promise<void>;
  markPastDue(userId: string): Promise<void>;
  /**
   * billing-renew records a renewal under its `renew:<user>:<date>` reference
   * before Revolut has given the order an id. Give the row stored under `ref`
   * the real `orderId` and return it; null when there is no such row.
   */
  adoptRenewalOrder(ref: string, orderId: string): Promise<{ user_id: string; plan: PlanId; state: string } | null>;
}

export async function applyWebhookEvent(event: WebhookEvent, db: DbPort): Promise<void> {
  let order = await db.getOrder(event.orderId);
  // A renewal whose order id never reached billing_orders (the write after
  // the charge was lost) is still there under its reference.
  if (!order && isRenewalRef(event.externalRef)) {
    order = await db.adoptRenewalOrder(event.externalRef, event.orderId);
  }
  if (!order) return;

  if (event.type === "ORDER_COMPLETED") {
    if (order.state === "completed") return;
    // Plan first, order second. Both calls throw on a database error, so the
    // caller answers 5xx and the provider retries. In this order a retry after
    // a half-finished run re-activates (harmless); the other way round the
    // order would read "completed" and the customer would never get the plan.
    await db.activatePlan({
      userId: order.user_id,
      plan: order.plan,
      revolutCustomerId: event.payload.customer_id,
      revolutToken: event.payload.payment_method_token,
    });
    await db.updateOrderState(event.orderId, "completed");
    return;
  }

  if (event.type === "ORDER_FAILED" || event.type === "ORDER_CANCELLED") {
    // Success wins: if the order already settled as completed, never flip
    // it to failed / past_due (guards against out-of-order or replayed
    // FAILED/CANCELLED events arriving after a COMPLETED).
    if (order.state === "completed") return;
    if (order.state === "failed") return;
    await db.updateOrderState(event.orderId, "failed");
    // Only a failed renewal puts the account past due. A first checkout that
    // fails or is abandoned changes nothing: the user keeps whatever plan
    // they had, including the free one.
    if (isRenewalRef(event.externalRef)) await db.markPastDue(order.user_id);
  }
}

/** Renewal orders are created by billing-renew with a `renew:<user>:<date>` reference. */
export function isRenewalRef(externalRef: string): boolean {
  return externalRef.startsWith("renew:");
}

export function parseRevolutEvent(raw: unknown): WebhookEvent | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  const typeStr = String(r.event ?? "");
  const order = (r.order_id ?? (r.order as Record<string, unknown> | undefined)?.id) as string | undefined;
  if (!order) return null;
  const orderObj = (r.order as Record<string, unknown> | undefined) ?? {};
  const externalRef = String((orderObj.merchant_order_ext_ref ?? r.merchant_order_ext_ref) ?? "");
  const type: WebhookEventType =
    typeStr === "ORDER_COMPLETED" ? "ORDER_COMPLETED"
    : typeStr === "ORDER_FAILED" ? "ORDER_FAILED"
    : typeStr === "ORDER_CANCELLED" ? "ORDER_CANCELLED"
    : "UNKNOWN";
  const pm = orderObj.payment_method as Record<string, unknown> | undefined;
  return {
    type,
    orderId: order,
    externalRef,
    payload: {
      customer_id: (orderObj.customer_id as string | undefined) ?? (r.customer_id as string | undefined),
      payment_method_token: pm?.id as string | undefined,
    },
  };
}
