import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import dashboard from "@/messages/en/dashboard.json";

let pathname = "/dashboard";
vi.mock("@/i18n/navigation", () => ({
  usePathname: () => pathname,
  useRouter: () => ({ push: vi.fn() }),
  Link: ({ href, children, ...rest }: { href: string; children: ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));
vi.mock("@/components/ask/conversation-row", () => ({
  ConversationRow: ({ conv, active }: { conv: { title: string }; active: boolean }) => (
    <span data-active={active}>{conv.title}</span>
  ),
}));

import { SideMenu } from "@/components/app-shell/side-menu";
import { isActiveItem, MENU_ITEMS } from "@/components/app-shell/menu-items";
import { _resetSavedStore } from "@/lib/saved/client-store";

function renderMenu() {
  return render(
    <NextIntlClientProvider locale="en" messages={{ dashboard }}>
      <SideMenu
        user={{ name: "Ada Lovelace", email: "ada@example.com", avatarUrl: null }}
        planLabel="Free"
        percentUsed={33}
        conversations={[{ id: "c1", title: "Why is the sky blue?", updated_at: "", starred: false }]}
        savedCount={12}
        solvedCount={9}
        problemTotal={40}
      />
    </NextIntlClientProvider>,
  );
}

// Node's own (unavailable) localStorage shadows jsdom's here: use a plain one.
const store = new Map<string, string>();
const fakeStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
  clear: () => store.clear(),
};

beforeEach(() => {
  pathname = "/dashboard";
  _resetSavedStore();
  store.clear();
  vi.stubGlobal("localStorage", fakeStorage);
  Object.defineProperty(window, "localStorage", { value: fakeStorage, configurable: true });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("SideMenu", () => {
  it("lists every section and marks the current one", () => {
    renderMenu();
    for (const name of ["Home", "Saved", "Train", "Ask", "Account", "Billing"]) {
      expect(screen.getByRole("link", { name: new RegExp(`^${name}`) })).toBeTruthy();
    }
    expect(screen.getByRole("link", { name: /^Home/ }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: /^Saved/ }).getAttribute("aria-current")).toBeNull();
  });

  it("shows the saved count and training progress", () => {
    renderMenu();
    expect(screen.getByRole("link", { name: /^Saved/ }).textContent).toContain("12");
    expect(screen.getByRole("link", { name: /^Train/ }).textContent).toContain("9/40");
  });

  it("lists chats only while in Ask, with the open one marked", () => {
    renderMenu();
    expect(screen.queryByText("Why is the sky blue?")).toBeNull();
    cleanup();

    pathname = "/ask/c1";
    renderMenu();
    expect(screen.getByText("Why is the sky blue?").getAttribute("data-active")).toBe("true");
    expect(screen.getByRole("link", { name: /New chat/ }).getAttribute("href")).toBe("/ask");
  });

  it("collapses to icons and remembers it", () => {
    const { container } = renderMenu();
    fireEvent.click(screen.getByRole("button", { name: "Collapse menu" }));
    expect(container.querySelector("aside")!.getAttribute("data-collapsed")).toBe("true");
    expect(localStorage.getItem("app.menuCollapsed")).toBe("1");
    // Icon-only links keep their names for screen readers.
    expect(screen.getByRole("link", { name: "Saved" })).toBeTruthy();
    cleanup();

    const again = renderMenu();
    expect(again.container.querySelector("aside")!.getAttribute("data-collapsed")).toBe("true");
  });
});

describe("isActiveItem", () => {
  const item = (id: string) => MENU_ITEMS.find((i) => i.id === id)!;

  it("keeps Home active only on the dashboard's first page", () => {
    expect(isActiveItem(item("home"), "/dashboard")).toBe(true);
    expect(isActiveItem(item("home"), "/dashboard/saved")).toBe(false);
  });

  it("keeps a section active on the pages under it", () => {
    expect(isActiveItem(item("ask"), "/ask/abc")).toBe(true);
    expect(isActiveItem(item("saved"), "/dashboard/saved")).toBe(true);
    expect(isActiveItem(item("train"), "/train")).toBe(false);
  });
});
