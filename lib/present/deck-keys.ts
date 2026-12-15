/** What a key press asks of the slide deck; null leaves the key alone. */
export type DeckStep = 1 | -1 | "first" | "last" | "fullscreen" | null;

export interface KeyContext {
  /** Right-to-left page: the left arrow goes forward. */
  rtl: boolean;
  /** Focus is in a slider, a field or a menu, which use the keys themselves. */
  inControl: boolean;
  /** Focus is on a button or a link, which Space and Enter press. */
  onButton: boolean;
}

/**
 * Arrow keys, Space, Enter and Page Up / Page Down (what classroom clickers
 * send) move between slides; Home and End jump; F is full screen.
 */
export function stepForKey(key: string, { rtl, inControl, onButton }: KeyContext): DeckStep {
  if (inControl) return null;
  switch (key) {
    case "ArrowRight":
      return rtl ? -1 : 1;
    case "ArrowLeft":
      return rtl ? 1 : -1;
    case "PageDown":
    case "ArrowDown":
      return 1;
    case "PageUp":
    case "ArrowUp":
      return -1;
    case " ":
    case "Enter":
      return onButton ? null : 1;
    case "Home":
      return "first";
    case "End":
      return "last";
    case "f":
    case "F":
      return "fullscreen";
    default:
      return null;
  }
}

/** The slide a `#12` address names, from 0; null when it names none. */
export function slideFromHash(hash: string, total: number): number | null {
  const match = /^#(\d{1,4})$/.exec(hash);
  if (!match) return null;
  const n = Number(match[1]);
  return n >= 1 && n <= total ? n - 1 : null;
}
