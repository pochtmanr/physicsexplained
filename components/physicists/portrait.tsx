import type { CSSProperties } from "react";
import { getTranslations } from "next-intl/server";
import { initials, type Portrait } from "@/lib/content/physicist-portraits";
import { ImageCredit } from "./image-credit";
import { ZoomImage } from "./zoom-image";

const TALLEST = 3 / 4;
const WIDEST = 3 / 2;
const FRAME = "aspect-[var(--frame)] max-h-[60svh] w-full md:max-h-none";

/** The frame takes the picture's own shape, within 3:4 and 3:2. */
export function frameRatio(portrait: Pick<Portrait, "width" | "height">): number {
  return Math.min(WIDEST, Math.max(TALLEST, portrait.width / portrait.height));
}

/** Wider than tall: the header gives it a wider column. */
export function isWidePortrait(portrait: Portrait | null): boolean {
  return portrait !== null && frameRatio(portrait) > 1.15;
}

/** The picture in a physicist's title card, or their initials without one. */
export async function PhysicistPortrait({
  portrait,
  name,
  locale,
}: {
  portrait: Portrait | null;
  name: string;
  locale: string;
}) {
  if (!portrait) {
    return (
      <div
        aria-hidden="true"
        className="hidden aspect-square w-full select-none items-center justify-center rounded-[calc(var(--radius-tile)-4px)] bg-[var(--color-surface-2)] text-[7rem] leading-none tracking-tight text-[var(--color-fg-4)] md:flex xl:text-[9rem]"
      >
        {initials(name)}
      </div>
    );
  }

  const t = await getTranslations("common.pages.physicists");
  const alt = t("portraitAlt", { name });
  return (
    <figure className="flex h-full flex-col">
      <div className={FRAME} style={{ "--frame": frameRatio(portrait) } as CSSProperties}>
        <ZoomImage
          src={portrait.src}
          width={portrait.width}
          height={portrait.height}
          alt={alt}
          title={name}
          source={portrait.source}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portrait.src}
            width={portrait.width}
            height={portrait.height}
            alt={alt}
            fetchPriority="high"
            style={{ objectPosition: `${portrait.focusX}% ${portrait.focusY}%` }}
            className="h-full w-full object-cover"
          />
        </ZoomImage>
      </div>
      {portrait.source ? (
        <figcaption className="px-1.5 pt-2 pb-1 leading-snug">
          {portrait.note && locale === "en" ? (
            <span className="block text-xs leading-snug text-[var(--color-fg-2)]">{portrait.note}</span>
          ) : null}
          <ImageCredit source={portrait.source} />
        </figcaption>
      ) : null}
    </figure>
  );
}
