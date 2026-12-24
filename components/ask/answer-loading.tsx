"use client";
import { useId } from "react";
import { useTranslations } from "next-intl";
import { ThinkingOrb } from "thinking-orbs";
import { Skeleton } from "@/components/layout/skeleton";
import { loadingStatus } from "@/lib/ask/loading-status";
import type { ProgressStep } from "./progress-tree";
import styles from "./answer-loading.module.css";

/**
 * What a request looks like from Send to the first words: the site's orb, one
 * line saying what is happening, and grey lines where the answer will be.
 *
 * @param compact the line alone, for a tool that runs in the middle of an answer.
 */
export function AnswerLoading({ steps, compact = false }: { steps: readonly ProgressStep[]; compact?: boolean }) {
  const t = useTranslations("dashboard.ask.status");
  const filterId = `ask-orb-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const status = loadingStatus(steps);

  return (
    <div className="my-4 w-full">
      <div className="flex min-h-6 items-center gap-2.5">
        <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feFlood className={styles.flood} />
            <feComposite in2="SourceAlpha" operator="in" />
          </filter>
        </svg>
        <ThinkingOrb
          state="working"
          size={20}
          theme="dark"
          aria-hidden="true"
          className="shrink-0"
          style={{ filter: `url(#${filterId})` }}
        />
        <div role="status" className={styles.words}>
          {/* Keyed, so new words fade in. */}
          <span
            key={status}
            className="block animate-[fadeIn_240ms_ease-out] text-sm text-[var(--color-fg-1)] motion-reduce:animate-none"
          >
            {t(status)}
          </span>
        </div>
      </div>
      {!compact && (
        <div className="mt-4 max-w-2xl space-y-3" aria-hidden="true">
          {["w-[92%]", "w-full", "w-[60%]"].map((width) => (
            <Skeleton key={width} className={`h-3.5 rounded-full !border-0 !bg-[var(--color-surface-3)] ${width}`} />
          ))}
        </div>
      )}
    </div>
  );
}
