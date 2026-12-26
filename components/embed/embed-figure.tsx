"use client";

import { Component, useEffect, useState, type ReactNode } from "react";
import { SIMULATION_REGISTRY } from "@/lib/content/simulation-registry";
import { SceneCard } from "@/components/layout/scene-card";

class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * The settings an assistant chose for this figure, read from `?p=` after the
 * page has loaded (the page itself is built once and served to everyone, so
 * it never sees the query). The query is not trusted: the value goes through
 * the scene's own schema (lib/embed/figure-params.ts), and anything it does
 * not accept is ignored. The schema's code is fetched only when there is a
 * value to check.
 */
function useChosenParams(id: string, enabled: boolean): Record<string, unknown> | null {
  const [chosen, setChosen] = useState<Record<string, unknown> | null>(null);
  useEffect(() => {
    if (!enabled) return;
    let value: string | null = null;
    try {
      value = new URLSearchParams(window.location.search).get("p");
    } catch {
      return;
    }
    if (!value) return;
    let current = true;
    import("@/lib/embed/figure-params")
      .then(({ decodeFigureParams }) => {
        const params = decodeFigureParams(id, value);
        if (current && params) setChosen(params);
      })
      .catch(() => {
        // Without the schema nothing is applied.
      });
    return () => {
      current = false;
    };
  }, [id, enabled]);
  return chosen;
}

/**
 * One figure from the scene registry in its usual card, the way the tutor
 * shows one (components/ask/inline-scene.tsx), with the props its own article
 * gives it. No Save, Share or full view: those need an account or a page to
 * link to, and the frame has neither.
 * `acceptsParams` is set by the page for a scene whose schema offers settings;
 * for every other scene the query is not even read.
 */
export function EmbedFigure({
  id,
  caption,
  params,
  failedText,
  acceptsParams = false,
}: {
  id: string;
  caption: string;
  params: Record<string, unknown>;
  failedText: string;
  acceptsParams?: boolean;
}) {
  const Scene = SIMULATION_REGISTRY[id];
  const chosen = useChosenParams(id, acceptsParams);
  const failed = (
    <p className="rounded-[var(--radius-tile)] bg-[var(--color-surface-2)] px-4 py-3 text-xs text-[var(--color-fg-2)]">
      {failedText}
    </p>
  );
  if (!Scene) return failed;
  return (
    <Boundary fallback={failed}>
      {/* my-0! — SceneCard's article margin has no place in a frame. */}
      <SceneCard caption={caption} expandable={false} className="my-0! w-full">
        {/* The key restarts the figure when checked settings arrive. */}
        <Scene key={chosen ? "chosen" : "article"} {...params} {...chosen} />
      </SceneCard>
    </Boundary>
  );
}
