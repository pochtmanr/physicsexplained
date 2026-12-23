import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import play from "@/messages/en/play.json";
import { MatterWaveLabPlayground } from ".";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
  usePathname: () => "/play/matter-wave-lab",
  useSearchParams: () => new URLSearchParams(),
}));
vi.mock("@/i18n/navigation", () => ({
  Link: ({ children, href }: { children: ReactNode; href: string }) => <a href={href}>{children}</a>,
}));
vi.mock("@/app/[locale]/play/_components/share-buttons", () => ({
  AskAiLink: () => null,
  CopyLinkButton: () => null,
}));

const strings = play["matter-wave-lab"];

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
      <MatterWaveLabPlayground />
    </NextIntlClientProvider>,
  );
}

describe("MatterWaveLabPlayground", () => {
  beforeEach(() => {
    window.matchMedia ??= ((query: string) => ({
      matches: false,
      media: query,
      addEventListener() {},
      removeEventListener() {},
    })) as unknown as typeof window.matchMedia;
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("shows every preset with all its strings", () => {
    open();
    for (const preset of Object.values(strings.presets)) {
      fireEvent.click(screen.getByRole("radio", { name: new RegExp(preset.name.replace(/\./g, "\\.")) }));
      expect(screen.getByText(preset.story)).toBeInTheDocument();
      expect(screen.getByText(preset.source)).toBeInTheDocument();
    }
  });

  it("shows every target, and keeps the foil from atoms and molecules", () => {
    open();
    for (const id of ["one", "foil", "two"] as const) {
      fireEvent.click(screen.getByRole("radio", { name: strings.targets[id] }));
      expect(screen.getByText(strings.targetIntro[id].title)).toBeInTheDocument();
    }
    fireEvent.click(screen.getByRole("radio", { name: strings.targets.foil }));
    fireEvent.click(screen.getByRole("radio", { name: strings.particles.c60 }));
    expect(screen.getByRole("radio", { name: strings.targets.foil })).toBeDisabled();
    expect(screen.getByRole("radio", { name: strings.targets.two })).toBeChecked();
  });
});
