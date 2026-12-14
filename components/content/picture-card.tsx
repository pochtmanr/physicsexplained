import clsx from "clsx";
import type { ReactNode } from "react";
import { ZoomImage } from "@/components/physicists/zoom-image";
import surface from "@/components/sections/surface.module.css";
import type { ImageCredit } from "@/lib/content/physicist-portraits";
import styles from "./picture-card.module.css";

/**
 * A picture in an article. Every one is the same card: the image in one frame
 * size, with its title and description next to it. It opens whole.
 */
export function PictureCard({
  src,
  width,
  height,
  alt,
  title,
  text,
  source = null,
  fit,
  focus,
  children,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  text?: string;
  source?: ImageCredit | null;
  /** "cover" fills the frame with a photo; "contain" shows all of a document or drawing. */
  fit: "cover" | "contain";
  /** CSS object-position, when the middle is the wrong part to show. */
  focus?: string;
  /** Links and credit under the description. */
  children?: ReactNode;
}) {
  // The dictionary's line drawings are made for the dark theme and invert in
  // the light one.
  const tone = src.startsWith("/images/dictionary/") && src.endsWith(".svg") ? "dictionary-illustration" : undefined;
  return (
    <figure className={clsx(surface.card, styles.card, "not-prose p-1.5 md:p-2")}>
      <div className={styles.body}>
        <div className="aspect-[4/3] w-full">
          <ZoomImage
            src={src}
            width={width}
            height={height}
            alt={alt}
            title={title}
            caption={text}
            source={source}
            imageClassName={tone}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              width={width}
              height={height}
              alt={alt}
              loading="lazy"
              style={focus ? { objectPosition: focus } : undefined}
              className={clsx("h-full w-full", fit === "contain" ? "object-contain p-3" : "object-cover", tone)}
            />
          </ZoomImage>
        </div>
        <figcaption className="px-2 py-2.5 text-sm leading-relaxed">
          <span className="block text-base leading-snug font-semibold text-[var(--color-fg-0)]">{title}</span>
          {text ? <span className="mt-2 block text-[var(--color-fg-1)]">{text}</span> : null}
          {children}
        </figcaption>
      </div>
    </figure>
  );
}

export const PICTURE_LINK =
  "mt-3 block text-[var(--color-cyan-dim)] underline underline-offset-[3px] transition-colors hover:text-[var(--color-cyan)] motion-reduce:transition-none";
