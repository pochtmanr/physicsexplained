import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import play from "@/messages/en/play.json";
import { ElectricFieldLabPlayground } from ".";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
  usePathname: () => "/play/electric-field-lab",
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, href }: { children: ReactNode; href: string }) => <a href={href}>{children}</a>,
}));
vi.mock("@/app/[locale]/play/_components/share-buttons", () => ({
  AskAiLink: () => null,
  CopyLinkButton: () => null,
}));

const strings = play["electric-field-lab"];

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
      <ElectricFieldLabPlayground />
    </NextIntlClientProvider>,
  );
}

const radio = (name: string) => screen.getByRole("radio", { name: (n) => n === name || n.startsWith(name) });
const click = (name: string) => fireEvent.click(screen.getAllByRole("button", { name })[0]);
const layer = (name: string) => fireEvent.click(screen.getByRole("switch", { name }));

describe("ElectricFieldLabPlayground", () => {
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

  it("shows every preset of both modes with all its strings, and draws them", () => {
    open();
    const { deflection, alpha, dipole, ...charges } = strings.presets;
    const check = (preset: typeof dipole) => {
      fireEvent.click(radio(preset.name));
      expect(screen.getByText(preset.story)).toBeInTheDocument();
      expect(screen.getByText(preset.source)).toBeInTheDocument();
    };
    [...Object.values(charges), dipole].forEach(check);
    expect(drawn).toContain("+3 nC");
    expect(drawn).toContain("grounded plane, 0 V");
    fireEvent.click(radio(strings.modes.path));
    [deflection, alpha].forEach(check);
    click(play.controls.pause);
    expect(drawn).toContain("+79 e");
    expect(screen.getByText("29.6 fm")).toBeInTheDocument();
  });

  it("reads the probes, the sphere and the cut", () => {
    open();
    expect(screen.getAllByText("12.9 kV/m").length).toBeGreaterThan(0);
    layer(strings.layers.loop);
    // 3 nC over ε₀.
    expect(screen.getByText("339 V·m")).toBeInTheDocument();
    layer(strings.layers.cut);
    expect(drawn).toContain("potential (V)");
    for (const name of [strings.layers.arrows, strings.layers.map, strings.layers.lines]) layer(name);
  });

  it("adds, changes and removes charges up to eight", () => {
    open();
    for (let i = 0; i < 6; i++) click(strings.add);
    expect(screen.getAllByRole("button", { name: strings.add })[0]).toBeDisabled();
    expect(screen.getByText(strings.full)).toBeInTheDocument();
    fireEvent.change(screen.getAllByRole("slider", { name: "Size and sign of charge 8" })[0], { target: { value: "-4.5" } });
    expect(drawn).toContain("−4.5 nC");
    for (let i = 0; i < 8; i++) click(strings.remove);
    expect(screen.getAllByRole("button", { name: strings.remove })[0]).toBeDisabled();
  });

  it("drags a charge on the picture", () => {
    open();
    const picture = screen.getByRole("img");
    // jsdom has no pointer events of its own: mouse events carry the place.
    const send = (type: string, x: number, y: number) =>
      fireEvent(picture, new MouseEvent(type, { bubbles: true, clientX: x, clientY: y }));
    const px = Math.min(900 / 21.2, 560 / 16.2);
    send("pointerdown", 450 - 3 * px, 280);
    send("pointermove", 450 - 3 * px, 280 - 2 * px);
    send("pointerup", 450 - 3 * px, 280 - 2 * px);
    expect(screen.getAllByRole("slider", { name: strings.controlsLong.y })[0]).toHaveValue("2");
    expect(screen.queryByText(strings.presets.dipole.story)).toBeNull();
  });

  it("releases a particle, moves through time and warns of high speed", () => {
    open();
    fireEvent.click(radio(strings.modes.path));
    expect(screen.getByText(strings.status.long)).toBeInTheDocument();
    fireEvent.click(radio(strings.particles.electron));
    expect(screen.queryByText(/of the speed of light/)).toBeNull();
    fireEvent.change(screen.getAllByRole("slider", { name: strings.controlsLong.launch })[0], { target: { value: "300" } });
    expect(screen.getByText(/of the speed of light/)).toBeInTheDocument();
    fireEvent.change(screen.getByRole("slider", { name: strings.controlsLong.time }), { target: { value: "1000" } });
    expect(screen.getByRole("button", { name: play.controls.play })).toBeInTheDocument();
    click(play.controls.reset);
    expect(screen.getByText(strings.status.long)).toBeInTheDocument();
  });
});
