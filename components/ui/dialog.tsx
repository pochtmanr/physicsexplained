"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import { X } from "@/components/ui/icons";
import { Button } from "./button";
import styles from "./dialog.module.css";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  /** Visible heading; also the dialog's accessible name. */
  title: ReactNode;
  /** Small cyan mono line above the title. */
  eyebrow?: ReactNode;
  description?: ReactNode;
  /** A picture across the top of the panel, above the title (decorative). */
  media?: ReactNode;
  children?: ReactNode;
  /** Actions row under the body (buttons). */
  footer?: ReactNode;
  /** "center" is a centred card; "sheet" docks to the bottom on small screens. */
  variant?: "center" | "sheet";
  size?: "sm" | "md" | "lg";
  /** aria-label for the close button. Omit to hide the close button. */
  closeLabel?: string;
  /** Tone of the dialog: "danger" tints the edge red for destructive confirms. */
  tone?: "default" | "danger";
  className?: string;
  /** Fade out when closed instead of vanishing. The content must stay in place while it does. */
  animateOut?: boolean;
}

/** As long as the closing animations in dialog.module.css. */
const CLOSE_MS = 180;

/** True while the dialog is open, and for `CLOSE_MS` after it closes. */
function useLinger(open: boolean, enabled: boolean): boolean {
  const [lingering, setLingering] = useState(open);
  useEffect(() => {
    if (open) {
      setLingering(true);
      return;
    }
    const timer = setTimeout(() => setLingering(false), CLOSE_MS);
    return () => clearTimeout(timer);
  }, [open]);
  return open || (enabled && lingering);
}

/**
 * The site's modal: a rounded shell over a blurred backdrop, with a focus
 * trap, Esc to close, scroll lock and focus restore. Same surfaces as the
 * page sections (shell, then a tray for the body when content needs it).
 */
export function Dialog({
  open,
  onClose,
  title,
  eyebrow,
  description,
  media,
  children,
  footer,
  variant = "center",
  size = "md",
  closeLabel,
  tone = "default",
  className,
  animateOut = false,
}: DialogProps) {
  const present = useLinger(open, animateOut);
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const first = panel?.querySelector<HTMLElement>("[data-autofocus]") ??
      panel?.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? panel)?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const head = items[0];
      const tail = items[items.length - 1];
      if (e.shiftKey && document.activeElement === head) {
        e.preventDefault();
        tail.focus();
      } else if (!e.shiftKey && document.activeElement === tail) {
        e.preventDefault();
        head.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [open]);

  if (!present || typeof document === "undefined") return null;

  return createPortal(
    <div className={clsx(styles.root, variant === "sheet" && styles.sheet, !open && styles.closing)}>
      <div className={styles.backdrop} aria-hidden="true" onClick={onClose} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={clsx(styles.panel, styles[size], tone === "danger" && styles.danger, className)}
      >
        {media ? (
          <div className={styles.media} aria-hidden="true">
            {media}
          </div>
        ) : null}
        <header className={styles.header}>
          <div className="min-w-0">
            {eyebrow ? (
              <p className="ui-eyebrow text-xs text-[var(--color-cyan-dim)]">
                {eyebrow}
              </p>
            ) : null}
            <h2
              id={titleId}
              className={clsx(
                "text-2xl leading-tight tracking-tight text-[var(--color-fg-0)] md:text-[1.75rem]",
                eyebrow && "mt-2",
              )}
            >
              {title}
            </h2>
            {description ? (
              <p id={descId} className="mt-2 text-base leading-relaxed text-[var(--color-fg-2)]">
                {description}
              </p>
            ) : null}
          </div>
          {closeLabel ? (
            <Button variant="icon" size="icon" onClick={onClose} aria-label={closeLabel} className="shrink-0">
              <X size={16} aria-hidden="true" />
            </Button>
          ) : null}
        </header>
        {children ? <div className={styles.body}>{children}</div> : null}
        {footer ? <footer className={styles.footer}>{footer}</footer> : null}
      </div>
    </div>,
    document.body,
  );
}
