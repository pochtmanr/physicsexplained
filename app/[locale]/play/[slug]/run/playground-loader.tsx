"use client";

import { Component, useMemo, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { PlaygroundBackdrop, PlaygroundLoading } from "@/components/playgrounds/_panel/playground-loading";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "@/components/ui/icons";
import { getPlaygroundInfo } from "@/lib/content/playgrounds";
import { getPlayground } from "../../_components/playground-meta";

/**
 * Resolves the playground component from the registry (playground-meta.ts),
 * honoring the framework promise that adding a playground touches no
 * framework code. Loader closures use static import() calls, so per-
 * playground chunk splitting survives.
 *
 * A simulation that fails to load or to start (a lost connection, no WebGL)
 * says so and offers another try, instead of taking the page down.
 */
export function PlaygroundLoader({ slug }: { slug: string }) {
  const meta = getPlayground(slug);
  const [attempt, setAttempt] = useState(0);
  const Simulation = useMemo(
    () =>
      meta
        ? dynamic(meta.loader, { ssr: false, loading: () => <PlaygroundLoading /> })
        : null,
    // meta is a registry constant per slug; a new attempt needs a new import.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [slug, attempt],
  );
  if (!Simulation) return null;
  return (
    <PlaygroundBackdrop.Provider value={getPlaygroundInfo(slug)?.image ?? null}>
      <LoadBoundary key={attempt} fallback={<LoadFailed onRetry={() => setAttempt((n) => n + 1)} />}>
        <Simulation />
      </LoadBoundary>
    </PlaygroundBackdrop.Provider>
  );
}

class LoadBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error("[play]", error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function LoadFailed({ onRetry }: { onRetry: () => void }) {
  const t = useTranslations("play.ui.failed");
  return (
    <div role="alert" className="absolute inset-0 grid place-items-center p-6 text-center">
      <div>
        <p className="text-xl text-[var(--color-fg-0)]">{t("title")}</p>
        <p className="mt-2 text-base text-[var(--color-fg-2)]">{t("text")}</p>
        <Button variant="secondary" size="cta" className="mt-6" onClick={onRetry}>
          <RotateCcw size={16} aria-hidden="true" />
          {t("retry")}
        </Button>
      </div>
    </div>
  );
}
