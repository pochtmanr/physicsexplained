"use client";
import { useEffect, useId, useState, useTransition } from "react";
import { unstable_rethrow } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/field";

type Result = { ok: boolean; error?: string; deleted?: number };

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  /** What goes, one line each, so nobody confirms without having read it. */
  points?: readonly string[];
  /** The text the reader has to type. */
  expected: string;
  /** Label of the button that does it. */
  confirmLabel: string;
  action: (confirm: string) => Promise<Result | void>;
  onDone?: (result: Result | void) => void;
}

/** Type-to-confirm dialog for an action that cannot be undone. */
export function DeleteConfirm({
  open,
  onClose,
  title,
  description,
  points,
  expected,
  confirmLabel,
  action,
  onDone,
}: Props) {
  const t = useTranslations("dashboard.confirm");
  const [input, setInput] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const inputId = useId();

  // Every opening starts clean.
  useEffect(() => {
    if (open) {
      setInput("");
      setErr(null);
    }
  }, [open]);

  const matches = input.trim().toLowerCase() === expected.trim().toLowerCase();
  const submit = () =>
    start(async () => {
      setErr(null);
      try {
        const res = await action(input);
        if (res && res.ok === false) {
          setErr(res.error ?? t("failed"));
          return;
        }
        onDone?.(res);
        onClose();
      } catch (e) {
        // Deleting the account ends in a redirect, which arrives as a throw.
        unstable_rethrow(e);
        setErr(t("failed"));
      }
    });

  return (
    <Dialog
      open={open}
      onClose={onClose}
      tone="danger"
      size="md"
      title={title}
      description={description}
      footer={
        <>
          <Button variant="ghost" size="hero" onClick={onClose} disabled={pending}>
            {t("cancel")}
          </Button>
          <Button variant="danger-solid" size="hero" disabled={!matches || pending} onClick={submit}>
            {pending ? t("working") : confirmLabel}
          </Button>
        </>
      }
    >
      {points?.length ? (
        <ul className="mb-5 list-disc space-y-1.5 ps-5 text-sm leading-relaxed text-[var(--color-fg-1)] marker:text-[var(--color-magenta)]">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      ) : null}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (matches && !pending) submit();
        }}
      >
        <label htmlFor={inputId} className="block text-sm text-[var(--color-fg-2)]">
          {t.rich("type", {
            expected,
            code: (chunks) => (
              <span dir="ltr" className="font-mono text-[var(--color-fg-0)]">
                {chunks}
              </span>
            ),
          })}
        </label>
        <Input
          id={inputId}
          data-autofocus
          dir="ltr"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-invalid={err ? true : undefined}
          className="mt-2 focus:border-[var(--color-red)] focus:ring-[color-mix(in_srgb,var(--color-red)_18%,transparent)]"
        />
        {err ? (
          <p role="alert" className="mt-2 text-sm text-[var(--color-red)]">
            {err}
          </p>
        ) : null}
      </form>
    </Dialog>
  );
}
