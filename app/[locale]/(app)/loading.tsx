import { getTranslations } from "next-intl/server";
import { PageLoader } from "@/components/layout/page-loader";

// Shown inside the frame while a page of the signed-in area streams in, so
// the side menu stays put instead of being replaced by the site-wide loader.
export default async function Loading() {
  const t = await getTranslations("common");
  return (
    <div className="flex min-h-[60dvh]">
      <PageLoader fill label={t("loadingLabel")} srLabel={t("loading")} />
    </div>
  );
}
