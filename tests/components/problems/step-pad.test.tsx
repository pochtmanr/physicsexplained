import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import common from "@/messages/en/common.json";

vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children, ...rest }: { href: string; children: ReactNode }) => (
    <a href={href} {...rest}>{children}</a>
  ),
}));
vi.mock("next/navigation", () => ({ usePathname: () => "/classical-mechanics/t/problems/p1" }));

import { StepPad, type ClientProblemStrings } from "@/components/problems/step-pad";
import type { ClientProblem } from "@/lib/problems/answer";

const PROBLEM: ClientProblem = {
  id: "p1",
  finalAnswerStepId: "T",
  steps: [
    { id: "approach", varName: "approach", units: "", kind: "choice", sigFigs: 3, variables: [] },
    { id: "omega", varName: "omega", units: "rad/s", kind: "formula", sigFigs: 3, variables: ["g", "L"] },
    { id: "T", varName: "T", units: "s", kind: "numeric", sigFigs: 3, variables: ["L", "g"] },
  ],
};
const STRINGS: ClientProblemStrings = {
  walkthrough: "The whole solution.",
  steps: {
    approach: {
      prompt: "Which expression is the angular frequency?",
      choices: [
        { id: "a", text: "√(L / g)" }, { id: "b", text: "√(g / L)" },
        { id: "c", text: "2π√(L / g)" }, { id: "d", text: "√(k / m)" },
      ],
    },
    omega: { prompt: "Write a formula for the angular frequency.", hint: "Longer is slower." },
    T: { prompt: "Find the period." },
  },
};

type Reply = { status?: number; body: object };
let replies: Reply[];
let fetchSpy: ReturnType<typeof vi.fn>;
const sent = (call = 0) => JSON.parse(fetchSpy.mock.calls[call][1].body);

function renderPad() {
  return render(
    <NextIntlClientProvider locale="en" messages={{ common }}>
      <StepPad problem={PROBLEM} strings={STRINGS} />
    </NextIntlClientProvider>,
  );
}
const steps = () => screen.getAllByRole("listitem");
const check = (step: HTMLElement) => fireEvent.click(within(step).getByRole("button", { name: "Check" }));

/** A Map-backed Storage: this Node build ships its own `localStorage`, unset. */
function memoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() { return map.size; },
    clear: () => map.clear(),
    getItem: (k) => map.get(k) ?? null,
    key: (i) => [...map.keys()][i] ?? null,
    removeItem: (k) => { map.delete(k); },
    setItem: (k, v) => { map.set(k, String(v)); },
  };
}

