"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useLocale } from "next-intl";
import { defaultLocale, locales } from "@/i18n/config";
import { MoreMessages } from "./more-messages";

/**
 * The playgrounds' text (`messages/<locale>/play.json`) for a playground shown
 * outside /play, as a figure in an article or in Ask. Pages under /play get it
 * from their layout; everywhere else it is fetched in the browser the first
 * time such a figure mounts, the way figure text is (scene-text.tsx).
 */
type PlayMessages = Record<string, unknown>;

const loaded = new Map<string, PlayMessages>();
const pending = new Map<string, Promise<PlayMessages>>();

function known(locale: string): string {
  return (locales as readonly string[]).includes(locale) ? locale : defaultLocale;
}

function loadPlayText(locale: string): Promise<PlayMessages> {
  const key = known(locale);
  const ready = loaded.get(key);
  if (ready) return Promise.resolve(ready);
  let request = pending.get(key);
  if (!request) {
    request = import(`../../messages/${key}/play.json`).then(
      (m: { default: PlayMessages }) => {
        loaded.set(key, m.default);
        pending.delete(key);
        return m.default;
      },
      (error: unknown) => {
        // Let the next playground to mount try again.
        pending.delete(key);
        throw error;
      },
    );
    pending.set(key, request);
  }
  return request;
}

/** Gives the playground below its text; shows `fallback` until it has arrived. */
export function PlayText({ children, fallback = null }: { children: ReactNode; fallback?: ReactNode }) {
  const locale = useLocale();
  const [messages, setMessages] = useState(() => {
    const play = loaded.get(known(locale));
    return play ? { play } : null;
  });

  useEffect(() => {
    let live = true;
    loadPlayText(locale).then(
      (play) => live && setMessages((now) => (now?.play === play ? now : { play })),
      () => {},
    );
    return () => {
      live = false;
    };
  }, [locale]);

  if (!messages) return fallback;
  return <MoreMessages messages={messages}>{children}</MoreMessages>;
}
