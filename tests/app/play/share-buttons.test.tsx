import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import play from "@/messages/en/play.json";
import { CopyLinkButton } from "@/app/[locale]/play/_components/share-buttons";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));

function renderAt(path: string) {
  window.history.replaceState(null, "", path);
  const writeText = vi.fn(async () => {});
  Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
  render(
    <NextIntlClientProvider locale="en" messages={{ play }}>
      <CopyLinkButton />
    </NextIntlClientProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: play.share.copyLink }));
  return writeText;
}

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

describe("CopyLinkButton", () => {
  it("copies the page address on the page itself", async () => {
    const writeText = renderAt("/play/orbital-mechanics?s=abc");
    await waitFor(() => expect(writeText).toHaveBeenCalled());
    expect(writeText).toHaveBeenCalledWith(`${window.location.origin}/play/orbital-mechanics?s=abc`);
  });

  it("copies the page address, not the frame's, inside an embed", async () => {
    const writeText = renderAt("/he/embed/play/orbital-mechanics?theme=dark&s=abc");
    await waitFor(() => expect(writeText).toHaveBeenCalled());
    expect(writeText).toHaveBeenCalledWith(`${window.location.origin}/he/play/orbital-mechanics/run?s=abc`);
  });
});
