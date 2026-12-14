"use client";
import { useEffect } from "react";

// Below this the visual viewport is only losing a browser toolbar, not a keyboard.
const KEYBOARD_MIN_PX = 80;

/**
 * Tells the page how much of the screen the on-screen keyboard covers: while
 * it is up, `<html>` carries `data-keyboard="open"` and `--kb-inset` (px).
 * Layouts that fill the screen (the Ask card) shrink by it and the phone tab
 * bar steps aside, so the message box stays in view on iOS, where the layout
 * viewport does not resize for the keyboard.
 */
export function useKeyboardInset() {
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const root = document.documentElement;
    let raf = 0;

    const clear = () => {
      root.style.removeProperty("--kb-inset");
      delete root.dataset.keyboard;
    };
    const apply = () => {
      // A pinch-zoom also shrinks the visual viewport; that is not a keyboard.
      const inset = vv.scale > 1.01 ? 0 : window.innerHeight - vv.height;
      if (inset > KEYBOARD_MIN_PX) {
        root.style.setProperty("--kb-inset", `${Math.round(inset)}px`);
        root.dataset.keyboard = "open";
      } else {
        clear();
      }
    };
    const onChange = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(apply);
    };

    apply();
    vv.addEventListener("resize", onChange);
    return () => {
      cancelAnimationFrame(raf);
      vv.removeEventListener("resize", onChange);
      clear();
    };
  }, []);
}
