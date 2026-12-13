import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { loadBillingSnapshot } from "@/app/actions/account";
import { ProfileTab } from "@/components/account/profile-tab";
import { DashPage } from "@/components/dashboard/dash-page";
import surface from "@/components/sections/surface.module.css";
import { getCurrentUser } from "@/lib/auth/current-user";

export default async function AccountPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/${locale}/sign-in?next=/${locale}/dashboard/account`);
  const t = await getTranslations({ locale, namespace: "dashboard.account" });
  const snapshot = await loadBillingSnapshot();

  return (
    <DashPage tag={t("tag")} title={t("title")} intro={t("intro")}>
      <section className={`${surface.shell} p-2 md:p-3`}>
        <div className="mx-auto w-full max-w-3xl p-1 md:p-2">
          <ProfileTab
            user={{
              id: user.id,
              email: user.email,
              fullName: user.name,
              avatarUrl: user.avatarUrl,
              provider: user.provider,
              joinedAt: user.joinedAt,
            }}
            snapshot={snapshot}
          />
        </div>
      </section>
    </DashPage>
  );
}
