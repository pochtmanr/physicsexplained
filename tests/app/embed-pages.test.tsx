import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";
import common from "@/messages/en/common.json";
import commonHe from "@/messages/he/common.json";
import scenes from "@/messages/en/scenes.json";
import play from "@/messages/en/play.json";

class NotFound extends Error {}

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new NotFound("NEXT_NOT_FOUND");
  },
  usePathname: () => "/embed/figure/DampedPendulumScene",
}));
vi.mock("@/i18n/navigation", () => ({
  usePathname: () => "/embed/figure/DampedPendulumScene",
  useRouter: () => ({ push: vi.fn() }),
}));
vi.mock("next-intl/server", () => ({
  setRequestLocale: () => {},
  getMessages: async () => ({ play }),
  getTranslations: async (arg?: string | { locale: string; namespace?: string }) => {
    const namespace = typeof arg === "string" ? arg : arg?.namespace;
    return (key: string) => {
      const path = [...(namespace ? namespace.split(".") : []), ...key.split(".")];
      const [group, ...rest] = path;
      let node: unknown = group === "play" ? play : group === "common" ? common : undefined;
      for (const part of rest) node = (node as Record<string, unknown> | undefined)?.[part];
      return typeof node === "string" ? node : key;
    };
  },
}));
// The real registry is two thousand lazy chunks; the page only needs the id to resolve.
const sceneProps = vi.hoisted(() => ({ seen: null as Record<string, unknown> | null }));
vi.mock("@/lib/content/simulation-registry", () => ({
  SIMULATION_REGISTRY: {
    DampedPendulumScene: (props: Record<string, unknown>) => {
      sceneProps.seen = props;
      return <div data-testid="scene">scene</div>;
    },
  },
}));
vi.mock("@/app/[locale]/play/[slug]/run/playground-loader", () => ({
  PlaygroundLoader: ({ slug }: { slug: string }) => <div data-testid="playground">{slug}</div>,
}));

import EmbedFigurePage, {
  generateMetadata as figureMetadata,
} from "@/app/[locale]/embed/figure/[sceneId]/page";
import EmbedPlaygroundPage, {
  generateMetadata as playMetadata,
} from "@/app/[locale]/embed/play/[slug]/page";
import { GENERATED_SCENE_META } from "@/lib/ask/scene-meta.generated";
import { EMBED_THEME_SCRIPT } from "@/lib/embed/paths";

const figure = (locale: string, sceneId: string) => ({ params: Promise.resolve({ locale, sceneId }) });
const playground = (locale: string, slug: string) => ({ params: Promise.resolve({ locale, slug }) });

function show(page: ReactNode) {
  return render(
    <NextIntlClientProvider locale="en" messages={{ common, scenes }}>
      {page}
    </NextIntlClientProvider>,
  );
}

afterEach(() => {
  cleanup();
  sceneProps.seen = null;
  vi.restoreAllMocks();
});

describe("/embed/figure/[sceneId]", () => {
  it("renders a known scene with its caption and a link to its article, and nothing else to click", async () => {
    show(await EmbedFigurePage(figure("en", "DampedPendulumScene")));
    expect(screen.getByTestId("scene")).toBeInTheDocument();
    expect(sceneProps.seen).toEqual(GENERATED_SCENE_META.DampedPendulumScene.defaultProps ?? {});
    expect(screen.getByText(/Damped pendulum|A pendulum with friction/)).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/FIG\./);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveTextContent("Open on Physics.explained");
    expect(links[0]).toHaveAttribute(
      "href",
      "https://physics.it.com/classical-mechanics/oscillators-everywhere",
    );
    expect(links[0]).toHaveAttribute("target", "_blank");
    // No Save, Share or full view, no form, nothing account-related.
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    expect(document.querySelector("form, input")).toBeNull();
  });

  it("links the Hebrew frame to the Hebrew article", async () => {
    show(await EmbedFigurePage(figure("he", "DampedPendulumScene")));
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "https://physics.it.com/he/classical-mechanics/oscillators-everywhere",
    );
  });

  it("shows the caption in Hebrew on the Hebrew frame, and in English on the English one", async () => {
    show(await EmbedFigurePage(figure("he", "DampedPendulumScene")));
    expect(document.body.textContent).toContain("מטוטלת מרוסנת");
    expect(document.body.textContent).not.toMatch(/FIG\./);
    cleanup();
    show(await EmbedFigurePage(figure("en", "DampedPendulumScene")));
    expect(document.body.textContent).not.toMatch(/[\u0590-\u05FF]/);
  });

  it("is noindex with the article as canonical", async () => {
    const meta = await figureMetadata(figure("en", "DampedPendulumScene"));
    expect(meta.robots).toEqual({ index: false, follow: true });
    expect(meta.alternates?.canonical).toBe(
      "https://physics.it.com/classical-mechanics/oscillators-everywhere",
    );
  });

  it.each(["NopeScene", "constructor", "__proto__", "toString", ""])(
    "is a 404 for the unknown id %j",
    async (sceneId) => {
      await expect(figureMetadata(figure("en", sceneId))).rejects.toBeInstanceOf(NotFound);
      await expect(EmbedFigurePage(figure("en", sceneId))).rejects.toBeInstanceOf(NotFound);
    },
  );

  it("is a 404 for an unknown locale", async () => {
    await expect(EmbedFigurePage(figure("fr", "DampedPendulumScene"))).rejects.toBeInstanceOf(NotFound);
  });
});