beforeEach(() => {
  vi.stubGlobal("localStorage", memoryStorage());
  replies = [];
  fetchSpy = vi.fn(async () => {
    const reply = replies.shift() ?? { body: {} };
    const status = reply.status ?? 200;
    return { ok: status < 400, status, json: async () => reply.body } as Response;
  });
  vi.stubGlobal("fetch", fetchSpy);
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("StepPad", () => {
  it("opens the first step only, and says what the later ones wait for", () => {
    renderPad();
    const [first, second, third] = steps();
    expect(first).toHaveAttribute("aria-current", "step");
    expect(within(first).getByRole("radiogroup", { name: "Choose one answer" })).toBeInTheDocument();
    expect(second).toHaveAttribute("aria-disabled", "true");
    expect(within(second).getByText("Finish step 1 first.")).toBeInTheDocument();
    expect(within(third).queryByRole("textbox")).toBeNull();
    expect(screen.getByRole("meter", { name: "0 of 3 steps done" })).toBeInTheDocument();
  });

  it("picks an option with the arrow and number keys, keeping one tab stop", () => {
    renderPad();
    const radios = within(steps()[0]).getAllByRole("radio");
    expect(radios.map((r) => r.tabIndex)).toEqual([0, -1, -1, -1]);
    fireEvent.keyDown(radios[0], { key: "ArrowDown" });
    expect(radios[1]).toHaveAttribute("aria-checked", "true");
    expect(radios[1]).toHaveFocus();
    fireEvent.keyDown(radios[1], { key: "4" });
    expect(radios[3]).toHaveAttribute("aria-checked", "true");
    expect(radios.map((r) => r.tabIndex)).toEqual([-1, -1, -1, 0]);
  });

  it("checks a choice, then opens the next step and moves focus to its box", async () => {
    replies.push({ body: { verify: { ok: true }, answer: { kind: "choice", choiceId: "b" } } });
    renderPad();
    fireEvent.click(within(steps()[0]).getByRole("radio", { name: /Option B/ }));
    check(steps()[0]);
    await waitFor(() => expect(within(steps()[0]).getByText("Correct")).toBeInTheDocument());
    expect(sent()).toEqual({ stepId: "approach", choiceId: "b", locale: "en" });
    const box = within(steps()[1]).getByRole("textbox");
    await waitFor(() => expect(box).toHaveFocus());
    expect(screen.getByText("Step 1 is correct.")).toHaveAttribute("aria-live", "polite");
    expect(screen.getByRole("meter", { name: "1 of 3 steps done" })).toBeInTheDocument();
  });

  it("strikes a wrong option, shows its reason, and lets the learner try another", async () => {
    replies.push({ body: { verify: { ok: false }, why: "That is upside down." } });
    renderPad();
    fireEvent.click(within(steps()[0]).getByRole("radio", { name: /Option A/ }));
    check(steps()[0]);
    expect(await within(steps()[0]).findByRole("alert")).toHaveTextContent("That is upside down.");
    expect(steps()[1]).toHaveAttribute("aria-disabled", "true");
    expect(within(steps()[0]).getByRole("button", { name: "Check" })).toBeEnabled();
  });

  it("does not call a rate limit, a server fault or unreadable input a wrong answer", async () => {
    replies.push({ status: 429, body: { error: "RATE_LIMITED" } });
    replies.push({ status: 500, body: {} });
    replies.push({ body: { verify: { ok: false, errorCode: "unknown_symbol", unknownSymbol: "x" } } });
    renderPad();
    const first = steps()[0];
    fireEvent.click(within(first).getByRole("radio", { name: /Option B/ }));
    check(first);
    expect(await within(first).findByRole("alert")).toHaveTextContent("Too many checks");
    check(first);
    await waitFor(() => expect(within(first).getByRole("alert")).toHaveTextContent("Something went wrong on our side"));
    check(first);
    await waitFor(() => expect(within(first).getByRole("alert")).toHaveTextContent("does not know “x”"));
    expect(within(first).queryByText(/does not match|not the one/)).toBeNull();
  });

  it("offers formula keys that type at the caret, and a labelled box", async () => {
    window.localStorage.setItem("physics:problem:p1", JSON.stringify({
      v: 1, steps: { approach: { status: "correct", value: "b", answer: { kind: "choice", choiceId: "b" }, rejected: [] } },
    }));
    renderPad();
    const second = await waitFor(() => {
      expect(steps()[1]).toHaveAttribute("aria-current", "step");
      return steps()[1];
    });
    const box = within(second).getByRole("textbox", { name: /Your formula for/ });
    expect(box).toHaveAttribute("dir", "ltr");
    const keys = within(second).getByRole("group", { name: "Formula keys" });
    fireEvent.click(within(keys).getByRole("button", { name: "√" }));
    expect(box).toHaveValue("sqrt()");
    expect(within(second).getByText(/You can use: g, L/)).toBeInTheDocument();
  });

  it("does not send an empty answer", () => {
    window.localStorage.setItem("physics:problem:p1", JSON.stringify({
      v: 1, steps: { approach: { status: "correct", value: "b", rejected: [] } },
    }));
    renderPad();
    const box = within(steps()[1]).getByRole("textbox");
    fireEvent.keyDown(box, { key: "Enter" });
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(within(steps()[1]).getByRole("alert")).toHaveTextContent("Type an answer first.");
  });

  it("reveals a step, asks whether the learner had it, and saves that", async () => {
    replies.push({ body: { reveal: { kind: "choice", choiceId: "b" }, attemptId: "att-1" } });
    renderPad();
    fireEvent.click(within(steps()[0]).getByRole("button", { name: "Show me" }));
    const group = await within(steps()[0]).findByRole("group", { name: "Did you have it?" });
    expect(sent()).toEqual({ stepId: "approach", action: "reveal", locale: "en" });
    expect(within(steps()[0]).getByText("Shown")).toBeInTheDocument();
    expect(steps()[1]).toHaveAttribute("aria-current", "step");
    await waitFor(() => expect(within(group).getByRole("button", { name: "Yes" })).toHaveFocus());
    fireEvent.click(within(group).getByRole("button", { name: "Partly" }));
    expect(within(group).getByRole("button", { name: "Partly" })).toHaveAttribute("aria-pressed", "true");
    await waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(2));
    expect(sent(1)).toEqual({ stepId: "approach", action: "rate", attemptId: "att-1", selfRating: "partly", locale: "en" });
  });

  it("restores finished steps after a reload, and starts over on request", async () => {
    window.localStorage.setItem("physics:problem:p1", JSON.stringify({
      v: 1,
      steps: {
        approach: { status: "correct", value: "b", answer: { kind: "choice", choiceId: "b" }, rejected: [] },
        omega: { status: "skipped", value: "", answer: { kind: "formula", tex: "\\\\sqrt{\\\\frac{g}{L}}" }, rejected: [] },
        T: { status: "active", value: "2.2", rejected: [] },
      },
    }));
    renderPad();
    await waitFor(() => expect(screen.getByRole("meter", { name: "2 of 3 steps done" })).toBeInTheDocument());
    expect(within(steps()[2]).getByRole("textbox")).toHaveValue("2.2");
    expect(within(steps()[2]).getByText("s")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Start over" }));
    expect(screen.getByRole("meter", { name: "0 of 3 steps done" })).toBeInTheDocument();
    expect(steps()[1]).toHaveAttribute("aria-disabled", "true");
  });
});
