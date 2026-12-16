import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ComponentProps } from "react";
import { UsageMeter } from "@/components/account/usage-meter";
import dashboard from "@/messages/en/dashboard.json";

function renderMeter(snapshot: ComponentProps<typeof UsageMeter>["snapshot"]) {
  return render(
    <NextIntlClientProvider locale="en" messages={{ dashboard }}>
      <UsageMeter snapshot={snapshot} />
    </NextIntlClientProvider>,
  );
}

describe("UsageMeter", () => {
  it("renders free plan as questions remaining", () => {
    renderMeter({
      plan: { id: "free", label: "Free", priceCents: 0, currency: "USD", tokensAllowance: 0, freeQuestions: 3, blurb: "" },
      status: "active", provider: "revolut",
      tokensUsed: 0, tokensAllowance: 0, tokensRemaining: 0,
      freeQuestionsUsed: 2, questionsRemaining: 1,
      percentUsed: 67,
      cycleEnd: "2026-05-23T00:00:00Z", nextChargeAt: null, canceledAt: null, appleExpiresAt: null,
    });
    expect(screen.getByText(/2 \/ 3 questions used/i)).toBeInTheDocument();
  });

  it("renders a paid plan as a share of the allowance, with no raw counts", () => {
    renderMeter({
      plan: { id: "pro", label: "Pro", priceCents: 3500, currency: "USD", tokensAllowance: 4_000_000, freeQuestions: 0, blurb: "" },
      status: "active", provider: "revolut",
      tokensUsed: 1_000_000, tokensAllowance: 4_000_000, tokensRemaining: 3_000_000,
      freeQuestionsUsed: 0, questionsRemaining: null,
      percentUsed: 25,
      cycleEnd: "2026-05-23T00:00:00Z", nextChargeAt: "2026-05-23T00:00:00Z", canceledAt: null, appleExpiresAt: null,
    });
    expect(screen.getByText("Monthly allowance used")).toBeInTheDocument();
    expect(screen.getByText("25%")).toBeInTheDocument();
    expect(screen.queryByText(/token/i)).toBeNull();
    expect(screen.queryByText(/questions left/i)).toBeNull();
    expect(screen.queryByText(/1M|4M/)).toBeNull();
  });
});
