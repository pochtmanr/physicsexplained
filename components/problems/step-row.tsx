"use client";
import { useId } from "react";
import clsx from "clsx";
import { Check, ChevronDown, Eye, Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { Notice } from "@/components/account/notice";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { FIELD_LABEL } from "@/components/ui/field";
import surface from "@/components/sections/surface.module.css";
import type { ChoiceId } from "@/lib/content/types";
import type { ClientStep } from "@/lib/problems/answer";
import { AnswerChoice } from "./answer-choice";
import { AnswerInput } from "./answer-input";
import { MathText, Tex, symbolTex } from "./math-text";

export type StepStatus = "locked" | "active" | "checking" | "revealing" | "correct" | "wrong" | "skipped";

/** Why an answer was not checked. None of these mean the physics is wrong. */
export type StepIssue =
  | "empty" | "syntax" | "unknownSymbol" | "needsFormula"
  | "rateLimited" | "network" | "server";

export type SelfRating = "yes" | "partly" | "no";

/** The step's answer as the server formats it, sent once the step is settled. */
export interface SettledAnswer {
  kind: ClientStep["kind"];
  value?: string;
  units?: string;
  tex?: string;
  choiceId?: ChoiceId;
}

export interface StepState {
  status: StepStatus;
  /** What is typed, or the chosen option's id. */
  value: string;
  answer?: SettledAnswer;
  issue?: StepIssue;
  unknownSymbol?: string;
  /** Wrong options already tried on a choice step. */
  rejected: ChoiceId[];
  /** Why the chosen option is wrong. */
  why?: string;
  diagnosis?: string;
  /** Signed out and wrong: an explanation needs an account. */
  requiresAuthForDiagnosis?: boolean;
  /** Today's free explanations are used up. */
  quotaExhausted?: boolean;
  attemptId?: string;
  selfRating?: SelfRating;
}

interface Props {
  step: ClientStep;
  index: number;
  prompt: string;
  hint?: string;
  choices?: readonly { id: ChoiceId; text: string }[];
  state: StepState;
  domId: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onShowMe: () => void;
  onEdit: () => void;
  onRate: (rating: SelfRating) => void;
}

const TEXT_BUTTON =
  "relative inline-flex min-h-8 items-center gap-1.5 rounded-full px-2 font-mono text-xs uppercase tracking-wider " +
  "text-[var(--color-cyan-dim)] transition-colors hover:text-[var(--color-cyan)] motion-reduce:transition-none " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] pointer-coarse:min-h-11";

/** State colour of the card's edge and wash; undefined keeps the plain card. */
function toneOf(status: StepStatus): string | undefined {
  if (status === "correct") return "var(--color-mint)";
  if (status === "skipped") return "var(--color-amber)";
  if (status === "wrong") return "var(--color-red)";
  if (status === "locked") return undefined;
  return "var(--color-cyan)";
}

