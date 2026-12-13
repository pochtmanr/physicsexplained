import { getTranslations } from "next-intl/server";
import { PageLoader } from "@/components/layout/page-loader";

// Shown under the nav while any route segment under [locale] streams in.
export default async function Loading() {
  const t = await getTranslations("common");
  return <PageLoader label={t("loadingLabel")} srLabel={t("loading")} />;
}
