import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { startTransition, Suspense, use, useState, type ReactNode } from "react";
import { renderToString } from "react-dom/server";
import dashboard from "@/messages/en/dashboard.json";

/** A stand-in for the router: a link's navigation is a transition that waits for its page. */
const nav = vi.hoisted(() => ({
  pathname: "/dashboard",
  setPage: null as null | ((page: Promise<string>) => void),
  finish: null as null | ((pathname: string) => void),
}));
vi.mock("@/i18n/navigation", () => ({
  usePathname: () => nav.pathname,
  Link: ({
    href,
    children,
    onNavigate,
    ...rest
  }: {
    href: string;
    children: ReactNode;
    onNavigate?: () => void;
  }) => (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onNavigate?.();
        const page = new Promise<string>((resolve) => (nav.finish = resolve));
        startTransition(() => nav.setPage?.(page));
      }}
      {...rest}
    >
      {children}
    </a>
  ),
}));
import { MENU_COOKIE, parseMenuChoice } from "@/components/app-shell/menu-cookie";
import { isActiveItem, MENU_ITEMS } from "@/components/app-shell/menu-items";
import { SideMenu, type SideMenuProps } from "@/components/app-shell/side-menu";
import { _resetSavedStore } from "@/lib/saved/client-store";

function Router({ children }: { children: () => ReactNode }) {
  const [page, setPage] = useState<Promise<string> | null>(null);
  nav.setPage = setPage;
  if (page) nav.pathname = use(page);
  return children();
}

const withMessages = (children: ReactNode) => (
  <NextIntlClientProvider locale="en" messages={{ dashboard }}>
    <Suspense>{children}</Suspense>
  </NextIntlClientProvider>
);

function menu(props: Partial<SideMenuProps> = {}) {
  return (
    <SideMenu
      user={{ name: "Ada Lovelace", email: "ada@example.com", avatarUrl: null }}
      planLabel="Free"
      percentUsed={33}
      savedCount={12}
      solvedCount={9}
      problemTotal={40}
      {...props}
    />
  );
}

const renderMenu = (props?: Partial<SideMenuProps>) =>
  render(withMessages(<Router>{() => menu(props)}</Router>));

const rail = () => document.querySelector("aside")!;
const link = (name: RegExp) => screen.getByRole("link", { name });
const toggle = () => screen.getByRole("button");

let wide = true;

// Node's own (unavailable) localStorage shadows jsdom's here: use a plain one.
const store = new Map<string, string>();
const fakeStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
  clear: () => store.clear(),
};

