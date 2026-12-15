"use client";
import { useRef } from "react";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import type { ChoiceId } from "@/lib/content/types";
import { MathText } from "./math-text";

interface Props {
  name: string;
  options: readonly { id: ChoiceId; text: string }[];
  value: ChoiceId | "";
  /** Options already tried and found wrong. */
  rejected: readonly ChoiceId[];
  disabled?: boolean;
  describedBy?: string;
  onChange: (id: ChoiceId) => void;
  onSubmit: () => void;
}

/**
 * Four full-width options as a radio group. Arrow keys move between options
 * (Left/Right follow the reading direction), 1–4 pick one, Enter checks.
 */
export function AnswerChoice({ name, options, value, rejected, disabled, describedBy, onChange, onSubmit }: Props) {
  const t = useTranslations("common.problems");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  // One tab stop: the chosen option, or the first when nothing is chosen.
  const tabIndexOf = (i: number) => (value ? options[i].id === value : i === 0) ? 0 : -1;

  function move(from: number, delta: number) {
    const next = (from + delta + options.length) % options.length;
    onChange(options[next].id);
    refs.current[next]?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, i: number) {
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    switch (e.key) {
      case "ArrowDown": e.preventDefault(); move(i, 1); break;
      case "ArrowUp": e.preventDefault(); move(i, -1); break;
      case "ArrowRight": e.preventDefault(); move(i, rtl ? -1 : 1); break;
      case "ArrowLeft": e.preventDefault(); move(i, rtl ? 1 : -1); break;
      case "Home": e.preventDefault(); move(0, 0); break;
      case "End": e.preventDefault(); move(options.length - 1, 0); break;
      case "Enter": if (value) { e.preventDefault(); onSubmit(); } break;
      default: {
        const n = Number(e.key);
        if (Number.isInteger(n) && n >= 1 && n <= options.length) {
          e.preventDefault();
          move(n - 1, 0);
        }
      }
    }
  }

  return (
    <div
      role="radiogroup"
      aria-label={t("choice.legend")}
      aria-describedby={describedBy}
      aria-disabled={disabled || undefined}
      data-step-name={name}
      className="grid grid-cols-1 gap-1.5 md:grid-cols-2 md:gap-2"
    >
      {options.map((option, i) => {
        const checked = option.id === value;
        const wrong = rejected.includes(option.id);
        return (
          <button
            key={option.id}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={`${t("choice.option", { letter: option.id.toUpperCase() })}: ${option.text.replace(/\$/g, "")}`}
            tabIndex={tabIndexOf(i)}
            disabled={disabled}
            data-answer-control={tabIndexOf(i) === 0 ? "" : undefined}
            onClick={() => onChange(option.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={clsx(
              "flex min-h-11 w-full items-center gap-2.5 rounded-[var(--radius-tile)] border px-2.5 py-2 text-start text-sm leading-snug md:min-h-12 md:gap-3 md:px-3 md:py-2.5",
              "transition-[border-color,background-color] duration-[var(--duration-fast)] ease-out motion-reduce:transition-none",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface-3)]",
              "disabled:opacity-60",
              checked
                ? "border-[var(--color-cyan)] bg-[color-mix(in_srgb,var(--color-cyan)_var(--toggle-active-tint),var(--color-surface-2))] text-[var(--color-fg-0)]"
                : wrong
                  ? "border-[color-mix(in_srgb,var(--color-red)_45%,transparent)] bg-[var(--color-surface-2)] text-[var(--color-fg-2)]"
                  : "border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-2)] text-[var(--color-fg-1)] hover:border-[var(--color-fg-3)]",
            )}
          >
            <span
              aria-hidden="true"
              className={clsx(
                "inline-flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs uppercase md:size-7",
                checked
                  ? "border-[var(--color-accent-fill)] bg-[var(--color-accent-fill)] text-[var(--color-on-accent)]"
                  : "border-[var(--color-fg-4)] text-[var(--color-fg-2)]",
              )}
            >
              {option.id}
            </span>
            <span className={clsx("min-w-0 break-words", wrong && !checked && "line-through decoration-[var(--color-red)]/60")}>
              <MathText text={option.text} />
            </span>
          </button>
        );
      })}
    </div>
  );
}
