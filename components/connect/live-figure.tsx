"use client";

import dynamic from "next/dynamic";
import clsx from "clsx";
import surface from "@/components/sections/surface.module.css";
import { Badge } from "@/components/ui/badge";
import { Play } from "@/components/ui/icons";

/**
 * A real figure of the site, running: what "live figure" means on the
 * /connect page. The figure's code is fetched only when this is shown, which
 * is when its pop-up opens.
 */
const DampedPendulum = dynamic(
  () => import("@/components/physics/damped-pendulum-scene").then((m) => ({ default: m.DampedPendulumScene })),
  { ssr: false, loading: () => <div className="aspect-[4/3] w-full animate-pulse rounded-[var(--radius-tile)] bg-[var(--color-surface-2)]" /> },
);

export function LiveFigurePreview({ title, badge }: { title: string; badge: string }) {
  return (
    <div className={clsx(surface.card, "min-w-0 p-4")}>
      <div className="flex items-center justify-between gap-3">
        <span className="min-w-0 text-sm font-semibold text-[var(--color-fg-0)]">{title}</span>
        <Badge tone="cyan" icon={Play} className="shrink-0">
          {badge}
        </Badge>
      </div>
      {/* The figure lays itself out left to right in both languages. */}
      <div dir="ltr" className="mt-3 min-w-0">
        <DampedPendulum />
      </div>
    </div>
  );
}