export function StepRow({
  step, index, prompt, hint, choices, state, domId, onChange, onSubmit, onShowMe, onEdit, onRate,
}: Props) {
  const t = useTranslations("common.problems");
  const pathname = usePathname();
  const feedbackId = useId();
  const { status } = state;
  const n = index + 1;
  const busy = status === "checking" || status === "revealing";
  const isOpen = status === "active" || status === "wrong" || busy;
  const isResolved = status === "correct" || status === "skipped";
  const tone = toneOf(status);
  const vars = step.variables.join(", ");
  const hasFeedback = status === "wrong" || Boolean(state.issue);

  return (
    <li
      id={domId}
      aria-disabled={status === "locked" || undefined}
      aria-current={isOpen ? "step" : undefined}
      style={
        tone
          ? {
              borderColor: `color-mix(in srgb, ${tone} ${isOpen && status !== "wrong" ? 70 : 45}%, transparent)`,
              background: isResolved || status === "wrong"
                ? `color-mix(in srgb, ${tone} 6%, var(--color-surface-3))`
                : undefined,
            }
          : undefined
      }
      className={clsx(
        surface.card,
        "flex flex-col gap-3 p-3 transition-[border-color,background-color,opacity] duration-[var(--duration-fast)] motion-reduce:transition-none md:gap-4 md:p-5",
        status === "locked" && "opacity-60",
      )}
    >
      <div className="flex flex-col gap-1.5 md:gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]">
            {t("stepLabel", { n })}
          </span>
          {status === "correct" && <Badge tone="mint"><Check size={12} aria-hidden="true" />{t("status.correct")}</Badge>}
          {status === "skipped" && <Badge tone="amber"><Eye size={12} aria-hidden="true" />{t("status.revealed")}</Badge>}
          {status === "locked" && <Badge><Lock size={12} aria-hidden="true" />{t("status.locked")}</Badge>}
          {isOpen && <Badge tone="cyan" dot>{t("status.current")}</Badge>}
          {isResolved && (
            <button type="button" onClick={onEdit} aria-label={t("editLabel", { n })} className={clsx(TEXT_BUTTON, "ms-auto")}>
              {t("edit")}
            </button>
          )}
        </div>
        <h3 className="m-0 text-base leading-snug text-[var(--color-fg-0)] md:text-lg">{prompt}</h3>
        {status === "locked" && n > 1 && (
          <p className="m-0 text-sm text-[var(--color-fg-3)]">{t("lockedNote", { n: n - 1 })}</p>
        )}
      </div>

      {isResolved && state.answer && (
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-[var(--radius-tile)] bg-[var(--color-surface-2)] px-3 py-2 md:px-4 md:py-3">
          <span className={FIELD_LABEL}>{t("answerLabel")}</span>
          <span className="min-w-0 max-w-full overflow-x-auto text-base text-[var(--color-fg-0)]">
            <SettledValue step={step} answer={state.answer} choices={choices} />
          </span>
        </div>
      )}

      {status === "skipped" && (
        <div role="group" aria-label={t("selfCheck.question")} className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-[var(--color-fg-1)]">{t("selfCheck.question")}</span>
          {(["yes", "partly", "no"] as const).map((rating, i) => (
            <Button
              key={rating}
              variant="ghost"
              size="sm"
              active={state.selfRating === rating}
              data-self-check={i === 0 ? "" : undefined}
              onClick={() => onRate(rating)}
            >
              {t(`selfCheck.${rating}`)}
            </Button>
          ))}
          {state.selfRating && (
            <span role="status" className="text-sm text-[var(--color-fg-3)]">{t("selfCheck.saved")}</span>
          )}
        </div>
      )}

      {isOpen && (
        <>
          {step.kind === "choice" && choices ? (
            <AnswerChoice
              name={step.varName}
              options={choices}
              value={state.value as ChoiceId | ""}
              rejected={state.rejected}
              disabled={busy}
              describedBy={hasFeedback ? feedbackId : undefined}
              onChange={onChange}
              onSubmit={onSubmit}
            />
          ) : (
            <AnswerInput
              kind={step.kind === "formula" ? "formula" : "numeric"}
              varName={step.varName}
              units={step.units}
              sigFigs={step.sigFigs}
              variables={step.variables}
              value={state.value}
              disabled={busy}
              invalid={hasFeedback}
              describedBy={hasFeedback ? feedbackId : undefined}
              onChange={onChange}
              onSubmit={onSubmit}
            />
          )}

          <div className="grid grid-cols-2 gap-2 md:flex md:items-center">
            <Button variant="primary" size="hero" onClick={onSubmit} disabled={busy || !state.value.trim()}>
              {status === "checking" ? t("checking") : t("check")}
            </Button>
            <Button variant="ghost" size="hero" onClick={onShowMe} disabled={busy}>
              {status === "revealing" ? t("showing") : t("showMe")}
            </Button>
          </div>

          <div id={feedbackId} className="empty:hidden">
            <Feedback state={state} vars={vars} signInHref={`/sign-in?next=${encodeURIComponent(pathname ?? "")}`} />
          </div>

          {hint && (
            <details className="group/hint">
              <summary className={clsx(TEXT_BUTTON, "-ms-2 w-fit cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden")}>
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className="transition-transform group-open/hint:rotate-180 motion-reduce:transition-none"
                />
                {t("hint")}
              </summary>
              <p className="m-0 mt-2 border-s-2 border-[color-mix(in_srgb,var(--color-cyan-dim)_50%,transparent)] ps-3 text-sm leading-relaxed text-[var(--color-fg-1)]">
                {hint}
              </p>
            </details>
          )}
        </>
      )}
    </li>
  );
}

function SettledValue({
  step, answer, choices,
}: {
  step: ClientStep;
  answer: SettledAnswer;
  choices?: readonly { id: ChoiceId; text: string }[];
}) {
  if (answer.choiceId) {
    const option = choices?.find((c) => c.id === answer.choiceId);
    return (
      <>
        <span className="me-2 font-mono text-sm uppercase text-[var(--color-fg-2)]">{answer.choiceId}</span>
        {option ? <MathText text={option.text} /> : null}
      </>
    );
  }
  if (answer.tex) return <Tex tex={`${symbolTex(step.varName)} = ${answer.tex}`} />;
  // "3.1 × 10^-4" from the server → TeX.
  const value = (answer.value ?? "").replace(/ × 10\^(-?\d+)/, "\\times 10^{$1}");
  return (
    <span dir="ltr" className="inline-flex flex-wrap items-baseline gap-x-1.5">
      <Tex tex={`${symbolTex(step.varName)} = ${value}`} />
      {answer.units ? <span className="font-mono text-sm text-[var(--color-fg-1)]">{answer.units}</span> : null}
    </span>
  );
}

function Feedback({ state, vars, signInHref }: { state: StepState; vars: string; signInHref: string }) {
  const t = useTranslations("common.problems");
  const action = (href: string, label: string) => (
    <Link href={href} className={buttonVariants({ variant: "ghost", size: "sm", className: "nav-link" })}>
      {label}
    </Link>
  );

  if (state.issue) {
    const text =
      state.issue === "unknownSymbol"
        ? vars
          ? t("errors.unknownSymbolVars", { symbol: state.unknownSymbol ?? "", vars })
          : t("errors.unknownSymbol", { symbol: state.unknownSymbol ?? "" })
        : state.issue === "needsFormula"
          ? t("errors.needsFormula", { vars })
          : t(`errors.${state.issue}`);
    return <Notice tone="amber">{text}</Notice>;
  }
  if (state.status !== "wrong") return null;
  if (state.requiresAuthForDiagnosis) {
    return <Notice tone="red" action={action(signInHref, t("signIn.action"))}>{t("signIn.text")}</Notice>;
  }
  if (state.quotaExhausted) {
    return <Notice tone="red" action={action("/billing", t("quota.action"))}>{t("quota.text")}</Notice>;
  }
  if (state.why) return <Notice tone="red"><MathText text={state.why} /></Notice>;
  if (state.diagnosis) return <Notice tone="red">{state.diagnosis}</Notice>;
  return <Notice tone="red">{t(state.rejected.length ? "feedback.wrongChoice" : "feedback.wrong")}</Notice>;
}
