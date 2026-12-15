import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import dashboard from "@/messages/en/dashboard.json";
import common from "@/messages/en/common.json";
import type { BillingSnapshot } from "@/lib/billing/snapshot";
import { PLANS } from "@/lib/billing/plans";

// The sign-out action is server-only; the card only needs to render its button.
vi.mock("@/app/actions/auth", () => ({ signOut: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import { ProfileCard } from "@/components/dashboard/profile-card";
import { planNoteOf } from "@/components/dashboard/profile-facts";

function show(over: Partial<React.ComponentProps<typeof ProfileCard>> = {}) {
  render(
    <NextIntlClientProvider locale="en" messages={{ dashboard, common }}>
      <ProfileCard
        tag="Your space"
        title="Welcome back, Ada"
        displayName="Ada Lovelace"
        ownAvatarUrl={null}
        avatarId="own"
        coverId="signal"
        planLabel="Pro"
        planNote="Renews 14 January"
        memberSince="December 2026"
        provider="google"
        {...over}
      />
    </NextIntlClientProvider>,
  );
}

const valueOf = (label: string) => screen.getByText(label).nextElementSibling?.textContent;

afterEach(cleanup);

describe("ProfileCard", () => {
  it("lists when they joined, their plan and how they sign in", () => {
    show();
    expect(valueOf("Joined")).toBe("December 2026");
    expect(valueOf("Plan")).toBe("ProRenews 14 January");
    expect(valueOf("Signed in with")).toBe("Google");
  });

  it("leaves out Joined when the date is unknown", () => {
    show({ memberSince: null });
    expect(screen.queryByText("Joined")).toBeNull();
    expect(screen.getAllByRole("term")).toHaveLength(2);
  });

  it("names a provider it has no words for", () => {
    show({ provider: "github" });
    expect(valueOf("Signed in with")).toBe("Github");
  });

  it("keeps a name on the buttons when their text is hidden", () => {
    show();
    expect(screen.getByRole("button", { name: "Edit" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Settings" })).toBeTruthy();
  });
});

describe("planNoteOf", () => {
  const t = (key: "renews" | "ends", { date }: { date: string }) => `${key} ${date}`;
  const date = (iso: string) => iso.slice(0, 10);
  const snap = (over: Partial<BillingSnapshot>): BillingSnapshot =>
    ({
      plan: PLANS.pro,
      status: "active",
      cycleEnd: "2027-01-31T00:00:00Z",
      nextChargeAt: "2027-01-14T00:00:00Z",
      appleExpiresAt: null,
      ...over,
    }) as BillingSnapshot;

  it("says nothing on the free plan or with no snapshot", () => {
    expect(planNoteOf(snap({ plan: PLANS.free }), t, date)).toBeNull();
    expect(planNoteOf(null, t, date)).toBeNull();
  });

  it("gives the renewal date of an active plan", () => {
    expect(planNoteOf(snap({}), t, date)).toBe("renews 2027-01-14");
  });

  it("gives the end of the cycle for a cancelled plan", () => {
    expect(planNoteOf(snap({ status: "canceled" }), t, date)).toBe("ends 2027-01-31");
  });

  it("falls back to the Apple expiry date", () => {
    expect(planNoteOf(snap({ nextChargeAt: null, appleExpiresAt: "2027-02-01T00:00:00Z" }), t, date)).toBe(
      "renews 2027-02-01",
    );
  });
});
