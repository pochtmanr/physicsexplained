import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import play from "@/messages/en/play.json";
import { RelativityLabPlayground } from ".";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
  usePathname: () => "/play/relativity-lab",
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, href }: { children: ReactNode; href: string }) => <a href={href}>{children}</a>,
}));
vi.mock("@/app/[locale]/play/_components/share-buttons", () => ({
  AskAiLink: () => null,
  CopyLinkButton: () => null,
}));

const strings = play["relativity-lab"];

/** A context that accepts every call, so the drawing code really runs. */
function fakeContext() {
  const calls: string[] = [];
  const target: Record<string, unknown> = {
    measureText: () => ({ width: 20 }),
    fillText: (text: string) => calls.push(text),
  };
  const ctx = new Proxy(target, {
    get: (t, key: string) => t[key] ?? (() => undefined),
    set: (t, key: string, value) => ((t[key] = value), true),
  });
  return { ctx: ctx as unknown as CanvasRenderingContext2D, calls };
}

/** A radio by its name; a preset has a second line after it. */
const radio = (name: string) =>
  screen.queryByRole("radio", { name }) ?? screen.getByRole("radio", { name: (n) => n.startsWith(name) });
const slide = (name: string, value: string) => fireEvent.change(screen.getByRole("slider", { name }), { target: { value } });

describe("RelativityLabPlayground", () => {
  let drawn: string[];
  beforeEach(() => {
    window.matchMedia ??= ((query: string) => ({
      matches: false,
      media: query,
      addEventListener() {},
      removeEventListener() {},
    })) as unknown as typeof window.matchMedia;
    const { ctx, calls } = fakeContext();
    drawn = calls;
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(ctx as never);
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(900);
    vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(560);
    render(
      <NextIntlClientProvider
        locale="en"
        messages={{ play }}
        // A missing or malformed string fails the test instead of showing its key.
        onError={(error) => {
          throw error;
        }}
      >
        <RelativityLabPlayground />
      </NextIntlClientProvider>,
    );
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  const check = (preset: { name: string; story: string; source: string }) => {
    fireEvent.click(radio(preset.name));
    expect(screen.getByText(preset.story)).toBeInTheDocument();
    expect(screen.getByText(preset.source)).toBeInTheDocument();
  };

  it("shows every preset of both benches with all its strings, and draws them", () => {
    const { train, orbit, muons, protons, station, airliner } = strings.presets;
    [orbit, train].forEach(check);
    slide(strings.controlsLong.time, "1000");
    expect(drawn).toContain("train's frame");
    expect(drawn).toContain("B, A");
    fireEvent.click(radio(strings.modes.clock));
    [muons, protons, station, airliner].forEach(check);
    slide(strings.controlsLong.time, "500");
    expect(drawn).toContain("up 2 · along 2");
  });

  it("tells the order in each frame, and one time for all under Galileo", () => {
    expect(screen.getByText(strings.status.spacelike)).toBeInTheDocument();
    expect(screen.getByText(strings.orders.bFirst)).toBeInTheDocument();
    fireEvent.click(radio(strings.theories.galileo));
    expect(screen.getByText(strings.status.galileo)).toBeInTheDocument();
    expect(screen.queryByText(strings.orders.bFirst)).toBeNull();
    fireEvent.click(radio(strings.theories.einstein));
    slide(strings.controlsLong.delay, "600");
    expect(screen.getByText(strings.status.timelike)).toBeInTheDocument();
    slide(strings.controlsLong.delay, "480");
    expect(screen.getByText(strings.status.lightlike)).toBeInTheDocument();
    slide(strings.controlsLong.delay, "400");
    expect(screen.getByText(strings.status.spacelikeSame)).toBeInTheDocument();
    slide(strings.controlsLong.beta, "0");
    expect(screen.getByText(strings.small.zero)).toBeInTheDocument();
    slide(strings.controlsLong.separation, "0");
    slide(strings.controlsLong.delay, "0");
    expect(screen.getByText(strings.status.same)).toBeInTheDocument();
  });

  it("keeps the orbit's story under Galileo, and says that the difference is too small to see", () => {
    fireEvent.click(radio(strings.presets.orbit.name));
    expect(screen.getByText(/γ = 1\.000.000.004.94/)).toBeInTheDocument();
    fireEvent.click(radio(strings.theories.galileo));
    expect(screen.getByText(strings.presets.orbit.story)).toBeInTheDocument();
    expect(screen.getByText(strings.sightHint.galileo)).toBeInTheDocument();
    // 480 m · 9.94 × 10⁻⁵ / c, the front flash first.
    expect(screen.getByText(/29\.8 km\/s towards the rear.* by −159 ps\./)).toBeInTheDocument();
  });

  it("lets the arms fall out of step without contraction, from either clock", () => {
    fireEvent.click(radio(strings.modes.clock));
    slide(strings.controlsLong.time, "1000");
    expect(drawn).toContain("up 4 · along 4");
    fireEvent.click(radio(strings.clocks.b));
    fireEvent.click(screen.getByRole("switch", { name: strings.controls.contracted }));
    expect(screen.getByText(strings.status.outOfStep)).toBeInTheDocument();
    expect(drawn).toContain("up 4 · along 3");
    fireEvent.click(screen.getByRole("switch", { name: strings.controls.lying }));
    expect(screen.getByText(strings.status.inStep)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: play.controls.reset }));
    expect(screen.getByRole("switch", { name: strings.controls.contracted })).toBeChecked();
  });

  it("keeps the moment when only the rules change", () => {
    slide(strings.controlsLong.time, "700");
    const read = () => screen.getByRole("slider", { name: strings.controlsLong.time }).getAttribute("aria-valuetext");
    const before = read();
    fireEvent.click(radio(strings.theories.galileo));
    expect(Math.abs(parseFloat(read()!) - parseFloat(before!))).toBeLessThan(0.02);
  });

  it("lets a strike and the time be dragged in the diagram", () => {
    slide(strings.controlsLong.time, "0");
    const canvas = screen.getByRole("img");
    const press = (type: string, clientX: number, clientY: number) =>
      fireEvent(canvas, new MouseEvent(type, { bubbles: true, clientX, clientY }));
    // On this 900 × 560 stage the diagram has its origin at (678, 357) and 0.352 px to a metre; strike A is at (594, 357).
    const value = (name: string) => Number((screen.getByRole("slider", { name }) as HTMLInputElement).value);
    press("pointerdown", 700, 60);
    expect(value(strings.controlsLong.time)).toBeGreaterThan(300);
    press("pointerup", 700, 60);
    press("pointerdown", 594, 357);
    expect(value(strings.controlsLong.separation)).toBe(480);
    press("pointermove", 625, 392);
    expect(value(strings.controlsLong.separation)).toBe(300);
    expect(value(strings.controlsLong.delay)).toBe(200);
    press("pointerup", 625, 392);
    press("pointermove", 500, 300);
    expect(value(strings.controlsLong.separation)).toBe(300);
  });
});
