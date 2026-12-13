"use client";

import { useEffect, useState } from "react";

export interface ScrollState {
  /** Past the first few pixels: the page is no longer at its top. */
  scrolled: boolean;
  /** Past the page's header area. */
  deep: boolean;
  /** The last meaningful movement was downward. */
  down: boolean;
}

const AT_TOP: ScrollState = { scrolled: false, deep: false, down: false };

/**
 * Coarse scroll position and direction for the window, from one passive
 * listener throttled to animation frames. State only changes when one of the
 * three flags flips, so consumers do not re-render on every scroll event.
 */
export function useScrollDirection({
  scrolledAt = 24,
  deepAt = 400,
  jitter = 6,
}: { scrolledAt?: number; deepAt?: number; jitter?: number } = {}): ScrollState {
  const [state, setState] = useState<ScrollState>(AT_TOP);

  useEffect(() => {
    let lastY = window.scrollY;
    let down = false;
    let frame = 0;

    const read = () => {
      frame = 0;
      const y = Math.max(window.scrollY, 0);
      // Ignore sub-`jitter` movement (trackpad noise, rubber-banding).
      if (Math.abs(y - lastY) >= jitter) {
        down = y > lastY;
        lastY = y;
      }
      const next: ScrollState = {
        scrolled: y > scrolledAt,
        deep: y > deepAt,
        down: down && y > scrolledAt,
      };
      setState((prev) =>
        prev.scrolled === next.scrolled &&
        prev.deep === next.deep &&
        prev.down === next.down
          ? prev
          : next,
      );
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [scrolledAt, deepAt, jitter]);

  return state;
}
