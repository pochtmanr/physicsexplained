/**
 * Progress kept in this browser. The step pad saves each problem's steps
 * under `physics:problem:<id>` (components/problems/step-pad.tsx), signed in
 * or not, so the list can show it without an account.
 */
export interface LocalProgress {
  /** Steps answered or shown. */
  done: number;
  /** The final step was answered correctly. */
  solved: boolean;
}

interface Saved {
  v?: number;
  steps?: Record<string, { status?: string } | undefined>;
}

export function parseLocalProgress(raw: string | null, finalStepId: string): LocalProgress | null {
  if (!raw) return null;
  try {
    const saved = JSON.parse(raw) as Saved;
    if (saved.v !== 1 || !saved.steps) return null;
    const statuses = Object.values(saved.steps).map((s) => s?.status);
    const done = statuses.filter((s) => s === "correct" || s === "skipped").length;
    const solved = saved.steps[finalStepId]?.status === "correct";
    return done > 0 || solved ? { done, solved } : null;
  } catch {
    return null;
  }
}

export function readLocalProgress(
  problems: readonly { id: string; finalStepId: string }[],
): Record<string, LocalProgress> {
  const out: Record<string, LocalProgress> = {};
  try {
    for (const p of problems) {
      const progress = parseLocalProgress(window.localStorage.getItem(`physics:problem:${p.id}`), p.finalStepId);
      if (progress) out[p.id] = progress;
    }
  } catch {
    // Storage blocked: the list shows only what the account knows.
  }
  return out;
}
