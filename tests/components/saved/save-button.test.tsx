import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import common from "@/messages/en/common.json";

const push = vi.fn();
let pathname = "/classical-mechanics/kepler";
vi.mock("@/i18n/navigation", () => ({
  usePathname: () => pathname,
  useRouter: () => ({ push }),
}));

import { SaveButton } from "@/components/saved/save-button";
import { _resetSavedStore, PENDING_SAVE_KEY } from "@/lib/saved/client-store";

const SESSION = "sb-abc-auth-token=x";

function signIn() {
  document.cookie = `${SESSION}; path=/`;
}
function signOut() {
  document.cookie = "sb-abc-auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
}

/** Answers /api/saved from an in-memory list. */
function fakeApi(initial: string[], failWrites = false) {
  const keys = new Set(initial);
  const calls: string[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_url: string, init?: RequestInit) => {
      const method = init?.method ?? "GET";
      calls.push(method);
      if (method === "GET") {
        return new Response(JSON.stringify({ items: [...keys].map((key) => ({ key })) }));
      }
      if (failWrites) return new Response("{}", { status: 500 });
      const { key } = JSON.parse(String(init!.body));
      if (method === "POST") keys.add(key);
      else keys.delete(key);
      return new Response(JSON.stringify({ ok: true }));
    }),
  );
  return { keys, calls };
}

function renderButton(props: Parameters<typeof SaveButton>[0] = {}) {
  return render(
    <NextIntlClientProvider locale="en" messages={{ common }}>
      <SaveButton {...props} />
    </NextIntlClientProvider>,
  );
}

beforeEach(() => {
  _resetSavedStore();
  push.mockReset();
  sessionStorage.clear();
  pathname = "/classical-mechanics/kepler";
});

afterEach(() => {
  cleanup();
  signOut();
  vi.unstubAllGlobals();
});

describe("SaveButton", () => {
  it("renders nothing on a page that cannot be saved", () => {
    pathname = "/dashboard/saved";
    fakeApi([]);
    const { container } = renderButton();
    expect(container.innerHTML).toBe("");
  });

  it("shows what is already saved, and removes it on click", async () => {
    signIn();
    const api = fakeApi(["topic:classical-mechanics/kepler"]);
    renderButton();
    const button = await screen.findByRole("button", { name: "Remove from saved" });
    expect(button.getAttribute("aria-pressed")).toBe("true");

    fireEvent.click(button);
    await screen.findByRole("button", { name: "Save" });
    await waitFor(() => expect(api.keys.size).toBe(0));
  });

  it("saves the given figure key", async () => {
    signIn();
    const api = fakeApi([]);
    renderButton({ itemKey: "figure:classical-mechanics/kepler#02" });
    await waitFor(() => expect(api.calls).toContain("GET"));
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await screen.findByRole("button", { name: "Remove from saved" });
    await waitFor(() => expect([...api.keys]).toEqual(["figure:classical-mechanics/kepler#02"]));
  });

  it("goes back to unsaved and says so when the server refuses", async () => {
    signIn();
    fakeApi([], true);
    renderButton();
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    const button = await screen.findByRole("button", { name: "Could not save. Try again" });
    expect(button.getAttribute("aria-pressed")).toBe("false");
  });

  it("sends a signed-out reader to sign in, remembering what to save and where to return", async () => {
    const api = fakeApi([]);
    renderButton({ itemKey: "figure:classical-mechanics/kepler#02" });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() =>
      expect(push).toHaveBeenCalledWith(
        `/sign-in?next=${encodeURIComponent("/classical-mechanics/kepler#fig-02")}`,
      ),
    );
    expect(sessionStorage.getItem(PENDING_SAVE_KEY)).toBe("figure:classical-mechanics/kepler#02");
    // Nothing personal was fetched for a signed-out reader.
    expect(api.calls).toEqual([]);
  });

  it("finishes a remembered save once the reader is signed in", async () => {
    sessionStorage.setItem(PENDING_SAVE_KEY, "topic:classical-mechanics/kepler");
    signIn();
    const api = fakeApi([]);
    renderButton();
    await screen.findByRole("button", { name: "Remove from saved" });
    expect([...api.keys]).toEqual(["topic:classical-mechanics/kepler"]);
    expect(sessionStorage.getItem(PENDING_SAVE_KEY)).toBeNull();
  });
});
