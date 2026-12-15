import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { useState } from "react";
import scenes from "@/messages/en/scenes.json";
import common from "@/messages/en/common.json";
import { SceneCard } from "@/components/layout/scene-card";
import { useSceneView } from "@/components/physics/_shared/scene-tokens";

vi.mock("@/i18n/navigation", () => ({
  usePathname: () => "/classical-mechanics/kepler",
  useRouter: () => ({ push: vi.fn() }),
}));

let mounts = 0;

function Counter() {
  const [n, setN] = useState(() => {
    mounts += 1;
    return 0;
  });
  const view = useSceneView();
  return (
    <button
      onClick={() => setN((v) => v + 1)}
      data-expanded={view.expanded}
      data-scale={view.scale}
    >
      count {n}
    </button>
  );
}

// The app's React root is `document` (Next.js App Router), so the popup, which
// is portaled to <body>, is inside the root. Mirror that here: with the
// default detached container, a scene moved into the popup would sit outside
// the root and React would not deliver its events.
function renderCard() {
  return render(
    <NextIntlClientProvider locale="en" messages={{ scenes, common }}>
      <SceneCard caption="FIG.01 — test">
        <Counter />
      </SceneCard>
    </NextIntlClientProvider>,
    { container: document.body },
  );
}

afterEach(() => {
  cleanup();
  mounts = 0;
});

