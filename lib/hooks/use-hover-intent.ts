"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Delayed enter and leave for hover-driven UI, so a pointer passing over a
 * trigger does not open it and a pointer crossing a gap does not close it.
 *
 * `enter(fn)` runs `fn` after `openDelay` unless the pointer leaves first;
 * `leave(fn)` runs `fn` after `closeDelay` unless the pointer comes back.
 * Touch and pen are ignored by callers (they pass mouse events only).
 */
export function useHoverIntent({
  openDelay = 120,
  closeDelay = 200,
}: { openDelay?: number; closeDelay?: number } = {}) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancel = useCallback(() => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  }, []);

  const enter = useCallback(
    (fn: () => void) => {
      cancel();
      timer.current = setTimeout(fn, openDelay);
    },
    [cancel, openDelay],
  );

  const leave = useCallback(
    (fn: () => void) => {
      cancel();
      timer.current = setTimeout(fn, closeDelay);
    },
    [cancel, closeDelay],
  );

  useEffect(() => cancel, [cancel]);

  return { enter, leave, cancel };
}
