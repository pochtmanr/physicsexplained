import { expect, it } from "vitest";
// @ts-expect-error A plain JavaScript file, with no types of its own.
import config from "@/next.config.mjs";

it("sends old shared simulation links to /run, keeping the language, and leaves the page itself alone", async () => {
  const all = (await (config as { redirects: () => Promise<{ source: string; destination: string; has?: unknown; permanent: boolean }[]> }).redirects()).filter(
    (r) => r.source.includes("/play/"),
  );
  expect(all).toEqual([
    { source: "/play/:slug", destination: "/play/:slug/run", has: [{ type: "query", key: "s" }], permanent: false },
    { source: "/:locale(en|he)/play/:slug", destination: "/:locale/play/:slug/run", has: [{ type: "query", key: "s" }], permanent: false },
  ]);
});