describe("/embed/play/[slug]", () => {
  it("renders a known playground with a link to its page", async () => {
    show(await EmbedPlaygroundPage(playground("en", "orbital-mechanics")));
    expect(screen.getByTestId("playground")).toHaveTextContent("orbital-mechanics");
    expect(screen.getByRole("link", { name: /Open on Physics\.explained/ })).toHaveAttribute(
      "href",
      "https://physics.it.com/play/orbital-mechanics/run",
    );
  });

  it("is noindex with the playground page as canonical", async () => {
    const meta = await playMetadata(playground("he", "orbital-mechanics"));
    expect(meta.robots).toEqual({ index: false, follow: true });
    expect(meta.alternates?.canonical).toBe("https://physics.it.com/he/play/orbital-mechanics");
  });

  it.each(["nope", "constructor", "__proto__"])("is a 404 for the unknown slug %j", async (slug) => {
    await expect(playMetadata(playground("en", slug))).rejects.toBeInstanceOf(NotFound);
    await expect(EmbedPlaygroundPage(playground("en", slug))).rejects.toBeInstanceOf(NotFound);
  });
});

describe("inside a frame", () => {
  it("never loads another page in the frame: a blocked new tab is handed to the widget", async () => {
    const parent = { postMessage: vi.fn() };
    vi.spyOn(window, "parent", "get").mockReturnValue(parent as unknown as Window);
    vi.spyOn(window, "open").mockReturnValue(null);

    show(await EmbedFigurePage(figure("en", "DampedPendulumScene")));
    const click = new MouseEvent("click", { bubbles: true, cancelable: true });
    screen.getByRole("link").dispatchEvent(click);

    expect(click.defaultPrevented).toBe(true);
    expect(parent.postMessage).toHaveBeenCalledWith(
      {
        source: "physics-embed",
        type: "open-link",
        url: "https://physics.it.com/classical-mechanics/oscillators-everywhere",
      },
      "*",
    );
  });

  it("opens the link in a new tab where the sandbox allows it, and then sends nothing", async () => {
    const parent = { postMessage: vi.fn() };
    vi.spyOn(window, "parent", "get").mockReturnValue(parent as unknown as Window);
    const open = vi.spyOn(window, "open").mockReturnValue({ opener: window } as unknown as Window);

    show(await EmbedFigurePage(figure("en", "DampedPendulumScene")));
    fireEvent.click(screen.getByRole("link"));

    expect(open).toHaveBeenCalledWith(
      "https://physics.it.com/classical-mechanics/oscillators-everywhere",
      "_blank",
    );
    expect(parent.postMessage).not.toHaveBeenCalledWith(
      expect.objectContaining({ type: "open-link" }),
      expect.anything(),
    );
  });
});

describe("embed text and theme", () => {
  it("has the strings in both languages", () => {
    expect(Object.keys(commonHe.embed).sort()).toEqual(Object.keys(common.embed).sort());
    for (const value of Object.values(commonHe.embed)) expect(value).toMatch(/[\u0590-\u05FF]/);
  });

  it("applies ?theme= without touching storage", () => {
    expect(EMBED_THEME_SCRIPT).toContain("data-theme");
    expect(EMBED_THEME_SCRIPT).not.toMatch(/localStorage|sessionStorage|cookie/);
  });
});
