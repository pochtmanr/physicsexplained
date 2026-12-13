import { afterEach, describe, expect, it, vi } from "vitest";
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

const groups = getTrainGroups();

function renderList(solved?: string[]) {
  return render(
    <NextIntlClientProvider locale="en" messages={{ common, dashboard }}>
      <TrainList groups={groups} solved={solved} />
    </NextIntlClientProvider>,
  );
}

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

    fireEvent.click(screen.getByRole("button", { name: "Hide solved" }));
    expect(screen.getAllByRole("article")).toHaveLength(PROBLEMS.length - 1);
  });
});
