"use client";
import { ArrowRight } from "@/components/ui/icons";
import Link from "next/link";
import { Component, type ReactNode } from "react";
import { SIMULATION_REGISTRY } from "@/lib/content/simulation-registry";
import { SceneCard } from "@/components/layout/scene-card";
import { GENERATED_SCENE_META } from "@/lib/ask/scene-meta.generated";
import { localePath } from "@/lib/i18n-path";

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return <div className="my-4 rounded-[var(--radius-tile)] border border-[color-mix(in_srgb,var(--color-red)_35%,var(--color-fg-4))] bg-[color-mix(in_srgb,var(--color-red)_8%,var(--color-surface-3))] px-4 py-3 text-xs text-[var(--color-fg-1)]">Scene failed to render.</div>;
    }
    return this.props.children;
  }
}

export function InlineScene({
  id, params, locale = "en",
}: { id: string; params: Record<string, unknown>; locale?: string }) {
  const Comp = SIMULATION_REGISTRY[id];
  if (!Comp) return <div className="my-4 rounded-[var(--radius-tile)] bg-[var(--color-surface-2)] px-4 py-3 font-mono text-xs text-[var(--color-fg-3)]">Unknown scene: {id}</div>;
  const meta = GENERATED_SCENE_META[id];
  // Models may write a bare fence (no params) for catalog scenes — fall back
  // to the props the scene's own essay passes it, so both paths render alike.
  const effectiveParams = Object.keys(params).length ? params : (meta?.defaultProps ?? {});
  const caption = meta
    ? meta.figLabel ? `${meta.figLabel} — ${meta.caption}` : meta.caption
    : undefined;
  return (
    <Boundary>
      <div className="my-4 w-full">
        {/* my-4! — SceneCard's essay default is my-16, far too airy for chat. */}
        <SceneCard caption={caption} className="my-0! w-full">
          <Comp {...effectiveParams} />
        </SceneCard>
        {meta?.topicSlug && (
          <div className="mt-2 text-end">
            <Link
              href={localePath(locale, `/${meta.topicSlug}`)}
              className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 ui-label text-xs text-[var(--color-cyan-dim)] transition-colors duration-[var(--duration-fast)] hover:bg-[color-mix(in_srgb,var(--color-fg-4)_45%,transparent)] hover:text-[var(--color-fg-0)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
            >
              View in essay <ArrowRight size={12} aria-hidden="true" className="shrink-0 rtl:-scale-x-100" />
            </Link>
          </div>
        )}
      </div>
    </Boundary>
  );
}
