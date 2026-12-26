import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { composeSnapshot, keepsBillingAtApple, type RawBilling } from "@/lib/billing/snapshot";
import en from "@/messages/en/dashboard.json";
import he from "@/messages/he/dashboard.json";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }), useParams: () => ({ locale: "en" }) }));
vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children, ...rest }: { href: string; children: ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));
vi.mock("@/app/actions/account", () => ({ deleteAllChats: vi.fn(), deleteAccount: vi.fn() }));
vi.mock("@/app/actions/profile", () => ({ saveSurveyAnswers: vi.fn(), clearSurveyAnswers: vi.fn() }));
vi.mock("@/lib/billing/revolut-client", () => ({ openRevolutCheckout: vi.fn() }));

import { BillingTab } from "@/components/account/billing-tab";
import { ProfileTab } from "@/components/account/profile-tab";
import { EMPTY_SURVEY, type Survey } from "@/lib/profile/survey";

const BRANCHES = ["classical-mechanics", "quantum"];
const answers: Survey = { ...EMPTY_SURVEY, role: "teacher", branches: ["quantum"], goals: ["teaching"], country: "IL" };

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
    show(<ProfileTab user={user} survey={EMPTY_SURVEY} branches={BRANCHES} snapshot={billing()} />, locale);
    for (const title of [m.account.subscription, m.account.settings, m.account.details, m.account.danger]) {
      expect(screen.getByRole("heading", { name: title })).toBeTruthy();
    }
    expect(screen.getByRole("link", { name: m.account.plans }).getAttribute("href")).toBe("/dashboard/billing");
  });

  it.each([["en", en], ["he", he]] as const)("shows the profile answers and opens their form in %s", (locale, m) => {
    show(<ProfileTab user={user} survey={answers} branches={BRANCHES} snapshot={billing()} />, locale);
    expect(screen.getByRole("heading", { name: m.aboutYou.title })).toBeTruthy();
    expect(screen.getByText(m.survey.role.options.teacher)).toBeTruthy();
    expect(screen.getByText(m.survey.branches.names.quantum)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: m.aboutYou.edit }));
    expect(screen.getByRole("dialog", { name: m.aboutYou.title })).toBeTruthy();
    expect(screen.getByRole("button", { name: m.survey.role.options.teacher }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByRole("button", { name: m.aboutYou.clear })).toBeTruthy();
  });

  it("invites a reader with no answers to give them", () => {
    show(<ProfileTab user={user} survey={EMPTY_SURVEY} branches={BRANCHES} snapshot={billing()} />);
    expect(screen.getByText(en.aboutYou.empty)).toBeTruthy();
    expect(screen.getByRole("button", { name: en.aboutYou.add })).toBeTruthy();
  });

  it("still offers the rest when billing cannot be read", () => {
    show(<ProfileTab user={user} survey={EMPTY_SURVEY} branches={BRANCHES} snapshot={null} />);
    expect(screen.getByText(en.billing.noData)).toBeTruthy();
    expect(screen.getByRole("button", { name: en.account.deleteAccount })).toBeTruthy();
  });

  it("offers to cancel a paid plan, but not one bought through Apple", () => {
    show(<ProfileTab user={user} survey={EMPTY_SURVEY} branches={BRANCHES} snapshot={billing(paid)} />);
    expect(screen.getByRole("button", { name: en.billing.cancel })).toBeTruthy();
    cleanup();
    show(<ProfileTab user={user} survey={EMPTY_SURVEY} branches={BRANCHES} snapshot={billing({ ...paid, provider: "apple" })} />);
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

// Deleting the account cannot cancel an App Store subscription: only the
// subscriber can, in iOS Settings. The dialog has to say so before the delete,
// because the action ends in a redirect (audit L6).
describe("delete account: App Store subscription warning", () => {
  const openDialog = (snapshot: ReturnType<typeof billing> | null, locale: "en" | "he" = "en") => {
    show(<ProfileTab user={user} survey={EMPTY_SURVEY} branches={BRANCHES} snapshot={snapshot} />, locale);
    const m = locale === "en" ? en : he;
    fireEvent.click(screen.getByRole("button", { name: m.account.deleteAccount }));
  };

  it.each([["en", en], ["he", he]] as const)("warns when Apple still bills the plan, in %s", (locale, m) => {
    openDialog(billing({ ...paid, provider: "apple" }), locale);
    expect(screen.getByText(m.account.deleteAccountPoints.applePlan)).toBeTruthy();
    // The usual promise would be false here.
    expect(screen.queryByText(m.account.deleteAccountPoints.plan)).toBeNull();
  });

  it("keeps the usual text for a web plan and for the free plan", () => {
    openDialog(billing(paid));
    expect(screen.getByText(en.account.deleteAccountPoints.plan)).toBeTruthy();
    expect(screen.queryByText(en.account.deleteAccountPoints.applePlan)).toBeNull();
    cleanup();
    openDialog(billing());
    expect(screen.queryByText(en.account.deleteAccountPoints.applePlan)).toBeNull();
    cleanup();
    openDialog(null);
    expect(screen.queryByText(en.account.deleteAccountPoints.applePlan)).toBeNull();
  });

  it("does not warn once the Apple plan is cancelled or has lapsed to free", () => {
    openDialog(billing({ ...paid, provider: "apple", status: "canceled" }));
    expect(screen.queryByText(en.account.deleteAccountPoints.applePlan)).toBeNull();
    cleanup();
    openDialog(billing({ provider: "apple" }));
    expect(screen.queryByText(en.account.deleteAccountPoints.applePlan)).toBeNull();
  });
});

describe("keepsBillingAtApple", () => {
  it("is true only for a paid Apple plan that will renew", () => {
    expect(keepsBillingAtApple(billing({ ...paid, provider: "apple" }))).toBe(true);
    // Billing retry: Apple is still trying to charge.
    expect(keepsBillingAtApple(billing({ ...paid, provider: "apple", status: "past_due" }))).toBe(true);
    expect(keepsBillingAtApple(billing({ ...paid, provider: "apple", status: "canceled" }))).toBe(false);
    expect(keepsBillingAtApple(billing({ provider: "apple" }))).toBe(false);
    expect(keepsBillingAtApple(billing(paid))).toBe(false);
    expect(keepsBillingAtApple(billing({ ...paid, provider: "manual" }))).toBe(false);
    expect(keepsBillingAtApple(null)).toBe(false);
  });
});
