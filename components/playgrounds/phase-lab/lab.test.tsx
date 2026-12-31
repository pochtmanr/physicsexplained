import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import play from "@/messages/en/play.json";
import { PhaseLabPlayground } from ".";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
  usePathname: () => "/play/phase-lab",
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, href }: { children: ReactNode; href: string }) => <a href={href}>{children}</a>,
}));
vi.mock("@/app/[locale]/play/_components/share-buttons", () => ({
  AskAiLink: () => null,
  CopyLinkButton: () => null,
}));

const strings = play["phase-lab"];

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
      <PhaseLabPlayground />
    </NextIntlClientProvider>,
  );
}

const radio = (name: string) => screen.getByRole("radio", { name: (n) => n === name || n.startsWith(name) });

describe("PhaseLabPlayground", () => {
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
    const { sea, everest, cooker, freeze, dryice, boiler, quench, critical, warm, reversal, tiny } = strings.presets;
    const check = (preset: typeof sea) => {
      fireEvent.click(radio(preset.name));
      expect(screen.getByText(preset.story)).toBeInTheDocument();
      expect(screen.getByText(preset.source)).toBeInTheDocument();
    };
    [everest, cooker, freeze, dryice, boiler].forEach(check);
    expect(screen.getByText(strings.read.never)).toBeInTheDocument();
    expect(screen.getByText(strings.read.noHeat)).toBeInTheDocument();
    check(sea);
    pause();
    expect(drawn).toContain("solid warms");
    expect(drawn).toContain("100.0 °C");
    fireEvent.click(radio(strings.modes.magnet));
    [critical, warm, reversal, tiny, quench].forEach(check);
    expect(drawn).toContain("T_c = 2.269");
    expect(drawn).toContain("0 sweeps");
  });

  it("moves the sample with the slider and pauses", () => {
    open();
    fireEvent.change(screen.getByRole("slider", { name: strings.controlsLong.heat }), { target: { value: "500" } });
    expect(screen.getByRole("button", { name: play.controls.play })).toBeInTheDocument();
    expect(drawn).toContain("boiling");
    expect(screen.getByText(strings.status.boiling)).toBeInTheDocument();
  });

  it("offers a pressure or an altitude, never both", () => {
    open();
    pause();
    expect(screen.queryByRole("slider", { name: strings.controlsLong.pressure })).toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: strings.by.pressure }));
    expect(screen.queryByRole("slider", { name: strings.controlsLong.altitude })).toBeNull();
    expect(screen.getAllByRole("slider", { name: strings.controlsLong.pressure }).length).toBeGreaterThan(0);
  });

  it("goes on through a change of the field and begins again at another size", () => {
    open();
    fireEvent.click(radio(strings.modes.magnet));
    pause();
    expect(screen.getByText(strings.read.exactM)).toBeInTheDocument();
    fireEvent.change(screen.getAllByRole("slider", { name: strings.controlsLong.field })[0], { target: { value: "0.5" } });
    expect(screen.queryByText(strings.read.exactM)).toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: "16" }));
    fireEvent.click(screen.getByRole("button", { name: strings.startAgain }));
    fireEvent.click(screen.getByRole("button", { name: play.controls.reset }));
    expect(screen.getByText(strings.presets.quench.story)).toBeInTheDocument();
  });
});
