import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { menuIcon } from "@/components/app-shell/menu-items";
import { DashPage } from "@/components/dashboard/dash-page";
import { SavedList } from "@/components/dashboard/saved-list";
import surface from "@/components/sections/surface.module.css";
import { getCurrentUser } from "@/lib/auth/current-user";
import { resolveSaved } from "@/lib/saved/resolve";
import { listSaved } from "@/lib/saved/store";
import { getSsrClient } from "@/lib/supabase-server";

export default async function SavedPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/${locale}/sign-in?next=/${locale}/dashboard/saved`);
  const t = await getTranslations({ locale, namespace: "dashboard.saved" });

  const cards = await resolveSaved(await listSaved(await getSsrClient()), locale);

  return (
    <DashPage icon={menuIcon("saved")} title={t("title")} intro={t("intro")}>
      <section className={`${surface.shell} p-2 md:p-3`}>
        <div className={`${surface.tray} p-2 md:p-3`}>
          <SavedList cards={cards} />
        </div>
      </section>
    </DashPage>
  );
}
