import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import play from "@/messages/en/play.json";
import { MotionLabPlayground } from ".";
import { LabClock } from "./clock";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
  usePathname: () => "/play/motion-lab",
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, href }: { children: ReactNode; href: string }) => <a href={href}>{children}</a>,
}));
vi.mock("@/app/[locale]/play/_components/share-buttons", () => ({
  AskAiLink: () => null,
  CopyLinkButton: () => null,
}));

const strings = play["motion-lab"];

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
      <MotionLabPlayground />
    </NextIntlClientProvider>,
  );
}

const radio = (name: string) => screen.getByRole("radio", { name: (n) => n === name || n.startsWith(name) });

describe("MotionLabPlayground", () => {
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

  it("shows every preset of both benches with all its strings, and draws them", () => {
    open();
    const { baseball, shot, skydiver, apollo, carousel, centrifuge } = strings.presets;
    const check = (preset: typeof baseball) => {
      fireEvent.click(radio(preset.name));
      expect(screen.getByText(preset.story)).toBeInTheDocument();
      expect(screen.getByText(preset.source)).toBeInTheDocument();
    };
    [shot, skydiver, apollo, baseball].forEach(check);
    fireEvent.click(screen.getByRole("button", { name: play.controls.pause }));
    expect(drawn).toContain("position (m)");
    expect(drawn).toContain("without air");
    fireEvent.click(radio(strings.modes.turntable));
    [centrifuge, carousel].forEach(check);
    expect(drawn).toContain("seen from the disc");
    expect(drawn).toContain("Cor");
  });

  it("moves the cursor with the time slider and pauses", () => {
    open();
    fireEvent.change(screen.getByRole("slider", { name: strings.controlsLong.time }), { target: { value: "1000" } });
    expect(screen.getByRole("button", { name: play.controls.play })).toBeInTheDocument();
    expect(drawn).toContain("t = 3.72 s");
  });

  it("keeps the earlier path to compare with after a change", () => {
    open();
    fireEvent.click(screen.getByRole("button", { name: play.controls.pause }));
    expect(drawn).not.toContain("before");
    fireEvent.click(radio(strings.gravities.mars));
    expect(drawn).toContain("before");
    expect(screen.queryByText(strings.presets.baseball.story)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: play.controls.reset }));
    expect(screen.getByText(strings.presets.baseball.story)).toBeInTheDocument();
  });

  it("says when there is no flight", () => {
    open();
    fireEvent.change(screen.getByRole("slider", { name: strings.controlsLong.height }), { target: { value: "0" } });
    fireEvent.change(screen.getByRole("slider", { name: strings.controlsLong.angle }), { target: { value: "0" } });
    expect(screen.getByText(strings.status.noFlight)).toBeInTheDocument();
  });
});

describe("LabClock", () => {
  it("runs to the end and stops there", () => {
    const clock = new LabClock();
    let heard = 0;
    const stop = clock.subscribe(() => heard++);
    expect(clock.advance(1, 4)).toBe(false);
    expect(clock.share).toBe(0.25);
    expect(clock.advance(10, 4)).toBe(true);
    expect(clock.share).toBe(1);
    stop();
    clock.set(0);
    expect(heard).toBe(2);
    expect(clock.advance(0.01, 0)).toBe(true);
  });
});
