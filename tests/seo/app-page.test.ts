import { describe, expect, it } from "vitest";
import en from "@/messages/en/app.json";
import he from "@/messages/he/app.json";
import { buildIosAppJsonLd } from "@/lib/seo/jsonld";

/** Every key path of a messages object, e.g. `faq.items.free.q`. */
function keyPaths(value: unknown, prefix = ""): string[] {
  if (typeof value !== "object" || value === null) return [prefix];
  return Object.entries(value).flatMap(([k, v]) => keyPaths(v, prefix ? `${prefix}.${k}` : k));
}

describe("the app page", () => {
  it.each([
    ["en", en],
    ["he", he],
  ])("has a search title and description within the limits (%s)", (_locale, messages) => {
    expect(messages.meta.title.length).toBeLessThanOrEqual(60);
    expect(messages.meta.description.length).toBeGreaterThanOrEqual(120);
    expect(messages.meta.description.length).toBeLessThanOrEqual(160);
    expect(messages.meta.title).toContain("iPhone");
    expect(messages.meta.title).toContain("iPad");
  });

  it("has every string in Hebrew", () => {
    expect(keyPaths(he).sort()).toEqual(keyPaths(en).sort());
  });

  it("describes the app with the site's page as url and the store as installUrl", () => {
    const app = buildIosAppJsonLd({
      pageUrl: "https://physics.it.com/app",
      inLanguage: "en",
      screenshots: ["https://physics.it.com/images/app/home-iphone.avif"],
    });
    expect(app.url).toBe("https://physics.it.com/app");
    expect(app.installUrl).toContain("apps.apple.com");
    expect(app.screenshot).toHaveLength(1);
    expect(app.offers).toMatchObject({ price: "0" });
    // No ratings are published: none may be claimed.
    expect(app).not.toHaveProperty("aggregateRating");
  });
});
