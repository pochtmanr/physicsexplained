"use client";
import { useEffect, useId, useRef, useState } from "react";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import { CONTROL, FIELD_LABEL } from "@/components/ui/field";
import { normalizeStudentExpr } from "@/lib/problems/normalize";
import { Tex, symbolTex } from "./math-text";

interface Props {
  kind: "numeric" | "formula";
  varName: string;
  units: string;
  sigFigs: number;
  variables: readonly string[];
  value: string;
  disabled?: boolean;
  invalid?: boolean;
  /** id of the element that holds the error or feedback for this step. */
  describedBy?: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

const FORMULA_KEYS: readonly { label: string; insert: string; back?: number }[] = [
  { label: "√", insert: "sqrt()", back: 1 },
  { label: "π", insert: "pi" },
  { label: "x²", insert: "^2" },
  { label: "^", insert: "^" },
  { label: "( )", insert: "()", back: 1 },
  { label: "×", insert: "*" },
  { label: "÷", insert: "/" },
  { label: "sin", insert: "sin()", back: 1 },
  { label: "cos", insert: "cos()", back: 1 },
];

const KEY =
  "relative inline-flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full border px-3 font-mono text-xs " +
  "border-[var(--color-fg-4)] bg-[color-mix(in_srgb,var(--color-fg-4)_22%,transparent)] text-[var(--color-fg-1)] " +
  "transition-[border-color,color] duration-[var(--duration-fast)] ease-out motion-reduce:transition-none " +
  "hover:border-[var(--color-cyan-dim)] hover:text-[var(--color-cyan-dim)] disabled:opacity-60 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] " +
  "pointer-coarse:h-11 pointer-coarse:min-w-11";

/**
 * The typed answer: a number with its unit beside the box, or a formula with
 * a row of keys for the symbols a phone keyboard hides and a rendered preview.
 */
export function AnswerInput({
  kind, varName, units, sigFigs, variables, value, disabled, invalid, describedBy, onChange, onSubmit,
}: Props) {
  const t = useTranslations("common.problems");
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const isFormula = kind === "formula";
  const vars = variables.join(", ");
  const preview = useFormulaPreview(isFormula ? value : "");

  function insert(text: string, back = 0) {
    const el = inputRef.current;
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? value.length;
    onChange(value.slice(0, start) + text + value.slice(end));
    const caret = start + text.length - back;
    // After React has written the new value back into the input.
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(caret, caret);
    });
  }

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={clsx(FIELD_LABEL, "flex flex-wrap items-baseline gap-x-1.5")}>
        {t.rich(isFormula ? "formula.label" : "numeric.label", {
          name: () => <Tex tex={symbolTex(varName)} className="normal-case text-[var(--color-fg-0)]" />,
        })}
      </label>
      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          type="text"
          // Numbers may carry "e-3", "pi" or a whole expression, so this stays a
          // text field; the hint only asks phones for the number row first.
          inputMode={isFormula ? "text" : "decimal"}
          dir="ltr"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="done"
          data-answer-control=""
          value={value}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={clsx(`${id}-help`, describedBy) || undefined}
          placeholder={t(isFormula ? "formula.placeholder" : "numeric.placeholder")}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); onSubmit(); } }}
          className={clsx(CONTROL, "text-start font-mono", !isFormula && "pe-24")}
        />
        {!isFormula && (
          <span
            dir="ltr"
            className="pointer-events-none absolute inset-y-0 end-4 flex max-w-20 items-center truncate font-mono text-sm text-[var(--color-fg-2)]"
          >
            {units || t("numeric.unitless")}
          </span>
        )}
      </div>

      {isFormula && (
        <div
          role="group"
          aria-label={t("formula.keys")}
          className="-mx-1 flex gap-1.5 overflow-x-auto px-1 py-1 [scrollbar-width:none]"
        >
          {variables.map((name) => (
            <button key={name} type="button" disabled={disabled} className={KEY} aria-label={name} onClick={() => insert(name)}>
              <Tex tex={symbolTex(name)} />
            </button>
          ))}
          {FORMULA_KEYS.map((key) => (
            <button key={key.label} type="button" disabled={disabled} className={KEY} onClick={() => insert(key.insert, key.back)}>
              {key.label}
            </button>
          ))}
        </div>
      )}

      {isFormula && preview && (
        <p className="flex flex-wrap items-baseline gap-x-2 text-sm text-[var(--color-fg-2)]">
          <span className={FIELD_LABEL}>{t("formula.preview")}</span>
          <span className="max-w-full overflow-x-auto text-[var(--color-fg-0)]">
            <Tex tex={`${symbolTex(varName)} = ${preview}`} />
          </span>
        </p>
      )}

      <p id={`${id}-help`} className="text-sm text-[var(--color-fg-3)]">
        {isFormula ? t("formula.help", { vars }) : t("numeric.help", { n: sigFigs })}
      </p>
    </div>
  );
}

/**
 * TeX for what has been typed, or "" while it does not parse. mathjs is large
 * and only formula steps need it here, so it loads on first use.
 */
function useFormulaPreview(value: string): string {
  const [tex, setTex] = useState("");
  useEffect(() => {
    if (!value.trim()) { setTex(""); return; }
    let live = true;
    import("mathjs")
      .then(({ parse }) => {
        if (live) setTex(parse(normalizeStudentExpr(value)).toTex({ parenthesis: "auto" }));
      })
      .catch(() => { if (live) setTex(""); });
    return () => { live = false; };
  }, [value]);
  return tex;
}
