import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import enCommon from "@/messages/en/common.json";
import enHome from "@/messages/en/home.json";
import heCommon from "@/messages/he/common.json";
import heHome from "@/messages/he/home.json";
import { RECENT_STORAGE_KEY } from "@/lib/nav/recent";

const push = vi.fn();
let pathname = "/";

vi.mock("@/i18n/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: () => pathname,
}));

// The dialog is loaded on demand in the app; here it is there from the start.
vi.mock("next/dynamic", async () => {
  const dialog = await import("@/components/search/search-dialog");
  return { default: () => dialog.SearchPanel };
});

import { SearchCommand } from "@/components/search/search-command";

const MESSAGES = {
  en: { common: enCommon, home: enHome },
  he: { common: heCommon, home: heHome },
};

function renderSearch(locale: "en" | "he" = "en") {
  return render(
    <NextIntlClientProvider locale={locale} messages={MESSAGES[locale]}>
      <button type="button">trigger</button>
      <SearchCommand />
    </NextIntlClientProvider>,
  );
}

/** What the nav's search button and the phone sheet dispatch. */
const pressShortcut = () =>
  act(() => {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true, bubbles: true }));
  });

const input = () => screen.getByRole("combobox") as HTMLInputElement;
const type = (value: string) => fireEvent.change(input(), { target: { value } });
const activeOption = () => {
  const id = input().getAttribute("aria-activedescendant");
  return id ? document.getElementById(id) : null;
};

beforeEach(() => {
  push.mockClear();
  pathname = "/";
  // jsdom has no layout, so no scrolling either.
  Element.prototype.scrollIntoView = vi.fn();
  Element.prototype.scrollTo = vi.fn() as unknown as Element["scrollTo"];
});

afterEach(() => {
  cleanup();
  try {
    localStorage.removeItem(RECENT_STORAGE_KEY);
  } catch {
    // no storage in this environment
  }
});

