"use client";

import { createContext, useContext } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { PageLoader } from "@/components/layout/page-loader";
import styles from "./playground-loading.module.css";

/** The picture of the playground that is loading, under public/. */
export const PlaygroundBackdrop = createContext<string | null>(null);

/** The site's atom loader over the playground's own picture, out of focus. */
export function PlaygroundLoading() {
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
      </div>
    </div>
  );
}
