"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { NextIntlClientProvider, useLocale, useMessages, useTimeZone } from "next-intl";
import { defaultLocale, locales } from "@/i18n/config";

/**
 * The text of every figure (`messages/<locale>/scenes.json`, over 1 MB) is not
 * sent with the page. Figures only ever render in the browser, so the first one
 * to mount fetches the file as its own cached chunk and every later figure
 * reuses it. Sending it in the HTML put a megabyte in front of the article on
 * every page, and Googlebot reads only the first 2 MB.
 *
 * The locale layout still sends the few `scenes` keys that render on the
 * server (`card`, `guide`).
 */
type SceneText = Record<string, unknown>;

const loaded = new Map<string, SceneText>();
const pending = new Map<string, Promise<SceneText>>();

function known(locale: string): string {
  return (locales as readonly string[]).includes(locale) ? locale : defaultLocale;
}

export function loadSceneText(locale: string): Promise<SceneText> {
  const key = known(locale);
  const ready = loaded.get(key);
  if (ready) return Promise.resolve(ready);
  let request = pending.get(key);
  if (!request) {
    request = import(`../../messages/${key}/scenes.json`).then(
      (m: { default: SceneText }) => {
        loaded.set(key, m.default);
        pending.delete(key);
        return m.default;
      },
      (error: unknown) => {
        // Let the next figure to mount try again.
        pending.delete(key);
        throw error;
      },
    );
    pending.set(key, request);
  }
  return request;
}

/** Starts the fetch early, beside a figure's own chunk. Browser only. */
export function preloadSceneText(): void {
  if (typeof document === "undefined") return;
  loadSceneText(document.documentElement.lang || defaultLocale).catch(() => {});
}

/** Gives the figures below their text; shows `fallback` until it has arrived. */
export function SceneText({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  const locale = useLocale();
  const timeZone = useTimeZone();
  const parent = useMessages();
  const [, setArrived] = useState(0);
  const scenes = loaded.get(known(locale));

  useEffect(() => {
    if (scenes) return;
    let live = true;
    loadSceneText(locale).then(
      () => live && setArrived((n) => n + 1),
      () => {},
    );
    return () => {
      live = false;
    };
  }, [locale, scenes]);

  const messages = useMemo(
    () =>
      scenes
        ? { ...parent, scenes: { ...(parent.scenes as SceneText | undefined), ...scenes } }
        : null,
    [parent, scenes],
  );

  if (!messages) return fallback;
  return (
    <NextIntlClientProvider locale={locale} timeZone={timeZone} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
