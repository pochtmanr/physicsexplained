"use client";

import { Suspense, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft } from "@/components/ui/icons";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { AskAiLink, CopyLinkButton } from "@/app/[locale]/play/_components/share-buttons";
import { buttonVariants } from "@/components/ui/button";
import { PanelSide } from ".";
import styles from "./panel.module.css";

function BackLink({ className, label }: { className?: string; /** Words beside the arrow. */ label?: string }) {
  const t = useTranslations("play");
  // From a running simulation, back to the page about it; from a frame, to the index.
  const about = /(\/play\/[^/]+)\/run\/?$/.exec(usePathname() ?? "")?.[1];
  return (
    <Link
      href={about ?? "/play"}
      aria-label={t("back")}
      title={t("back")}
      className={buttonVariants({
        variant: "ghost",
        size: label ? "sm" : "icon",
        className: clsx("nav-link shrink-0", className),
      })}
    >
      <ArrowLeft size={15} aria-hidden="true" className="rtl:-scale-x-100" />
      {label}
    </Link>
  );
}

/**
 * The side card of a playground page. It is the page's only chrome, so it
 * carries the way back, the share link and Ask AI next to the title.
 */
export function PlaygroundSide({
  title,
  sceneId,
  aiPromptKey,
  open,
  onOpenChange,
  openLabel,
  exitLabel,
  children,
}: {
  title: ReactNode;
  sceneId: string;
  aiPromptKey: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Text of the pill that opens the card; "Info" by default. */
  openLabel?: string;
  /** Writes the way back out in words while the card is closed. */
  exitLabel?: string;
  children: ReactNode;
}) {
  const t = useTranslations("play.controls");
  return (
    <PanelSide
      title={title}
      open={open}
      onOpenChange={onOpenChange}
      openLabel={openLabel ?? t("info")}
      closeLabel={t("closeInfo")}
      wide
      headerStart={<BackLink />}
      headerEnd={
        <>
          <CopyLinkButton />
          {/* Reads the query string, which is unknown when the page is prebuilt. */}
          <Suspense fallback={null}>
            <AskAiLink sceneId={sceneId} aiPromptKey={aiPromptKey} />
          </Suspense>
        </>
      }
      closedExtra={<BackLink label={exitLabel} className={clsx(styles.glass, exitLabel ? styles.exitPill : styles.backPill)} />}
    >
      {children}
    </PanelSide>
  );
}
