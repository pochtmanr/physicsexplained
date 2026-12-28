import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  const common = (await import(`../messages/${locale}/common.json`)).default;
  const home = (await import(`../messages/${locale}/home.json`)).default;
  const about = (await import(`../messages/${locale}/about.json`)).default;
  const legal = (await import(`../messages/${locale}/legal.json`)).default;
  const app = (await import(`../messages/${locale}/app.json`)).default;
  // A playground whose Hebrew is still being written shows English, not keys.
  const play =
    locale === routing.defaultLocale
      ? (await import(`../messages/${locale}/play.json`)).default
      : fillMissing(
          (await import(`../messages/${locale}/play.json`)).default,
          (await import(`../messages/${routing.defaultLocale}/play.json`)).default,
        );
  const scenes = (await import(`../messages/${locale}/scenes.json`)).default;
  const dashboard = (await import(`../messages/${locale}/dashboard.json`)).default;
  // Read on the server only (the Library page); not sent to the browser.
  const library = (await import(`../messages/${locale}/library.json`)).default;
  // Read on the server only (the blog's pages); client parts get their words as props.
  const blog = (await import(`../messages/${locale}/blog.json`)).default;
  // Read on the server only (the Support page); its form gets its words as props.
  const support = (await import(`../messages/${locale}/support.json`)).default;

  return {
    locale,
    messages: { common, home, about, legal, app, play, scenes, dashboard, library, blog, support },
  };
});

/** Copies into `target` every key of `fallback` that `target` lacks, at any depth. */
function fillMissing(target: unknown, fallback: unknown): unknown {
  if (target === undefined) return fallback;
  if (!isPlainObject(target) || !isPlainObject(fallback)) return target;
  const out: Record<string, unknown> = { ...target };
  for (const [key, value] of Object.entries(fallback)) out[key] = fillMissing(target[key], value);
  return out;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
