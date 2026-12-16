import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { menuIcon } from "@/components/app-shell/menu-items";
import { DashPage } from "@/components/dashboard/dash-page";
import surface from "@/components/sections/surface.module.css";
import { TrainList } from "@/components/train/train-list";
import { getCurrentUser } from "@/lib/auth/current-user";
import { getSsrClient } from "@/lib/supabase-server";
import { getLocalizedTrainGroups } from "@/lib/train/localize";
import { getSolvedProblemIds } from "@/lib/train/progress";

export default async function DashboardTrainPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/${locale}/sign-in?next=/${locale}/dashboard/train`);
  const t = await getTranslations({ locale, namespace: "dashboard.train" });

  const [groups, solved] = await Promise.all([
    getLocalizedTrainGroups(locale),
    getSolvedProblemIds(await getSsrClient(), user.id).catch((e) => {
      console.error("[dashboard/train]", e);
      return [] as string[];
    }),
  ]);

  return (
    <DashPage icon={menuIcon("train")} title={t("title")} intro={t("intro")}>
      <section className={`${surface.shell} p-2 md:p-3`}>
        <TrainList groups={groups} solved={solved} />
      </section>
    </DashPage>
  );
}
