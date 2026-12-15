import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { AnchorHTMLAttributes } from "react";
import common from "@/messages/en/common.json";

let pathname = "/classical-mechanics/kepler";
vi.mock("@/i18n/navigation", () => ({
  usePathname: () => pathname,
  Link: ({ href, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) => <a href={href} {...rest} />,
}));

import { ExportMenu } from "@/components/export/export-menu";

function show() {
  return render(
    <NextIntlClientProvider locale="en" messages={{ common }}>
      <ExportMenu />
    </NextIntlClientProvider>,
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  pathname = "/classical-mechanics/kepler";
});

describe("ExportMenu", () => {
  it("is not shown on pages without exports", () => {
    pathname = "/physicists/isaac-newton";
    const { container } = show();
    expect(container.innerHTML).toBe("");
  });

  it("opens to the article's slides, sheet and Markdown", () => {
    show();
    fireEvent.click(screen.getByRole("button", { name: "Present and export" }));
    const href = (name: string) => screen.getByRole("menuitem", { name }).getAttribute("href");
    expect(href("Present to class")).toBe("/present/classical-mechanics/kepler");
    expect(href("Print or save as PDF")).toBe("/handout/classical-mechanics/kepler");
    expect(href("Download Markdown")).toBe("/classical-mechanics/kepler.md");
    expect(href("Open in Claude")).toContain("https://claude.ai/new?q=");
    expect(decodeURIComponent(href("Open in ChatGPT")!)).toContain("/classical-mechanics/kepler.md");
    expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Present to class" }));
  });

  it("closes on Escape and gives the button its focus back", () => {
    show();
    const trigger = screen.getByRole("button", { name: "Present and export" });
    fireEvent.click(trigger);
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it("copies the article under the lesson prompt", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    vi.stubGlobal("ClipboardItem", undefined);
    vi.stubGlobal("fetch", vi.fn(async () => new Response("# Kepler\n")));
    show();
    fireEvent.click(screen.getByRole("button", { name: "Present and export" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Copy for AI" }));
    await waitFor(() => expect(writeText).toHaveBeenCalled());
    expect(fetch).toHaveBeenCalledWith("/classical-mechanics/kepler.md");
    const text = writeText.mock.calls[0][0] as string;
    expect(text).toContain("the article below");
    expect(text.endsWith("# Kepler\n")).toBe(true);
    await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Copied"));
  });

  it("says so when the article cannot be fetched", async () => {
    vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn() } });
    vi.stubGlobal("ClipboardItem", undefined);
    vi.stubGlobal("fetch", vi.fn(async () => new Response("no", { status: 500 })));
    show();
    fireEvent.click(screen.getByRole("button", { name: "Present and export" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Copy for AI" }));
    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toBe("Could not copy. Try again"),
    );
  });
});
