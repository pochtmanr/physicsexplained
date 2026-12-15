"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Whether the element is on screen, widened by `margin` (CSS margin syntax,
 * e.g. "120px"). A plain IntersectionObserver, so the home page does not need
 * an animation library just to know what is visible.
 */
export function useInViewport(ref: RefObject<Element | null>, margin = "0px"): boolean {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries.some((e) => e.isIntersecting)),
      { rootMargin: margin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, margin]);

  return visible;
}
