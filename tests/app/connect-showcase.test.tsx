import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import enCommon from "@/messages/en/common.json";
import heCommon from "@/messages/he/common.json";
import enScenes from "@/messages/en/scenes.json";
import heScenes from "@/messages/he/scenes.json";

vi.mock("server-only", () => ({}));

import { ConnectionCheck } from "@/components/connect/connection-check";
import { projectileRange, RangeExplorer } from "@/components/connect/range-explorer";
import { solveEquation } from "@/lib/mcp/solve";
import { exampleCards } from "@/lib/mcp/examples";

const messages = { en: { common: enCommon, ...enScenes }, he: { common: heCommon, ...heScenes } };
const show = (node: ReactNode, locale: "en" | "he" = "en") =>
  render(
    <NextIntlClientProvider locale={locale} messages={messages[locale] as never}>
      {node}
    </NextIntlClientProvider>,
  );
const json = (body: object, status = 200) => new Response(JSON.stringify(body), { status });

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("the calculation on /connect", () => {
  it("gives what solve_equation gives", () => {
    for (const [v0, deg] of [[20, 45], [5, 10], [40, 80]]) {
      const solved = solveEquation("projectile-range", "R", { v0, theta: (deg * Math.PI) / 180 });
      expect(solved.ok).toBe(true);
      if (solved.ok) expect(projectileRange(v0, deg)).toBeCloseTo(solved.value, 6);
    }
  });

  it.each(["en", "he"] as const)("moves with its labelled sliders (%s)", (locale) => {
    show(<RangeExplorer />, locale);
    const words = messages[locale].common.pages.connect.showcase.calculation;
    expect(screen.getByText("40.79 m")).toBeTruthy();
    fireEvent.change(screen.getByLabelText(words.angle), { target: { value: "0" } });
    expect(screen.getByText("0.00 m")).toBeTruthy();
    fireEvent.change(screen.getByLabelText(words.speed), { target: { value: "40" } });
    fireEvent.change(screen.getByLabelText(words.angle), { target: { value: "45" } });
    expect(screen.getByText("163.15 m")).toBeTruthy();
  });
});

describe("the connection check", () => {
  const words = enCommon.pages.connect.check;

  it("counts the tools the server lists", async () => {
    const fetch = vi.fn(async (_url: string, init: RequestInit) =>
      json({ result: JSON.parse(String(init.body)).method === "tools/list" ? { tools: [{}, {}, {}] } : { serverInfo: {} } }),
    );
    vi.stubGlobal("fetch", fetch);
    show(<ConnectionCheck />);
    fireEvent.click(screen.getByRole("button", { name: words.button }));
    await waitFor(() => expect(screen.getByRole("status").textContent).toContain("3 tools"));
    expect(fetch.mock.calls.map((c) => c[0])).toEqual(["/api/mcp", "/api/mcp"]);
  });

  it.each([
    ["an error status", () => json({}, 503)],
    ["no tools", () => json({ result: { tools: [] } })],
    ["a page that is not JSON", () => new Response("<html>")],
  ])("says so when the server answers with %s", async (_what, reply) => {
    vi.stubGlobal("fetch", vi.fn(async () => reply()));
    show(<ConnectionCheck />);
    fireEvent.click(screen.getByRole("button", { name: words.button }));
    await waitFor(() => expect(screen.getByRole("status").textContent).toBe(words.failed));
  });

  it("never claims to know what is installed", () => {
    show(<ConnectionCheck />);
    expect(screen.getByText(words.limits)).toBeTruthy();
  });
});

describe("the showcase", () => {
  it("has the examples it prints", () => {
    for (const locale of ["en", "he"] as const) {
      const ids = exampleCards(locale).map((e) => e.id);
      expect(ids).toEqual(expect.arrayContaining(["projectile", "lesson"]));
    }
  });
});
