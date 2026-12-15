"use client";

import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import clsx from "clsx";
import { Maximize2 } from "@/components/ui/icons";
import { Dialog } from "@/components/ui/dialog";
import { ImageCredit } from "./image-credit";
import type { ImageCredit as Credit } from "@/lib/content/physicist-portraits";

interface Props {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  caption?: string;
  source: Credit | null;
  /** For the picture in the dialog. */
  imageClassName?: string;
  /** The picture as it sits on the page. */
  children: ReactNode;
}

/** A picture on the page that opens whole, with its credit, in a dialog. */
export function ZoomImage({ src, width, height, alt, title, caption, source, imageClassName, children }: Props) {
  const t = useTranslations("common.pages.physicists");
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("enlarge", { title })}
        className="group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-[calc(var(--radius-tile)-4px)] bg-[var(--color-surface-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
      >
        {children}
        <span
          aria-hidden="true"
          className="absolute end-2 top-2 inline-flex size-8 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--color-bg-0)_70%,transparent)] text-[var(--color-fg-0)] opacity-70 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none pointer-coarse:opacity-100"
        >
          <Maximize2 size={14} />
        </span>
      </button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={title}
        description={caption}
        size="lg"
        closeLabel={t("close")}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          width={width}
          height={height}
          alt={alt}
          className={clsx("mx-auto h-auto max-h-[68dvh] w-auto max-w-full rounded-[var(--radius-tile)]", imageClassName)}
        />
        {source ? (
          <p className="mt-3">
            <ImageCredit source={source} />
          </p>
        ) : null}
      </Dialog>
    </>
  );
}
