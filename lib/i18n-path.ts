import { defaultLocale } from "@/i18n/config";

/**
 * The site path of a page in one language: English has no prefix, every other
 * language sits under `/<locale>`. A link written as `/en/...` works only
 * through a temporary redirect, and search engines index it as a second copy
 * of the page.
 */
export function localePath(locale: string, path: string): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean || "/";
  return `/${locale}${clean}`;
}
