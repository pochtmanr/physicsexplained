"use client";

import { createContext, useContext } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { PageLoader } from "@/components/layout/page-loader";
import styles from "./playground-loading.module.css";

/** The picture of the playground that is loading, under public/. */
export const PlaygroundBackdrop = createContext<string | null>(null);

/** The site's atom loader over the playground's own picture, out of focus. */
export function PlaygroundLoading({ progress }: { /** 0 to 1, when it is known: shown as a bar. */ progress?: number } = {}) {
  const t = useTranslations("common");
  const picture = useContext(PlaygroundBackdrop);
  return (
    <div className="absolute inset-0 overflow-hidden">
      {picture ? (
        <div aria-hidden="true" className={styles.backdrop}>
          <Image src={picture} alt="" fill sizes="50vw" priority />
        </div>
      ) : null}
      <div className="absolute inset-0">
        <PageLoader fill label={t("loadingLabel")} srLabel={t("loading")} />
        {progress === undefined ? null : (
          <div
            role="progressbar"
            aria-label={t("loading")}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
            className={styles.bar}
          >
            <span style={{ transform: `scaleX(${progress})` }} />
          </div>
        )}
      </div>
    </div>
  );
}
