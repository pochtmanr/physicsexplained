import { getTranslations } from "next-intl/server";
import { PageLoader } from "@/components/layout/page-loader";

// Shown inside the Ask card while a chat streams in, so the card and its chat
// list stay put instead of the whole page area turning into a loader.
export default async function Loading() {
  const t = await getTranslations("common");
  return (
    <div className="flex min-h-0 flex-1">
      <PageLoader fill label={t("loadingLabel")} srLabel={t("loading")} />
    </div>
  );
}
