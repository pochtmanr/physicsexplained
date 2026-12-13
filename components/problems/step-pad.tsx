"use client";
import { useEffect, useId, useRef, useState } from "react";
import clsx from "clsx";
import { ChevronDown, RotateCcw } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import surface from "@/components/sections/surface.module.css";
import type { ChoiceId } from "@/lib/content/types";
import type { ClientProblem } from "@/lib/problems/answer";
import { StepRow, type SelfRating, type StepIssue, type StepState } from "./step-row";

/** The strings the browser gets: no `why` lines, which name the wrong options. */
export interface ClientProblemStrings {
  steps: Record<string, { prompt: string; hint?: string; choices?: readonly { id: ChoiceId; text: string }[] }>;
  walkthrough?: string;
}

interface Props {
  problem: ClientProblem;
  strings: ClientProblemStrings;
}

const STORAGE_VERSION = 1;
const storageKey = (problemId: string) => `physics:problem:${problemId}`;

const blank = (status: StepState["status"]): StepState => ({ status, value: "", rejected: [] });
const isSettled = (s: StepState) => s.status === "correct" || s.status === "skipped";

function freshStates(problem: ClientProblem): StepState[] {
  return problem.steps.map((_, i) => blank(i === 0 ? "active" : "locked"));
}

/** Settled steps as saved, then the first open one; anything after is locked. */
function restoreStates(problem: ClientProblem, raw: string | null): StepState[] | null {
  if (!raw) return null;
  try {
    const saved = JSON.parse(raw) as { v: number; steps: Record<string, StepState> };
    if (saved.v !== STORAGE_VERSION) return null;
    let open = true;
    return problem.steps.map((step) => {
      const s = saved.steps[step.id];
      if (open && s && isSettled(s)) return { ...s, rejected: s.rejected ?? [] };
      if (open) {
        open = false;
        return { ...blank("active"), value: s?.value ?? "", rejected: s?.rejected ?? [] };
      }
      return blank("locked");
    });
  } catch {
    // Unreadable saved state is the same as none.
    return null;
  }
}

const ISSUE_OF: Record<string, StepIssue> = {
  empty: "empty",
  syntax: "syntax",
  unknown_symbol: "unknownSymbol",
  needs_formula: "needsFormula",
};

