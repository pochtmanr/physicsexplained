"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { CraftGlyph } from "./diagrams";
import { SPACECRAFT, type SpacecraftId } from "./spacecraft";
import styles from "./side-panel.module.css";

/**
 * Shows `/play/spacecraft/<id>.webp` when present; otherwise the craft glyph.
 * Drop files into `public/play/spacecraft/` — no code change needed.
 */
export function CraftPhoto({
  craftId,
  alt,
  color,
}: {
  craftId: SpacecraftId;
  alt: string;
  color: string;
}) {
  const craft = SPACECRAFT[craftId];
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [craftId]);

  return (
    <div className={styles.photo} style={{ "--craft": color } as CSSProperties}>
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element -- optional local asset; avoid next/image until files exist
        <img
          key={craft.imageSrc}
          src={craft.imageSrc}
          alt={alt}
          className={styles.photoImg}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className={styles.photoFallback}>
          <CraftGlyph id={craftId} color={color} />
        </div>
      )}
    </div>
  );
}
