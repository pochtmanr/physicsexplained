import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import dashboard from "@/messages/en/dashboard.json";

let pathname = "/ask";
vi.mock("@/i18n/navigation", () => ({
  usePathname: () => pathname,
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
vi.mock("@/lib/use-keyboard-inset", () => ({ useKeyboardInset: () => {} }));

import { AskCard } from "@/components/ask/ask-card";
import { ChatList, groupOf, type ShellConversation } from "@/components/ask/chat-list";

const NOW = new Date("2026-12-13T15:00:00").getTime();
const ago = (days: number) => new Date(NOW - days * 86_400_000).toISOString();
const chat = (id: string, title: string, days: number, starred = false): ShellConversation => ({
  id,
  title,
  updated_at: ago(days),
  starred,
});

function renderPane(conversations: ShellConversation[]) {
  return render(
    <NextIntlClientProvider locale="en" messages={{ dashboard }}>
      <ChatList conversations={conversations} />
    </NextIntlClientProvider>,
  );
}

const store = new Map<string, string>();
const fakeStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
  clear: () => store.clear(),
};

beforeEach(() => {
  pathname = "/ask";
  store.clear();
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(NOW);
  Object.defineProperty(window, "localStorage", { value: fakeStorage, configurable: true });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("groupOf", () => {
  it("puts starred chats first, whatever their age", () => {
    expect(groupOf(chat("a", "A", 40, true), NOW)).toBe("starred");
  });

  it("sorts the rest by the day they were last touched", () => {
    expect(groupOf(chat("a", "A", 0), NOW)).toBe("today");
    expect(groupOf(chat("b", "B", 1), NOW)).toBe("week");
    expect(groupOf(chat("c", "C", 6), NOW)).toBe("week");
    expect(groupOf(chat("d", "D", 7), NOW)).toBe("earlier");
  });
});

describe("ChatList", () => {
  it("groups the chats and marks the open one", () => {
    pathname = "/ask/c2";
    renderPane([chat("c1", "Tides", 30, true), chat("c2", "Why is the sky blue?", 0), chat("c3", "Entropy", 20)]);
    expect(within(screen.getByRole("region", { name: "Bookmarked" })).getByText("Tides")).toBeTruthy();
    expect(within(screen.getByRole("region", { name: "Earlier" })).getByText("Entropy")).toBeTruthy();
    const open = within(screen.getByRole("region", { name: "Today" })).getByText("Why is the sky blue?");
    expect(open.getAttribute("data-active")).toBe("true");
    expect(screen.getByRole("link", { name: /New chat/ }).getAttribute("href")).toBe("/ask");
  });

  it("says so when there are no chats", () => {
    renderPane([]);
    expect(screen.getByText("No chats yet")).toBeTruthy();
    expect(screen.queryByRole("searchbox")).toBeNull();
  });

  it("offers a search once the list is long, and filters by title", () => {
    renderPane(Array.from({ length: 9 }, (_, i) => chat(`c${i}`, i === 4 ? "Black holes" : `Chat ${i}`, 0)));
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "black" } });
    expect(screen.getByText("Black holes")).toBeTruthy();
    expect(screen.queryByText("Chat 1")).toBeNull();
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "zzz" } });
    expect(screen.getByText("No chats match this.")).toBeTruthy();
  });
});

describe("AskCard", () => {
  const renderCard = (conversations: ShellConversation[]) =>
    render(
      <NextIntlClientProvider locale="en" messages={{ dashboard }}>
        <AskCard conversations={conversations}>
          <p>conversation</p>
        </AskCard>
      </NextIntlClientProvider>,
    );

  it("holds the chat list and the conversation, titled by the open chat", () => {
    pathname = "/ask/c1";
    renderCard([chat("c1", "Tides", 0)]);
    expect(screen.getByRole("heading", { level: 1, name: "Tides" })).toBeTruthy();
    expect(within(screen.getByRole("complementary", { name: "Chats" })).getByText("Tides")).toBeTruthy();
    expect(screen.getByText("conversation")).toBeTruthy();
  });

  it("hides the chat list on request, and remembers it", () => {
    const { container } = renderCard([chat("c1", "Tides", 0)]);
    const card = container.querySelector("[data-collapsed]")!;
    expect(card.getAttribute("data-collapsed")).toBe("false");
    fireEvent.click(screen.getByRole("button", { name: "Hide chat list", expanded: true }));
    expect(card.getAttribute("data-collapsed")).toBe("true");
    expect(store.get("app.chatsCollapsed")).toBe("1");
    fireEvent.click(screen.getByRole("button", { name: "Show chat list" }));
    expect(card.getAttribute("data-collapsed")).toBe("false");
    expect(store.get("app.chatsCollapsed")).toBe("0");
  });
});
