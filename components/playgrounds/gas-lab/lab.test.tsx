import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import play from "@/messages/en/play.json";
import { GasLabPlayground } from ".";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
  usePathname: () => "/play/gas-lab",
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, href }: { children: ReactNode; href: string }) => <a href={href}>{children}</a>,
}));
vi.mock("@/app/[locale]/play/_components/share-buttons", () => ({
  AskAiLink: () => null,
  CopyLinkButton: () => null,
}));

const strings = play["gas-lab"];

/** A context that accepts every call, so the drawing code really runs. */
function fakeContext() {
  const calls: string[] = [];
  const target: Record<string, unknown> = {
    measureText: () => ({ width: 20, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2 }),
    fillText: (text: string) => calls.push(text),
  };
  const ctx = new Proxy(target, {
    get: (t, key: string) => t[key] ?? (() => undefined),
    set: (t, key: string, value) => ((t[key] = value), true),
  });
  return { ctx: ctx as unknown as CanvasRenderingContext2D, calls };
}

function open() {
  render(
    <NextIntlClientProvider
      locale="en"
      messages={{ play }}
      // A missing or malformed string fails the test instead of showing its key.
      onError={(error) => {
        throw error;
      }}
    >
      <GasLabPlayground />
    </NextIntlClientProvider>,
  );
}

const radio = (name: string) => screen.getByRole("radio", { name: (n) => n === name || n.startsWith(name) });

describe("GasLabPlayground", () => {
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
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  const pause = () => fireEvent.click(screen.getByRole("button", { name: play.controls.pause }));

  it("shows every preset of both benches with all its strings, and draws them", () => {
    open();
    const { free, mixing, helium, pump, loschmidt, demon, carnot, otto, stirling, fridge } = strings.presets;
    const check = (preset: typeof free) => {
      fireEvent.click(radio(preset.name));
      expect(screen.getByText(preset.story)).toBeInTheDocument();
      expect(screen.getByText(preset.source)).toBeInTheDocument();
    };
    [mixing, helium, pump, loschmidt, demon, free].forEach(check);
    pause();
    expect(drawn).toContain("share in A, %");
    expect(drawn).toContain("t = 0 ps");
    fireEvent.click(radio(strings.modes.cycle));
    [otto, stirling, fridge, carnot].forEach(check);
    expect(drawn).toContain("entropy, J/K");
    expect(screen.getAllByText("50 %").length).toBeGreaterThan(0);
  });

  it("moves the point with the slider and pauses", () => {
    open();
    fireEvent.click(radio(strings.modes.cycle));
    fireEvent.change(screen.getByRole("slider", { name: strings.controlsLong.round }), { target: { value: "300" } });
    expect(screen.getByRole("button", { name: play.controls.play })).toBeInTheDocument();
    expect(drawn).toContain("2. Adiabat");
    expect(drawn).toContain("no heat");
  });

  it("offers the demon's count and no piston while a partition stands", () => {
    open();
    pause();
    expect(screen.getAllByRole("slider", { name: strings.controlsLong.volume }).length).toBeGreaterThan(0);
    fireEvent.click(radio(strings.partitions.sort));
    expect(screen.queryByRole("slider", { name: strings.controlsLong.volume })).toBeNull();
    expect(screen.getByText(strings.read.passed)).toBeInTheDocument();
  });

  it("brings the second gas when each gas gets its own part", () => {
    open();
    fireEvent.click(radio(strings.starts.apart));
    expect(radio(strings.gases.mixed)).toBeChecked();
    expect(screen.getByText(strings.presets.mixing.story)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: play.controls.reset }));
    expect(screen.getByText(strings.presets.free.story)).toBeInTheDocument();
  });

  it("turns the velocities round and starts again on request", () => {
    open();
    pause();
    fireEvent.click(screen.getByRole("button", { name: strings.turnRound }));
    fireEvent.click(screen.getByRole("button", { name: strings.startAgain }));
    expect(screen.getByText(strings.status.waiting)).toBeInTheDocument();
  });
});