describe("SceneCard full view", () => {
  it("enlarges the scene in full view on a large window, and only there", () => {
    const { innerWidth, innerHeight } = window;
    Object.assign(window, { innerWidth: 2560, innerHeight: 1440 });
    try {
      renderCard();
      expect(screen.getByRole("button", { name: /count 0/ })).toHaveAttribute("data-scale", "1");
      fireEvent.click(screen.getByRole("button", { name: "Expand figure" }));
      const dialog = screen.getByRole("dialog");
      expect(within(dialog).getByRole("button", { name: /count 0/ })).toHaveAttribute(
        "data-scale",
        "1.5",
      );
      // The popup's own text and the guide follow the damped scale.
      const panel = dialog.querySelector<HTMLElement>(".figure-popup-panel")!;
      expect(panel.style.getPropertyValue("--figure-text-scale")).toBe("1.25");
      fireEvent.keyDown(window, { key: "Escape" });
      expect(screen.getByRole("button", { name: /count 0/ })).toHaveAttribute("data-scale", "1");
    } finally {
      Object.assign(window, { innerWidth, innerHeight });
    }
  });

  it("shows only the title in the article, and the whole text above the opened figure", () => {
    render(
      <NextIntlClientProvider locale="en" messages={{ scenes, common }}>
        <SceneCard caption="FIG.16c — Stern's experiment. Molecules leave the hot oven.">
          <Counter />
        </SceneCard>
      </NextIntlClientProvider>,
      { container: document.body },
    );
    expect(screen.getByText("FIG.16c — Stern's experiment")).toBeInTheDocument();
    expect(screen.queryByText(/hot oven/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Expand figure" }));
    const dialog = within(screen.getByRole("dialog"));
    const title = dialog.getByRole("heading", { name: "Stern's experiment" });
    const text = dialog.getByText("Molecules leave the hot oven.");
    const scene = dialog.getByRole("button", { name: /count 0/ });
    const follows = Node.DOCUMENT_POSITION_FOLLOWING;
    expect(title.compareDocumentPosition(text) & follows).toBeTruthy();
    expect(text.compareDocumentPosition(scene) & follows).toBeTruthy();
  });

  it("keeps the scene's state when expanding and closing", () => {
    renderCard();
    // The scene mounts once on first render — no second mount behind a portal.
    expect(mounts).toBe(1);
    fireEvent.click(screen.getByRole("button", { name: /count 0/ }));
    fireEvent.click(screen.getByRole("button", { name: /count 1/ }));
    expect(screen.getByRole("button", { name: /count 2/ })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Expand figure" }));
    const dialog = screen.getByRole("dialog", { name: "FIG.01 — test" });
    // Same live element, now inside the dialog, state intact.
    const inDialog = within(dialog).getByRole("button", { name: /count 2/ });
    expect(inDialog).toHaveAttribute("data-expanded", "true");
    fireEvent.click(inDialog);
    expect(within(dialog).getByRole("button", { name: /count 3/ })).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    const back = screen.getByRole("button", { name: /count 3/ });
    expect(back).toHaveAttribute("data-expanded", "false");
    expect(back.closest("figure")).not.toBeNull();
    expect(mounts).toBe(1);
  });

  it("closes on Escape and returns focus to the expand button", () => {
    renderCard();
    const expand = screen.getByRole("button", { name: "Expand figure" });
    fireEvent.click(expand);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.activeElement).toBe(expand);
  });

  it("renders the scene exactly once at a time", () => {
    renderCard();
    fireEvent.click(screen.getByRole("button", { name: "Expand figure" }));
    expect(screen.getAllByRole("button", { name: /count/ })).toHaveLength(1);
  });

  it("unmounts cleanly while expanded", () => {
    const { unmount } = renderCard();
    fireEvent.click(screen.getByRole("button", { name: "Expand figure" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(() => unmount()).not.toThrow();
    expect(document.querySelector("[role=dialog]")).toBeNull();
    expect(document.body.style.overflow).toBe("");
  });

  it("omits the expand button when not expandable", () => {
    render(
      <NextIntlClientProvider locale="en" messages={{ scenes, common }}>
        <SceneCard caption="FIG.02" expandable={false}>
          <Counter />
        </SceneCard>
      </NextIntlClientProvider>,
    );
    expect(screen.queryByRole("button", { name: "Expand figure" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /count 0/ })).toBeInTheDocument();
  });
});

describe("SceneCard guide", () => {
  function renderWithGuide() {
    return render(
      <NextIntlClientProvider locale="en" messages={{ scenes, common }}>
        <SceneCard caption="FIG.01 — test" guide={<a href="/dictionary/derivative">derivative</a>}>
          <Counter />
        </SceneCard>
      </NextIntlClientProvider>,
      { container: document.body },
    );
  }

  /** Pretend the window is wide (room for the guide beside the figure) or not. */
  function stubLayout(beside: boolean) {
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: beside, addEventListener() {}, removeEventListener() {} })),
    );
  }

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("always opens with the guide, under the figure on a small screen", () => {
    stubLayout(false);
    renderWithGuide();
    fireEvent.click(screen.getByRole("button", { name: "Expand figure" }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("link", { name: "derivative" })).toBeInTheDocument();
    expect(dialog.querySelector(".figure-popup-guide")).toHaveAttribute("data-flow", "stacked");
  });

  it("always opens with the guide, beside the figure on a wide screen", () => {
    stubLayout(true);
    renderWithGuide();
    fireEvent.click(screen.getByRole("button", { name: "Expand figure" }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("link", { name: "derivative" })).toBeInTheDocument();
    expect(dialog.querySelector(".figure-popup-guide")).toHaveAttribute("data-flow", "beside");
    // The scene is still the one instance throughout.
    expect(mounts).toBe(1);
  });

  it("has no guide toggle anywhere", () => {
    stubLayout(true);
    renderWithGuide();
    expect(screen.queryByRole("button", { name: /guide/i })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Expand figure" }));
    expect(within(screen.getByRole("dialog")).queryByRole("button", { name: /guide/i })).toBeNull();
  });
});

describe("SceneCard controls", () => {
  it("offers Share, Save and Close in full view, in that order", () => {
    renderCard();
    fireEvent.click(screen.getByRole("button", { name: "Expand figure" }));
    const names = within(screen.getByRole("dialog"))
      .getAllByRole("button")
      .map((b) => b.getAttribute("aria-label"))
      .filter((n) => n === "Share" || n === "Save" || n === "Close");
    expect(names).toEqual(["Share", "Save", "Close"]);
  });

  it("folds Save and Share into a ⋯ menu for phones", () => {
    renderCard();
    const more = screen.getByRole("button", { name: "More" });
    expect(more).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(more);
    const menu = screen.getByRole("menu");
    const rows = within(menu).getAllByRole("menuitem");
    expect(rows.map((r) => r.textContent)).toEqual(["Save", "Share"]);
    expect(rows[0]).toHaveFocus();
    fireEvent.keyDown(menu, { key: "ArrowDown" });
    expect(rows[1]).toHaveFocus();
    fireEvent.keyDown(menu, { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
    expect(more).toHaveFocus();
  });

  it("copies the figure's link where there is no share sheet", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    renderCard();
    fireEvent.click(screen.getByRole("button", { name: "Share" }));
    await screen.findByText("Link copied");
    expect(writeText).toHaveBeenCalledWith(expect.stringMatching(/#fig-01$/));
    Reflect.deleteProperty(navigator, "clipboard");
  });
});
