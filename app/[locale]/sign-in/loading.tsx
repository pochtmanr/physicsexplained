import { getTranslations } from "next-intl/server";
import { PageLoader } from "@/components/layout/page-loader";

// A loader for this page alone. There is none at app/[locale]: a loading file
// above a page that calls notFound() makes the missing page answer with 200
// (tests/app/loading-boundaries.test.ts). This page reads the session on every
// request, so reading the locale from the request here costs nothing.
export default async function Loading() {
  const t = await getTranslations("common");
  return <PageLoader label={t("loadingLabel")} srLabel={t("loading")} />;
}
