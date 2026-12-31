import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { isPublished } from "@/lib/seo/published";

it("the panel links to live topics only", () => {
  const panel = readFileSync("components/playgrounds/phase-lab/side-panel.tsx", "utf8");
  const links = [...panel.matchAll(/href: "\/([^"]+)"/g)].map((m) => m[1]);
  expect(links.length).toBeGreaterThan(5);
  expect(links.filter((slug) => !isPublished("topic", slug))).toEqual([]);
});
