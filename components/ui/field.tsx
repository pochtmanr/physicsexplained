import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";

/**
 * Form controls: rounded tiles on the sunken surface with a cyan focus ring.
 * Wrap a control in `Field` for its label, hint and error.
 */
export const CONTROL =
  "block w-full rounded-[var(--radius-tile)] border bg-[var(--color-surface-2)] px-4 py-3 text-base text-[var(--color-fg-0)] " +
  "border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] placeholder:text-[var(--color-fg-3)] " +
  "transition-[border-color,box-shadow] duration-[var(--duration-fast)] ease-out " +
  "hover:border-[var(--color-fg-3)] " +
  "focus:outline-none focus:border-[var(--color-cyan)] focus:ring-4 focus:ring-[color-mix(in_srgb,var(--color-cyan)_18%,transparent)] " +
  "disabled:opacity-60 aria-[invalid=true]:border-[var(--color-red)]";

export const FIELD_LABEL = "font-mono text-xs uppercase tracking-wider text-[var(--color-fg-2)]";

export function Field({
  label,
  htmlFor,
  hint,
  error,
  className,
  children,
}: {
  label: ReactNode;
  htmlFor?: string;
  hint?: ReactNode;
  error?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={clsx("flex flex-col gap-2", className)}>
      <label htmlFor={htmlFor} className={FIELD_LABEL}>
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="text-sm text-[var(--color-red)]">
          {error}
        </p>
      ) : hint ? (
        <p className="text-sm text-[var(--color-fg-3)]">{hint}</p>
      ) : null}
    </div>
  );
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...rest }, ref) {
    return <input ref={ref} {...rest} className={clsx(CONTROL, className)} />;
  },
);

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  function Textarea({ className, ...rest }, ref) {
    return <textarea ref={ref} {...rest} className={clsx(CONTROL, "min-h-32 resize-y", className)} />;
  },
);

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  function Select({ className, children, ...rest }, ref) {
    return (
      <div className={clsx("relative", className)}>
        <select ref={ref} {...rest} className={clsx(CONTROL, "appearance-none pe-10")}>
          {children}
        </select>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute end-3.5 top-1/2 -translate-y-1/2 text-[var(--color-fg-2)]"
        />
      </div>
    );
  },
);
