import { getTranslations } from "next-intl/server";
import { PageLoader } from "@/components/layout/page-loader";

// Shown inside the frame while a page of the signed-in area streams in, so
// the side menu stays put instead of being replaced by the site-wide loader.
// As tall as the page area, so the orb is in the middle of the screen.
export default async function Loading() {
  const t = await getTranslations("common");
  return (
    <div className="flex min-h-[calc(100dvh-var(--nav-h)-0.5rem)] md:min-h-[calc(100dvh-var(--nav-h)-1.5rem)]">
      <PageLoader fill label={t("loadingLabel")} srLabel={t("loading")} />
    </div>
  );
}
