import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import common from "@/messages/en/common.json";
import dashboard from "@/messages/en/dashboard.json";

vi.mock("@/i18n/navigation", () => ({
  usePathname: () => "/train",
  useRouter: () => ({ push: vi.fn() }),
  Link: ({ href, children, ...rest }: { href: string; children: ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

import { TrainList } from "@/components/train/train-list";
import { getTrainGroups } from "@/lib/train/catalogue";
import { PROBLEMS } from "@/lib/content/problems";
import { parseLocalProgress } from "@/lib/train/local-progress";

vi.mock("next-intl/server", () => ({ getTranslations: vi.fn() }));
const { excerptOf } = await import("@/lib/train/localize");

const groups = getTrainGroups();

function renderList(solved?: string[]) {
  return render(
    <NextIntlClientProvider locale="en" messages={{ common, dashboard }}>
      <TrainList groups={groups} solved={solved} />
    </NextIntlClientProvider>,
  );
}

/** A Map-backed Storage: this Node build ships its own `localStorage`, unset. */
function memoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() { return map.size; },
    clear: () => map.clear(),
    getItem: (k) => map.get(k) ?? null,
    key: (i) => [...map.keys()][i] ?? null,
    removeItem: (k) => { map.delete(k); },
    setItem: (k, v) => { map.set(k, String(v)); },
  };
}

beforeEach(() => {
  vi.stubGlobal("localStorage", memoryStorage());
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("getTrainGroups", () => {
  it("places every problem under its topic, easiest first", () => {
    const listed = groups.flatMap((g) => g.problems);
    expect(listed).toHaveLength(PROBLEMS.length);
    expect(new Set(listed.map((p) => p.id)).size).toBe(PROBLEMS.length);
    expect(groups[0].problems[0].difficulty).toBe("easy");
    expect(listed[0].href).toMatch(/^\/classical-mechanics\/[a-z-]+\/problems\/[a-z0-9-]+$/);
  });
});

describe("TrainList", () => {
  it("lists every problem with a link and a bookmark, and fetches nothing for a signed-out visitor", () => {
    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);
    renderList();
    expect(screen.getAllByRole("article")).toHaveLength(PROBLEMS.length);
    expect(screen.getAllByRole("button", { name: "Save" })).toHaveLength(PROBLEMS.length);
    expect(screen.queryByRole("meter")).toBeNull();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("filters by difficulty", () => {
    renderList();
    fireEvent.click(screen.getByRole("button", { name: /^Hard/ }));
    const hard = PROBLEMS.filter((p) => p.difficulty === "hard").length;
    expect(screen.getAllByRole("article")).toHaveLength(hard);
  });

  it("ticks solved problems, counts them, and can hide them", () => {
    const first = groups[0].problems[0];
    renderList([first.id]);
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("1");
    const card = screen.getByRole("link", { name: first.title }).closest("article")!;
    expect(within(card).getByText("Solved")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /^To do/ }));
    expect(screen.getAllByRole("article")).toHaveLength(PROBLEMS.length - 1);
  });

  it("searches titles and topics, and clears filters when nothing matches", () => {
    renderList();
    const first = groups[0].problems[0];
    fireEvent.change(screen.getByRole("searchbox", { name: "Search problems" }), {
      target: { value: first.title },
    });
    expect(screen.getByRole("link", { name: first.title })).toBeTruthy();

    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "zzz-no-such-problem" } });
    expect(screen.queryAllByRole("article")).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(screen.getAllByRole("article")).toHaveLength(PROBLEMS.length);
  });

  it("offers the first problem to a new visitor", () => {
    renderList();
    const next = screen.getByRole("region", { name: "Start here" });
    expect(within(next).getByRole("link", { name: /Start/ }).getAttribute("href")).toBe(groups[0].problems[0].href);
  });

  it("reads progress saved in this browser and offers to continue it", () => {
    const p = groups[1].problems[0];
    window.localStorage.setItem(
      `physics:problem:${p.id}`,
      JSON.stringify({ v: 1, steps: { approach: { status: "correct" } } }),
    );
    renderList();
    const next = screen.getByRole("region", { name: "Pick up where you left off" });
    expect(within(next).getByRole("heading", { name: p.title })).toBeTruthy();
    expect(within(next).getByRole("link", { name: /Continue/ }).getAttribute("href")).toBe(p.href);
    fireEvent.click(screen.getByRole("button", { name: /^In progress/ }));
    expect(screen.getAllByRole("article")).toHaveLength(1);
  });
});

describe("parseLocalProgress", () => {
  it("counts settled steps and calls a problem solved only on a correct final step", () => {
    const raw = (steps: Record<string, { status: string }>) => JSON.stringify({ v: 1, steps });
    expect(parseLocalProgress(null, "d")).toBeNull();
    expect(parseLocalProgress(raw({ a: { status: "active" } }), "d")).toBeNull();
    expect(parseLocalProgress(raw({ a: { status: "correct" }, d: { status: "skipped" } }), "d")).toEqual({
      done: 2,
      solved: false,
    });
    expect(parseLocalProgress(raw({ a: { status: "skipped" }, d: { status: "correct" } }), "d")).toEqual({
      done: 2,
      solved: true,
    });
    expect(parseLocalProgress("{bad", "d")).toBeNull();
  });
});

describe("excerptOf", () => {
  it("keeps short text and cuts long text at a word", () => {
    expect(excerptOf("A short  statement.")).toBe("A short statement.");
    const long = "word ".repeat(60);
    const out = excerptOf(long, 50);
    expect(out.endsWith("…")).toBe(true);
    expect(out.length).toBeLessThanOrEqual(51);
    expect(out).not.toMatch(/ …$/);
  });
});