describe("SearchCommand", () => {
  it("is closed until the shortcut, which also closes it again", () => {
    renderSearch();
    expect(screen.queryByRole("dialog")).toBeNull();
    pressShortcut();
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(input()).toHaveFocus();
    pressShortcut();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("opens on Ctrl+K too", () => {
    renderSearch();
    act(() => {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }));
    });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("wires the combobox to its listbox and the active option", () => {
    renderSearch();
    pressShortcut();
    const listbox = screen.getByRole("listbox");
    expect(input()).toHaveAttribute("aria-controls", listbox.id);
    const active = activeOption();
    expect(active).not.toBeNull();
    expect(active).toHaveAttribute("role", "option");
    expect(active).toHaveAttribute("aria-selected", "true");
    expect(listbox).toContainElement(active);
    expect(within(listbox).getAllByRole("option", { selected: true })).toHaveLength(1);
  });

  it("offers the live branches before anything is typed, and no chips", () => {
    renderSearch();
    pressShortcut();
    expect(screen.getByText("Browse the branches")).toBeInTheDocument();
    expect(screen.queryByText("Continue reading")).toBeNull();
    expect(screen.queryByRole("group", { name: "Filter results" })).toBeNull();
    fireEvent.keyDown(input(), { key: "Enter" });
    expect(push).toHaveBeenCalledTimes(1);
    expect(push.mock.calls[0][0]).toMatch(/^\/[a-z-]+$/);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("finds a topic, shows where it lives, and opens it with Enter", () => {
    renderSearch();
    pressShortcut();
    type("simple pendulum");
    const option = activeOption()!;
    expect(option).toHaveTextContent(/THE SIMPLE PENDULUM/);
    expect(option).toHaveTextContent(/Oscillations/i);
    expect(option).toHaveTextContent(/min/);
    expect(option.querySelectorAll("mark")).toHaveLength(2);
    fireEvent.keyDown(input(), { key: "Enter" });
    expect(push).toHaveBeenCalledWith("/classical-mechanics/the-simple-pendulum");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("moves with the arrows, Home and End, wrapping at the ends", () => {
    renderSearch();
    pressShortcut();
    type("wave");
    const options = screen
      .getAllByRole("option")
      .filter((o) => o.getAttribute("aria-disabled") !== "true");
    expect(options.length).toBeGreaterThan(2);
    expect(activeOption()).toBe(options[0]);
    fireEvent.keyDown(input(), { key: "ArrowDown" });
    expect(activeOption()).toBe(options[1]);
    fireEvent.keyDown(input(), { key: "End" });
    expect(activeOption()).toBe(options[options.length - 1]);
    fireEvent.keyDown(input(), { key: "ArrowDown" });
    expect(activeOption()).toBe(options[0]);
    fireEvent.keyDown(input(), { key: "ArrowUp" });
    expect(activeOption()).toBe(options[options.length - 1]);
    fireEvent.keyDown(input(), { key: "Home" });
    expect(activeOption()).toBe(options[0]);
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
  });

  it("filters by category with counts, and a 'more' row narrows the list", () => {
    renderSearch();
    pressShortcut();
    type("a");
    const chips = within(screen.getByRole("group", { name: "Filter results" }));
    const all = chips.getByRole("button", { name: /^All/ });
    const physicists = chips.getByRole("button", { name: /^Physicists/ });
    expect(all).toHaveAttribute("aria-pressed", "true");
    const count = Number(physicists.textContent!.replace(/\D/g, ""));
    expect(count).toBeGreaterThan(6);

    // Six per category, then a row for the rest.
    const more = screen.getByRole("option", { name: new RegExp(`^${count - 6} more in Physicists`) });
    fireEvent.click(more);
    expect(physicists).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(push).not.toHaveBeenCalled();
    expect(screen.getAllByRole("group").filter((g) => g.closest("[role=listbox]"))).toHaveLength(1);

    fireEvent.click(all);
    expect(all).toHaveAttribute("aria-pressed", "true");
  });

  it("says so when nothing matches", () => {
    renderSearch();
    pressShortcut();
    type("zzzzqqq");
    expect(screen.getByText('No results for "zzzzqqq"')).toBeInTheDocument();
    expect(screen.queryAllByRole("option")).toHaveLength(0);
    expect(input()).not.toHaveAttribute("aria-activedescendant");
    fireEvent.keyDown(input(), { key: "Enter" });
    expect(push).not.toHaveBeenCalled();
  });

  it("does not offer coming-soon topics as something to open", () => {
    renderSearch();
    pressShortcut();
    type("a");
    fireEvent.click(screen.getByRole("button", { name: /^Topics/ }));
    for (const option of screen.getAllByRole("option")) {
      if (option.getAttribute("aria-disabled") !== "true") continue;
      fireEvent.click(option);
    }
    expect(push).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("closes on Escape and gives focus back", () => {
    renderSearch();
    const trigger = screen.getByRole("button", { name: "trigger" });
    trigger.focus();
    pressShortcut();
    expect(input()).toHaveFocus();
    fireEvent.keyDown(input(), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it("locks body scroll while open", () => {
    renderSearch();
    pressShortcut();
    expect(document.body.style.overflow).toBe("hidden");
    pressShortcut();
    expect(document.body.style.overflow).toBe("");
  });

  it("closes when the route changes", () => {
    const view = renderSearch();
    pressShortcut();
    pathname = "/physicists";
    view.rerender(
      <NextIntlClientProvider locale="en" messages={MESSAGES.en}>
        <button type="button">trigger</button>
        <SearchCommand />
      </NextIntlClientProvider>,
    );
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("searches in Hebrew, and still finds a topic by its English name", () => {
    renderSearch("he");
    pressShortcut();
    type("מטוטלת פשוטה");
    expect(activeOption()).toHaveTextContent("המטוטלת הפשוטה");
    fireEvent.keyDown(input(), { key: "Enter" });
    // Locale-free: the i18n router adds /he.
    expect(push).toHaveBeenCalledWith("/classical-mechanics/the-simple-pendulum");

    pressShortcut();
    type("simple pendulum");
    expect(activeOption()).toHaveTextContent("המטוטלת הפשוטה");
  });
});
