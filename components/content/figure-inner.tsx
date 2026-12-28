"use client";
import type { FigureContent } from "@/lib/content/blocks";
import { getSimulation } from "@/lib/content/simulation-registry";
import { LazyMount } from "@/components/layout/lazy-mount";
import { SceneSkeleton } from "@/components/layout/scene-skeleton";
import { figureImageUrl } from "@/lib/storage-url";

export function FigureInner({ content }: { content: FigureContent }) {
  if (content.kind === "image") {
    const image = (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={figureImageUrl(content.src)}
        alt={content.alt}
        width={content.width}
        height={content.height}
        loading="lazy"
        decoding="async"
      />
    );
    if (!content.credit) return image;
    return (
      <>
        {image}
        <p className="mt-1.5 text-end text-xs text-[var(--color-fg-3)]">{content.credit}</p>
      </>
    );
  }
  const Component = getSimulation(content.component);
  // Gate mounting on viewport proximity: otherwise every scene chunk on the
  // essay (plus jsxgraph) downloads and initializes at hydration.
  return (
    <LazyMount fallback={<SceneSkeleton />}>
      <Component {...(content.props ?? {})} />
    </LazyMount>
  );
}
