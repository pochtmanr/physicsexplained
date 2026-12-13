"use client";
import { useId, useState, useTransition } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  expected: string;
  action: (confirm: string) => Promise<{ ok: boolean; error?: string } | void>;
}

/**
 * Type-to-confirm for a destructive action, as an inline danger tile. It sits
 * inside the account sheet rather than opening a second modal over it.
 */
export function DeleteConfirm({ open, onClose, title, description, expected, action }: Props) {
  const [input, setInput] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const titleId = useId();
  const inputId = useId();

  if (!open) return null;
  const matches = input.trim().toLowerCase() === expected.trim().toLowerCase();

  return (
    <section
      role="group"
      aria-labelledby={titleId}
      className="rounded-[var(--radius-tile)] border border-[color-mix(in_srgb,var(--color-red)_45%,transparent)] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-red)_9%,var(--color-surface-3))_0%,var(--color-surface-3)_60%)] p-4 md:p-5"
      onKeyDown={(e) => {
        // Esc cancels the confirm, not the whole account sheet.
        if (e.key === "Escape") {
          e.stopPropagation();
          e.nativeEvent.stopImmediatePropagation();
          onClose();
        }
      }}
    >
      <div className="flex items-center gap-2">
        <AlertTriangle size={16} aria-hidden="true" className="shrink-0 text-[var(--color-red)]" />
        <h3 id={titleId} className="text-base text-[var(--color-fg-0)]">{title}</h3>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-[var(--color-fg-1)]">{description}</p>
      <label htmlFor={inputId} className="mt-4 block text-sm text-[var(--color-fg-2)]">
        Type <span className="font-mono text-[var(--color-fg-0)]">{expected}</span> to confirm
      </label>
      <Input
        id={inputId}
        autoFocus
        value={input}
        onChange={(e) => setInput(e.target.value)}
        aria-invalid={err ? true : undefined}
        className="mt-2 focus:border-[var(--color-red)] focus:ring-[color-mix(in_srgb,var(--color-red)_18%,transparent)]"
      />
      {err && (
        <p role="alert" className="mt-2 text-sm text-[var(--color-red)]">
          {err}
        </p>
      )}
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="danger-solid"
          size="sm"
          disabled={!matches || pending}
          onClick={() => start(async () => {
            setErr(null);
            const res = (await action(input)) as { ok: boolean; error?: string } | undefined;
            if (res && res.ok === false) setErr(res.error ?? "Failed"); else onClose();
          })}
        >
          {pending ? "Working…" : "Delete"}
        </Button>
      </div>
    </section>
  );
}
