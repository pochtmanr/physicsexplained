"use client";

import { useTranslations } from "next-intl";
import { PageLoader } from "@/components/layout/page-loader";

/** The site's atom loader, centred over the whole scene. */
export function PlaygroundLoading() {
  const t = useTranslations("common");
  return (
    <div className="absolute inset-0">
      <PageLoader fill label={t("loadingLabel")} srLabel={t("loading")} />
    </div>
  );
}