export function StepPad({ problem, strings }: Props) {
  const locale = useLocale();
  const t = useTranslations("common.problems");
  const padId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const [states, setStates] = useState<StepState[]>(() => freshStates(problem));
  const [restored, setRestored] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  // Where keyboard focus goes after the next render: a step and what in it.
  const [focus, setFocus] = useState<{ index: number; selector: string } | null>(null);

  const total = problem.steps.length;
  const done = states.filter(isSettled).length;

  // Saved progress is read after mount, so the server and first client render agree.
  useEffect(() => {
    const saved = restoreStates(problem, window.localStorage.getItem(storageKey(problem.id)));
    if (saved) {
      setStates(saved);
      if (saved.every(isSettled)) setWalkthroughOpen(true);
    }
    setRestored(true);
  }, [problem]);

  useEffect(() => {
    if (!restored) return;
    const steps = Object.fromEntries(
      problem.steps.map((step, i) => {
        const { status, value, answer, rejected, attemptId, selfRating } = states[i];
        return [step.id, { status, value, answer, rejected, attemptId, selfRating }];
      }),
    );
    try {
      window.localStorage.setItem(storageKey(problem.id), JSON.stringify({ v: STORAGE_VERSION, steps }));
    } catch {
      // Storage full or blocked: progress then lasts for this visit only.
    }
  }, [states, restored, problem]);

  useEffect(() => {
    if (!focus) return;
    const el = rootRef.current?.querySelector<HTMLElement>(`[id="${padId}-${focus.index}"] ${focus.selector}`);
    el?.focus();
    setFocus(null);
  }, [focus, padId]);

  function setAt(i: number, patch: Partial<StepState>) {
    setStates((prev) => prev.map((s, idx) => (idx === i ? { ...s, ...patch } : s)));
  }

  const cleared = {
    issue: undefined, unknownSymbol: undefined, why: undefined, diagnosis: undefined,
    requiresAuthForDiagnosis: undefined, quotaExhausted: undefined,
  } satisfies Partial<StepState>;

  /** A settled step opens the next one, or the walkthrough after the last. */
  function advance(i: number, selector: string | null) {
    if (i + 1 < total) {
      setStates((prev) => prev.map((s, idx) => (idx === i + 1 && s.status === "locked" ? { ...s, status: "active" } : s)));
      if (selector) setFocus({ index: i + 1, selector });
    } else {
      setWalkthroughOpen(true);
    }
  }

  /**
   * Re-open a settled step. Later steps are locked again, so a changed
   * prerequisite never leaves stale answers showing after it.
   */
  function editStep(i: number) {
    setStates((prev) =>
      prev.map((s, idx) => {
        if (idx < i) return s;
        if (idx === i) return { ...blank("active"), value: s.status === "correct" ? s.value : "" };
        return blank("locked");
      }),
    );
    setFocus({ index: i, selector: "[data-answer-control]" });
  }

  function startOver() {
    setStates(freshStates(problem));
    setWalkthroughOpen(false);
    setAnnouncement("");
    setFocus({ index: 0, selector: "[data-answer-control]" });
  }

  async function post(payload: Record<string, unknown>): Promise<
    { ok: true; body: Record<string, any> } | { ok: false; issue: StepIssue } // eslint-disable-line @typescript-eslint/no-explicit-any
  > {
    try {
      const res = await fetch(`/api/problems/${problem.id}/check`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...payload, locale }),
      });
      if (res.status === 429) return { ok: false, issue: "rateLimited" };
      if (!res.ok) return { ok: false, issue: "server" };
      return { ok: true, body: await res.json() };
    } catch {
      return { ok: false, issue: "network" };
    }
  }

  async function submit(i: number) {
    const step = problem.steps[i];
    const value = states[i].value.trim();
    if (!value) {
      setAt(i, { ...cleared, status: "active", issue: "empty" });
      return;
    }
    setAt(i, { ...cleared, status: "checking" });
    const result = await post(
      step.kind === "choice" ? { stepId: step.id, choiceId: value } : { stepId: step.id, studentExpr: value },
    );
    if (!result.ok) {
      setAt(i, { status: "active", issue: result.issue });
      return;
    }
    const { verify, answer, why, diagnosis, requiresAuthForDiagnosis, quotaExhausted } = result.body;
    if (verify?.ok) {
      setAt(i, { status: "correct", answer });
      setAnnouncement(t("feedback.correct", { n: i + 1 }));
      advance(i, "[data-answer-control]");
      return;
    }
    if (verify?.errorCode) {
      setAt(i, { status: "active", issue: ISSUE_OF[verify.errorCode] ?? "syntax", unknownSymbol: verify.unknownSymbol });
      return;
    }
    setStates((prev) =>
      prev.map((s, idx) =>
        idx === i
          ? {
              ...s,
              status: "wrong",
              why,
              diagnosis,
              requiresAuthForDiagnosis: Boolean(requiresAuthForDiagnosis),
              quotaExhausted: Boolean(quotaExhausted),
              rejected:
                step.kind === "choice" && !s.rejected.includes(value as ChoiceId)
                  ? [...s.rejected, value as ChoiceId]
                  : s.rejected,
            }
          : s,
      ),
    );
  }

  async function showMe(i: number) {
    setAt(i, { ...cleared, status: "revealing" });
    const result = await post({ stepId: problem.steps[i].id, action: "reveal" });
    if (!result.ok) {
      setAt(i, { status: "active", issue: result.issue });
      return;
    }
    setAt(i, { status: "skipped", answer: result.body.reveal, attemptId: result.body.attemptId });
    // Focus stays in this step, on the "did you have it?" row; the next step opens below.
    advance(i, null);
    setFocus({ index: i, selector: "[data-self-check]" });
  }

  function rate(i: number, selfRating: SelfRating) {
    setAt(i, { selfRating });
    const { attemptId } = states[i];
    // Signed-out reveals are not logged, so there is nothing to attach a rating
    // to. A failed save leaves the choice on screen and in local storage only.
    if (attemptId) void post({ stepId: problem.steps[i].id, action: "rate", attemptId, selfRating });
  }

  return (
    <div ref={rootRef} className="not-prose flex flex-col gap-2 md:gap-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-1">
        <div className="flex items-center gap-2">
          <div
            role="meter"
            aria-label={t("progress", { done, total })}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={done}
            className="h-1.5 w-24 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]"
          >
            <div
              className="h-full rounded-full bg-[var(--color-mint)] transition-[width] duration-[var(--duration-base)] motion-reduce:transition-none"
              style={{ width: `${total ? (done / total) * 100 : 0}%` }}
            />
          </div>
          <span aria-hidden="true" className="font-mono text-[11px] tabular-nums tracking-wider text-[var(--color-fg-1)]">
            {t("progressShort", { done, total })}
          </span>
        </div>
        {(done > 0 || states[0].value) && (
          <Button variant="ghost" size="sm" onClick={startOver} className="ms-auto">
            <RotateCcw size={12} aria-hidden="true" />
            {t("startOver")}
          </Button>
        )}
      </div>

      <ol className={clsx(surface.tray, "m-0 flex list-none flex-col gap-2 p-2 md:p-3")}>
        {problem.steps.map((step, i) => {
          const s = strings.steps[step.id];
          return (
            <StepRow
              key={step.id}
              domId={`${padId}-${i}`}
              step={step}
              index={i}
              prompt={s?.prompt ?? step.varName}
              hint={s?.hint}
              choices={s?.choices}
              state={states[i]}
              onChange={(value) => setAt(i, { value, issue: undefined })}
              onSubmit={() => submit(i)}
              onShowMe={() => showMe(i)}
              onEdit={() => editStep(i)}
              onRate={(rating) => rate(i, rating)}
            />
          );
        })}
      </ol>

      <p aria-live="polite" className="sr-only">{announcement}</p>

      {strings.walkthrough && (
        <details
          open={walkthroughOpen}
          onToggle={(e) => setWalkthroughOpen((e.target as HTMLDetailsElement).open)}
          className={clsx(surface.tray, "group/walk p-2 md:p-3")}
        >
          <summary className="flex min-h-11 cursor-pointer select-none list-none items-center gap-2 rounded-[var(--radius-tile)] px-3 font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)] transition-colors hover:text-[var(--color-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] motion-reduce:transition-none [&::-webkit-details-marker]:hidden">
            <ChevronDown
              size={14}
              aria-hidden="true"
              className="transition-transform group-open/walk:rotate-180 motion-reduce:transition-none"
            />
            {t("walkthrough")}
          </summary>
          <div className={clsx(surface.card, "mt-2 whitespace-pre-line p-4 text-sm leading-relaxed text-[var(--color-fg-1)] md:p-5 md:text-base")}>
            {strings.walkthrough}
          </div>
        </details>
      )}
    </div>
  );
}
