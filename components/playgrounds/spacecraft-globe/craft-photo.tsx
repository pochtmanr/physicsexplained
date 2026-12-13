"use client";

import { useState, type CSSProperties } from "react";
import { CraftGlyph } from "./diagrams";
import { SPACECRAFT, type SpacecraftId } from "./spacecraft";
import styles from "./side-panel.module.css";

/**
 * The photo of a craft from `public/play/spacecraft/`, large at the top of the
 * card or small in the picker. The frame holds its size while the file loads;
 * if it never does, the craft glyph takes its place. Render with `key={id}`.
 */
export function CraftPhoto({
  craftId,
  alt,
  color,
  caption,
  thumb = false,
}: {
  craftId: SpacecraftId;
  /** Empty in the picker, where the craft's name stands next to it. */
  alt: string;
  color: string;
  caption?: string;
  thumb?: boolean;
}) {
  const { imageSrc, imagePosition } = SPACECRAFT[craftId];
  const [status, setStatus] = useState<"loading" | "loaded" | "failed">("loading");

  const frame = (
    <div
      className={thumb ? styles.thumb : styles.photo}
      style={{ "--craft": color } as CSSProperties}
    >
      {status !== "failed" ? (
        // eslint-disable-next-line @next/next/no-img-element -- small local webp files, already sized
        <img
          src={imageSrc}
          alt={alt}
          className={styles.photoImg}
          data-loaded={status === "loaded" ? "true" : undefined}
          style={{ objectPosition: imagePosition }}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("failed")}
        />
      ) : (
        <div className={styles.photoFallback}>
          <CraftGlyph id={craftId} color={color} />
        </div>
      )}
    </div>
  );

  if (thumb) return frame;
  return (
    <figure>
      {frame}
      {caption && status !== "failed" ? (
        <figcaption className={styles.photoCaption}>{caption}</figcaption>
      ) : null}
    </figure>
  );
}
