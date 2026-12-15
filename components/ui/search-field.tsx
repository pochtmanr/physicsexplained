"use client";

import clsx from "clsx";
import { forwardRef, type InputHTMLAttributes } from "react";
import { Search, X } from "@/components/ui/icons";

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange" | "value"> {
  /** Accessible name, read out instead of the placeholder. */
  label: string;
  /** Name for the clear button, e.g. "Clear search". */
  clearLabel: string;
  value: string;
  onValueChange: (value: string) => void;
  /** Classes for the outer label (width, flex basis). */
  className?: string;
}

/**
 * A pill search input with a magnifier and a clear button: the in-page search
 * on the train, physicists and dictionary lists. Pass `name` to send it in a
 * GET form.
 */
export const SearchField = forwardRef<HTMLInputElement, Props>(function SearchField(
  { label, clearLabel, value, onValueChange, className, ...input },
  ref,
) {
  return (
    <label className={clsx("relative flex min-w-0 items-center", className)}>
      <span className="sr-only">{label}</span>
      <Search
        size={14}
        aria-hidden="true"
        className="pointer-events-none absolute start-3 text-[var(--color-fg-3)]"
      />
      <input
        ref={ref}
        type="search"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        autoComplete="off"
        spellCheck={false}
        {...input}
        className="h-9 w-full rounded-full border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-3)] ps-9 pe-9 text-sm text-[var(--color-fg-0)] outline-none transition-colors placeholder:text-[var(--color-fg-3)] focus-visible:border-[var(--color-cyan)] focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]/40 [&::-webkit-search-cancel-button]:hidden"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onValueChange("")}
          aria-label={clearLabel}
          className="absolute end-1.5 grid size-6 place-items-center rounded-full text-[var(--color-fg-3)] transition-colors hover:bg-[color-mix(in_srgb,var(--color-fg-4)_50%,transparent)] hover:text-[var(--color-fg-0)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
        >
          <X size={12} aria-hidden="true" />
        </button>
      ) : null}
    </label>
  );
});
