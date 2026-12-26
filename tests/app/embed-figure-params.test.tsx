import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import common from "@/messages/en/common.json";
import scenes from "@/messages/en/scenes.json";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
  usePathname: () => "/embed/figure/DampedPendulumScene",
}));
vi.mock("@/i18n/navigation", () => ({
  usePathname: () => "/embed/figure/DampedPendulumScene",
  useRouter: () => ({ push: vi.fn() }),
}));
vi.mock("next-intl/server", () => ({
  setRequestLocale: () => {},
  getTranslations: async () => (key: string) => key,
}));
const seen = vi.hoisted(() => ({ props: [] as Record<string, unknown>[] }));
vi.mock("@/lib/content/simulation-registry", () => {
  const Scene = (props: Record<string, unknown>) => {
    seen.props.push(props);
    return <div data-testid="scene">{JSON.stringify(props)}</div>;
  };
  return { SIMULATION_REGISTRY: { DampedPendulumScene: Scene, ActionReactionScene: Scene } };
});

import EmbedFigurePage from "@/app/[locale]/embed/figure/[sceneId]/page";
import { GENERATED_SCENE_META } from "@/lib/ask/scene-meta.generated";
import { encodeFigureParams } from "@/lib/embed/figure-params";

const b64 = (value: unknown) => Buffer.from(JSON.stringify(value)).toString("base64url");

async function open(sceneId: string, query: string) {
  window.history.replaceState(null, "", `/embed/figure/${sceneId}${query}`);
  const page = await EmbedFigurePage({ params: Promise.resolve({ locale: "en", sceneId }) });
  render(
    <NextIntlClientProvider locale="en" messages={{ common, scenes }}>
      {page}
    </NextIntlClientProvider>,
  );
}

/** Long enough for the schema's code to load and the figure to be drawn again, had anything been accepted. */
const settle = () => new Promise((resolve) => setTimeout(resolve, 150));
const last = () => seen.props.at(-1);

afterEach(() => {
  cleanup();
  seen.props = [];
  window.history.replaceState(null, "", "/");
});

describe("/embed/figure/[sceneId]?p=", () => {
  const defaults = GENERATED_SCENE_META.DampedPendulumScene.defaultProps ?? {};

  it("starts the figure with settings that pass the scene's schema, over the article's props", async () => {
    await open("DampedPendulumScene", `?theme=dark&p=${encodeFigureParams({ theta0: 1.2, length: 2 })}`);
    await waitFor(() => expect(last()).toEqual({ ...defaults, theta0: 1.2, length: 2 }));
    expect(screen.getAllByTestId("scene")).toHaveLength(1);
  });

  it("runs the article's figure without the query", async () => {
    await open("DampedPendulumScene", "");
    await settle();
    expect(last()).toEqual(defaults);
  });

  it.each([
    ["out of range", b64({ theta0: 99 })],
    ["an unknown prop", b64({ theta0: 1, dangerouslySetInnerHTML: { __html: "<img onerror=alert(1)>" } })],
    ["a wrong type", b64({ length: "2" })],
    ["not base64url", "%3Cscript%3E"],
    ["not JSON", "bm90IGpzb24"],
    ["children", b64({ children: "x" })],
  ])("ignores a value that is %s", async (_name, value) => {
    await open("DampedPendulumScene", `?p=${value}`);
    await settle();
    expect(last()).toEqual(defaults);
    expect(seen.props.every((props) => JSON.stringify(props) === JSON.stringify(defaults))).toBe(true);
  });

  it("does not read the query for a scene that takes no settings", async () => {
    await open("ActionReactionScene", `?p=${b64({ theta0: 1.2 })}`);
    await settle();
    expect(last()).toEqual(GENERATED_SCENE_META.ActionReactionScene.defaultProps ?? {});
  });
});
