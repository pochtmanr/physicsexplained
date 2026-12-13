"use client";
import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ShareButtons } from "./share-buttons";

interface Props {
  /** Localized title shown in the playground title bar */
  title: string;
  shareTitle: string;
  sceneId: string;
  aiPromptKey: string;
  /** Show a BETA badge next to the title */
  beta?: boolean;
  /** Hide the floating title pill; side chrome owns navigation. */
  hideHeader?: boolean;
  /** The playground component itself */
  children: React.ReactNode;
}

/**
 * Frames a playground: a floating glass title pill (same material as the
 * ChipBar) over the full-bleed scene. The pill sits 0.5rem / 0.75rem (md+)
 * from the container edges and is 2.875rem tall; `--panel-top` tells the
 * control-panel kit (components/playgrounds/_panel) where the side card may
 * start so it clears the pill. Keep the two in step.
 *
 * With `hideHeader`, only `--panel-top` (edge inset) is set so a side card
 * can sit flush with the scene.
 */
export function PlaygroundShell({
  title,
  shareTitle,
  sceneId,
  aiPromptKey,
  beta = false,
  hideHeader = false,
  children,
}: Props) {
  const t = useTranslations("play");
  const panelTop = hideHeader
    ? "[--panel-top:1rem] md:[--panel-top:1.25rem]"
    : "[--panel-top:4rem] md:[--panel-top:4.25rem]";

  return (
    <div className={`absolute inset-0 ${panelTop}`}>
      {!hideHeader ? (
        <header className="absolute inset-x-2 top-2 z-50 md:inset-x-3 md:top-3">
          <div className="flex items-center justify-between gap-2 rounded-full border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[color-mix(in_srgb,var(--color-surface-1)_82%,transparent)] p-1.5 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.55)] backdrop-blur-[16px] backdrop-saturate-[1.4]">
            <div className="flex min-w-0 items-center gap-2.5">
              <Link
                href="/play"
                aria-label={t("back")}
                title={t("back")}
                className={buttonVariants({ variant: "ghost", size: "icon", className: "nav-link shrink-0" })}
              >
                <ArrowLeft size={15} aria-hidden="true" className="rtl:-scale-x-100" />
              </Link>
              <h1 className="truncate font-mono text-xs uppercase tracking-wider text-[var(--color-fg-0)]">
                {title}
              </h1>
              {beta ? (
                <Badge tone="magenta" className="shrink-0">
                  {t("betaBadge")}
                </Badge>
              ) : null}
            </div>
            {/* Reads the query string, which is unknown when the page is prebuilt. */}
            <Suspense fallback={null}>
              <ShareButtons shareTitle={shareTitle} sceneId={sceneId} aiPromptKey={aiPromptKey} />
            </Suspense>
          </div>
        </header>
      ) : null}
      {children}
    </div>
  );
}
