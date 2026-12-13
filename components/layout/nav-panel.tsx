"use client";

import { useCallback, useEffect, useRef } from "react";
import { clsx } from "clsx";
import styles from "./nav.module.css";

/**
 * Arrow-key movement shared by the nav panels. A panel holds panes
 * (`data-nav-pane`) and each pane holds rows (`data-nav-row`):
 *   ↑ ↓ Home End   move between rows of the pane
 *   → ←            move to the next or previous pane (mirrored in RTL),
 *                  landing on its active row
 * Tab keeps working as usual, so nothing here is required to reach a link.
 */
export function handlePaneKeys(e: React.KeyboardEvent<HTMLElement>): void {
  const row = (e.target as HTMLElement).closest<HTMLElement>("[data-nav-row]");
  const pane = row?.closest<HTMLElement>("[data-nav-pane]");
  if (!row || !pane) return;

  const rows = Array.from(pane.querySelectorAll<HTMLElement>("[data-nav-row]"));
  const at = rows.indexOf(row);
  let target: HTMLElement | undefined;

  switch (e.key) {
    case "ArrowDown":
      target = rows[Math.min(at + 1, rows.length - 1)];
      break;
    case "ArrowUp":
      target = rows[Math.max(at - 1, 0)];
      break;
    case "Home":
      target = rows[0];
      break;
    case "End":
      target = rows[rows.length - 1];
      break;
    case "ArrowRight":
    case "ArrowLeft": {
      const rtl = getComputedStyle(pane).direction === "rtl";
      const forward = (e.key === "ArrowRight") !== rtl;
      const panes = Array.from(
        e.currentTarget.querySelectorAll<HTMLElement>("[data-nav-pane]"),
      );
      const next = panes[panes.indexOf(pane) + (forward ? 1 : -1)];
      target =
        next?.querySelector<HTMLElement>('[data-nav-row][data-active="true"]') ??
        next?.querySelector<HTMLElement>("[data-nav-row]") ??
        undefined;
      break;
    }
    default:
      return;
  }

  if (target) {
    e.preventDefault();
    target.focus();
  }
}

/**
 * Activates a row a moment after the pointer lands on it. The pause lets a
 * pointer travel diagonally across other rows on its way to the next pane
 * without switching what that pane shows.
 */
export function useHoverActivate<T>(activate: (value: T) => void, delay = 90) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancel = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }, []);
  useEffect(() => cancel, [cancel]);

  const hover = useCallback(
    (value: T) => (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancel();
      timer.current = setTimeout(() => activate(value), delay);
    },
    [activate, cancel, delay],
  );

  return { hover, cancel };
}

interface NavPanelProps {
  id: string;
  label: string;
  children: React.ReactNode;
  onPointerEnter?: (e: React.PointerEvent) => void;
  onPointerLeave?: (e: React.PointerEvent) => void;
}

/** The rounded surface that drops under the pill. Mounted only while open. */
export function NavPanel({
  id,
  label,
  children,
  onPointerEnter,
  onPointerLeave,
}: NavPanelProps) {
  return (
    <div
      id={id}
      role="group"
      aria-label={label}
      className={clsx(styles.panel, "pointer-events-auto")}
      onKeyDown={handlePaneKeys}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </div>
  );
}
