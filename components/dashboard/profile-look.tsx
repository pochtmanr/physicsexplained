"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import Image from "next/image";
import { EquationDrift } from "@/components/sections/physics-ask-bg/equation-drift";
import { NodeGraph } from "@/components/sections/physics-ask-bg/node-graph";
import { COVERS, type CoverId } from "@/lib/profile/appearance";
import styles from "./profile-card.module.css";

const coverOf = (id: CoverId) => COVERS.find((c) => c.id === id)!;

/** The pictures are dark: text on them keeps the dark theme's colours in both themes. */
export function coverTheme(id: CoverId): "dark" | undefined {
  return coverOf(id).kind === "picture" ? "dark" : undefined;
}

/** A card's background. Fills its positioned parent. */
export function ProfileCover({ id, sizes, priority = false }: { id: CoverId; sizes: string; priority?: boolean }) {
  const cover = coverOf(id);
  return (
    <div aria-hidden="true" className={styles.cover} data-kind={cover.kind}>
      {cover.kind === "picture" ? (
        <Image
          src={`/images/profile/covers/${id}.webp`}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          className={styles.picture}
          style={{ objectPosition: cover.focus }}
        />
      ) : null}
      {id === "equations" ? <EquationDrift /> : null}
      {id === "network" ? <NodeGraph /> : null}
    </div>
  );
}

/** A round picture, or the reader's initial when there is none or it fails to load. */
export function ProfileAvatar({ url, name, className }: { url: string | null; name: string; className?: string }) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const ref = useRef<HTMLImageElement>(null);

  // A picture that failed before React took over fires no error event.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setFailedUrl(url);
  }, [url]);

  return (
    <span className={clsx(styles.avatar, className)}>
      {url && url !== failedUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={ref} src={url} alt="" referrerPolicy="no-referrer" onError={() => setFailedUrl(url)} />
      ) : (
        <span aria-hidden="true">{name.trim().slice(0, 1).toUpperCase() || "?"}</span>
      )}
    </span>
  );
}
