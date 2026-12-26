import { redirect } from "next/navigation";
import { getFormatter, getTranslations } from "next-intl/server";
import { loadBillingSnapshot } from "@/app/actions/account";
import { ProfileTab } from "@/components/account/profile-tab";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { DashPage } from "@/components/dashboard/dash-page";
import { OVER_PICTURE } from "@/components/dashboard/over-picture";
import { ProfileCard } from "@/components/dashboard/profile-card";
import { planNoteOf } from "@/components/dashboard/profile-facts";
import { getCurrentUser } from "@/lib/auth/current-user";
import { BRANCH_SLUGS } from "@/lib/profile/survey-branches";
import { loadSurvey } from "@/lib/profile/survey-store";

export default async function AccountPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/${locale}/sign-in?next=/${locale}/dashboard/account`);
  const t = await getTranslations({ locale, namespace: "dashboard.account" });
  const format = await getFormatter({ locale });
  const tProfile = await getTranslations({ locale, namespace: "dashboard.home.profile" });
  const snapshot = await loadBillingSnapshot();
  const { survey } = await loadSurvey();
  const name = user.name ?? user.email ?? t("tag");

  return (
    <DashPage
      header={
        <ProfileCard
          tag={t("tag")}
          title={name}
          displayName={name}
          ownAvatarUrl={user.providerAvatarUrl}
          avatarId={user.avatarId}
          coverId={user.coverId}
          planLabel={snapshot?.plan.label ?? "Free"}
          planNote={planNoteOf(
            snapshot,
            (key, values) => tProfile(key, values),
            (iso) => format.dateTime(new Date(iso), { day: "numeric", month: "long" }),
          )}
          provider={user.provider}
          memberSince={
            user.joinedAt ? format.dateTime(new Date(user.joinedAt), { month: "long", year: "numeric" }) : null
          }
          action={<SignOutButton variant="ghost" className={OVER_PICTURE} />}
          onAccountPage
        />
      }
    >
      <ProfileTab
        user={{ id: user.id, email: user.email, provider: user.provider, joinedAt: user.joinedAt }}
        snapshot={snapshot}
        survey={survey}
        branches={BRANCH_SLUGS}
      />
    </DashPage>
  );
}