beforeEach(() => {
  nav.pathname = "/dashboard";
  wide = true;
  document.cookie = `${MENU_COOKIE}=; max-age=0; path=/`;
  _resetSavedStore();
  store.clear();
  vi.stubGlobal("localStorage", fakeStorage);
  Object.defineProperty(window, "localStorage", { value: fakeStorage, configurable: true });
  vi.stubGlobal("matchMedia", () => ({
    matches: wide,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("SideMenu", () => {
  it("lists every section and marks the current one", () => {
    renderMenu();
    for (const name of ["Home", "Saved", "Train", "Ask", "Account", "Billing"]) {
      expect(link(new RegExp(`^${name}`))).toBeTruthy();
    }
    expect(link(/^Home/).getAttribute("aria-current")).toBe("page");
    expect(link(/^Saved/).getAttribute("aria-current")).toBeNull();
  });

  it("shows the saved count and training progress", () => {
    renderMenu();
    expect(link(/^Saved/).textContent).toContain("12");
    expect(link(/^Train/).textContent).toContain("9/40");
  });

  it("stays navigation in Ask: the chat list has its own pane", () => {
    nav.pathname = "/ask/c1";
    renderMenu();
    expect(screen.queryByRole("link", { name: /New chat/ })).toBeNull();
    expect(link(/^Ask/).getAttribute("aria-current")).toBe("page");
  });

  it("puts the sidebar toggle above the sections, as an icon with a name", () => {
    renderMenu();
    const nav = screen.getByRole("navigation");
    expect(toggle().compareDocumentPosition(nav) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(toggle().textContent).toBe("");
  });

  it("leaves the width to CSS until the reader chooses, and names the toggle to match", () => {
    renderMenu();
    expect(rail().getAttribute("data-menu")).toBe("auto");
    expect(toggle().getAttribute("aria-expanded")).toBe("true");
    expect(toggle().getAttribute("aria-label")).toBe("Collapse menu");
    cleanup();

    wide = false;
    renderMenu();
    expect(rail().getAttribute("data-menu")).toBe("auto");
    expect(toggle().getAttribute("aria-expanded")).toBe("false");
    expect(toggle().getAttribute("aria-label")).toBe("Expand menu");
    expect(document.cookie).not.toContain(MENU_COOKIE);
  });

  it("keeps the reader's choice in a cookie", () => {
    renderMenu();
    expect(rail().getAttribute("data-animate")).toBe("false");
    fireEvent.click(toggle());
    expect(rail().getAttribute("data-menu")).toBe("collapsed");
    expect(rail().getAttribute("data-animate")).toBe("true");
    expect(toggle().getAttribute("aria-expanded")).toBe("false");
    expect(document.cookie).toContain(`${MENU_COOKIE}=collapsed`);
    cleanup();

    renderMenu();
    expect(rail().getAttribute("data-menu")).toBe("collapsed");
    // Drawn as chosen, with nothing to animate from.
    expect(rail().getAttribute("data-animate")).toBe("false");
    fireEvent.click(toggle());
    expect(rail().getAttribute("data-menu")).toBe("open");
    expect(document.cookie).toContain(`${MENU_COOKIE}=open`);
  });

  it("opens from the narrow default on the first press", () => {
    wide = false;
    renderMenu();
    fireEvent.click(toggle());
    expect(rail().getAttribute("data-menu")).toBe("open");
    expect(toggle().getAttribute("aria-label")).toBe("Collapse menu");
  });

  it("is drawn as chosen by the server", () => {
    const html = (initialCollapsed?: boolean | null) =>
      renderToString(withMessages(menu({ initialCollapsed })));
    expect(html(true)).toContain('data-menu="collapsed"');
    expect(html(false)).toContain('data-menu="open"');
    expect(html()).toContain('data-menu="auto"');
    expect(parseMenuChoice("collapsed")).toBe(true);
    expect(parseMenuChoice("open")).toBe(false);
    expect(parseMenuChoice("junk")).toBeNull();
    expect(parseMenuChoice(undefined)).toBeNull();
  });

  it("moves a choice from localStorage to the cookie once", () => {
    store.set("app.menuCollapsed", "1");
    renderMenu();
    expect(rail().getAttribute("data-menu")).toBe("collapsed");
    expect(rail().getAttribute("data-animate")).toBe("false");
    expect(document.cookie).toContain(`${MENU_COOKIE}=collapsed`);
    expect(store.has("app.menuCollapsed")).toBe(false);
  });

  it("does not let an old localStorage value replace the cookie", () => {
    document.cookie = `${MENU_COOKIE}=open; path=/`;
    store.set("app.menuCollapsed", "1");
    renderMenu({ initialCollapsed: false });
    expect(rail().getAttribute("data-menu")).toBe("open");
    expect(store.has("app.menuCollapsed")).toBe(false);
  });

  it("keeps every link's name on the strip and shows it in a tooltip", () => {
    renderMenu({ initialCollapsed: true });
    expect(link(/^Saved/)).toBeTruthy();
    expect(link(/^Ada Lovelace/)).toBeTruthy();
    expect(link(/^Saved/).hasAttribute("title")).toBe(false);

    const tip = rail().lastElementChild!;
    expect(tip.getAttribute("data-shown")).toBe("false");
    fireEvent.pointerEnter(link(/^Saved/));
    expect(tip.getAttribute("data-shown")).toBe("true");
    expect(tip.textContent).toBe("Saved12");
    fireEvent.pointerLeave(link(/^Saved/));
    expect(tip.getAttribute("data-shown")).toBe("false");
  });
});

describe("active highlight", () => {
  const surfaces = {
    "side menu": () => menu(),
  };

  for (const [name, ui] of Object.entries(surfaces)) {
    it(`moves as soon as a link is pressed (${name})`, async () => {
      render(withMessages(<Router>{ui}</Router>));
      await act(async () => void fireEvent.click(link(/^Train/)));
      expect(link(/^Train/).getAttribute("data-active")).toBe("true");
      expect(link(/^Home/).getAttribute("data-active")).toBe("false");
      // The page itself has not changed yet.
      expect(link(/^Home/).getAttribute("aria-current")).toBe("page");

      await act(async () => nav.finish!("/dashboard/train"));
      expect(link(/^Train/).getAttribute("data-active")).toBe("true");
      expect(link(/^Train/).getAttribute("aria-current")).toBe("page");

      // Going back is a navigation no link announced.
      await act(async () => startTransition(() => nav.setPage!(Promise.resolve("/dashboard"))));
      expect(link(/^Home/).getAttribute("data-active")).toBe("true");
      expect(link(/^Train/).getAttribute("data-active")).toBe("false");
    });

    it(`returns when the page does not change (${name})`, async () => {
      render(withMessages(<Router>{ui}</Router>));
      await act(async () => void fireEvent.click(link(/^Train/)));
      expect(link(/^Train/).getAttribute("data-active")).toBe("true");
      await act(async () => nav.finish!("/dashboard"));
      expect(link(/^Home/).getAttribute("data-active")).toBe("true");
      expect(link(/^Train/).getAttribute("data-active")).toBe("false");
    });
  }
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
