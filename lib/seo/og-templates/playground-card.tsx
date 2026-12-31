import { getPlaygroundInfo } from "@/lib/content/playgrounds";
import { PLAYGROUND_PAGES, textIn } from "@/lib/content/playground-pages";
import { renderCard } from "./shared";

// Written out one by one: the bundler only packs files it can see by name.
export const PLAYGROUND_OG_PICTURES: Readonly<Record<string, URL>> = {
  "black-hole": new URL("./play/black-hole.jpg", import.meta.url),
  "electric-field-lab": new URL("./play/electric-field-lab.jpg", import.meta.url),
  "gas-lab": new URL("./play/gas-lab.jpg", import.meta.url),
  "matter-wave-lab": new URL("./play/matter-wave-lab.jpg", import.meta.url),
  "motion-lab": new URL("./play/motion-lab.jpg", import.meta.url),
  "orbital-mechanics": new URL("./play/orbital-mechanics.jpg", import.meta.url),
  "phase-lab": new URL("./play/phase-lab.jpg", import.meta.url),
  "quantum-light-lab": new URL("./play/quantum-light-lab.jpg", import.meta.url),
  "relativity-lab": new URL("./play/relativity-lab.jpg", import.meta.url),
  spacecraft: new URL("./play/spacecraft.jpg", import.meta.url),
  wormhole: new URL("./play/wormhole.jpg", import.meta.url),
};

async function pictureData(slug: string): Promise<string | undefined> {
  const url = PLAYGROUND_OG_PICTURES[slug];
  if (!url) return undefined;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(String(response.status));
    return `data:image/jpeg;base64,${Buffer.from(await response.arrayBuffer()).toString("base64")}`;
  } catch (err) {
    // The card is still drawn, on the plain background.
    console.error("[og] playground picture not loaded:", slug, err);
    return undefined;
  }
}

/** A playground's share image: its name and what it is, over its own picture. */
export async function playgroundOgImage({ slug, locale, title }: { slug: string; locale: string; title: string }) {
  const page = getPlaygroundInfo(slug) ? PLAYGROUND_PAGES[slug] : undefined;
  if (!page) return renderCard({ locale, eyebrow: "physics", title: "physics" });
  return renderCard({
    locale,
    eyebrow: "§ Playground",
    title,
    subtitle: textIn(page.tagline, locale),
    picture: await pictureData(slug),
  });
}
