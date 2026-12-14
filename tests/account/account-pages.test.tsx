import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { composeSnapshot, type RawBilling } from "@/lib/billing/snapshot";
import en from "@/messages/en/dashboard.json";
import he from "@/messages/he/dashboard.json";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }), useParams: () => ({ locale: "en" }) }));
vi.mock("@/i18n/navigation", () => ({
  usePathname: () => "/dashboard/account",
  Link: ({ href, children, locale, ...rest }: { href: string; locale?: string; children: ReactNode }) => (
    <a href={locale ? `/${locale}${href}` : href} {...rest}>
      {children}
    </a>
  ),
}));
vi.mock("@/app/actions/account", () => ({ deleteAllChats: vi.fn(), deleteAccount: vi.fn() }));
vi.mock("@/lib/billing/revolut-client", () => ({ openRevolutCheckout: vi.fn() }));

import { BillingTab } from "@/components/account/billing-tab";
import { ProfileTab } from "@/components/account/profile-tab";

const billing = (over: Partial<RawBilling> = {}) =>
  composeSnapshot({
    plan: "free", status: "active", tokens_allowance: 0, tokens_used: 0, free_questions_used: 1,
    cycle_end: "2099-01-01T00:00:00Z", next_charge_at: null, canceled_at: null, ...over,
  });

const user = { id: "u-1", email: "ada@example.com", provider: "google", joinedAt: "2026-01-02T00:00:00Z" };

function show(node: ReactNode, locale: "en" | "he" = "en") {
  // A missing message throws instead of printing its key.
  render(
    <NextIntlClientProvider locale={locale} timeZone="UTC" messages={{ dashboard: locale === "en" ? en : he }} onError={(e) => { throw e; }}>
      {node}
    </NextIntlClientProvider>,
  );
}

const paid = { plan: "starter", tokens_allowance: 1000, tokens_used: 10 } as const;

afterEach(cleanup);

describe("account page", () => {
  it.each([["en", en], ["he", he]] as const)("has subscription, settings, details and deletes in %s", (locale, m) => {
    show(<ProfileTab user={user} snapshot={billing()} />, locale);
    for (const title of [m.account.subscription, m.account.settings, m.account.details, m.account.danger]) {
      expect(screen.getByRole("heading", { name: title })).toBeTruthy();
    }
    expect(screen.getByRole("link", { name: m.account.plans }).getAttribute("href")).toBe("/dashboard/billing");
    expect(screen.getByRole("link", { name: "עברית" }).getAttribute("href")).toBe("/he/dashboard/account");
  });

  it("still offers the rest when billing cannot be read", () => {
    show(<ProfileTab user={user} snapshot={null} />);
    expect(screen.getByText(en.billing.noData)).toBeTruthy();
    expect(screen.getByRole("button", { name: en.account.deleteAccount })).toBeTruthy();
  });

  it("offers to cancel a paid plan, but not one bought through Apple", () => {
    show(<ProfileTab user={user} snapshot={billing(paid)} />);
    expect(screen.getByRole("button", { name: en.billing.cancel })).toBeTruthy();
    cleanup();
    show(<ProfileTab user={user} snapshot={billing({ ...paid, provider: "apple" })} />);
    expect(screen.queryByRole("button", { name: en.billing.cancel })).toBeNull();
    expect(screen.getByText(en.billing.appleTitle)).toBeTruthy();
  });
});

describe("billing page", () => {
  it("shows plan, payments and plans", () => {
    show(<BillingTab snapshot={billing()} orders={[]} />);
    for (const name of [en.billing.subscription, en.billing.payments, en.billing.changePlan]) {
      expect(screen.getByRole("heading", { name })).toBeTruthy();
    }
  });

  it("keeps plans and receipts away from an Apple subscription", () => {
    show(<BillingTab snapshot={billing({ ...paid, provider: "apple" })} orders={[]} />);
    expect(screen.queryByRole("heading", { name: en.billing.changePlan })).toBeNull();
  });
});
