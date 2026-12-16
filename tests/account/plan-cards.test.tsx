import { afterEach, describe, it, expect } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { PlanCards } from "@/components/account/plan-cards";
import type { PlanId } from "@/lib/billing/plans";
import dashboard from "@/messages/en/dashboard.json";

function renderCards(currentPlan: PlanId, hideFree = false) {
  return render(
    <NextIntlClientProvider locale="en" messages={{ dashboard }}>
      <PlanCards currentPlan={currentPlan} onSelect={() => {}} hideFree={hideFree} />
    </NextIntlClientProvider>,
  );
}

afterEach(cleanup);

describe("PlanCards", () => {
  it("offers a free reader one paid plan, Pro at $6", () => {
    renderCards("free");
    expect(screen.getAllByRole("listitem", { current: true })).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Upgrade to Pro" })).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(screen.getByText("$6")).toBeInTheDocument();
    expect(screen.queryByText("$20")).toBeNull();
    expect(screen.queryByText(/legacy/i)).toBeNull();
  });

  it("shows no token counts and no number of questions on a paid plan", () => {
    renderCards("free", true);
    expect(screen.queryByText(/token/i)).toBeNull();
    expect(screen.queryByText(/question/i)).toBeNull();
  });

  it("offers nothing to a reader already on Pro", () => {
    renderCards("starter");
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    expect(screen.queryByText("$20")).toBeNull();
  });

  it("shows the old plan to its subscriber by name, with no upgrade offer", () => {
    renderCards("pro");
    expect(screen.getByText("Pro (legacy)")).toBeInTheDocument();
    expect(screen.getByText("$20")).toBeInTheDocument();
    expect(screen.getByText("No longer offered")).toBeInTheDocument();
    // No switch either: it would replace the larger plan at once.
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    expect(screen.queryByText("Recommended")).toBeNull();
  });
});
