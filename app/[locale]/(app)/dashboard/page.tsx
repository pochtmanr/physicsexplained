import { redirect } from "next/navigation";
import clsx from "clsx";
import { ArrowRight, NotebookPen } from "@/components/ui/icons";
import { getFormatter, getTranslations } from "next-intl/server";
import { loadBillingSnapshot } from "@/app/actions/account";
import { UsageMeter } from "@/components/account/usage-meter";
import { AskPromoCard } from "@/components/dashboard/ask-promo-card";
import { ContinueReading } from "@/components/dashboard/continue-reading";
import { DashPage, DashSection, SECTION_LINK } from "@/components/dashboard/dash-page";
import { ProfileCard } from "@/components/dashboard/profile-card";
import { planNoteOf } from "@/components/dashboard/profile-facts";
import { QuickLinks } from "@/components/dashboard/quick-links";
import surface from "@/components/sections/surface.module.css";
import { Link } from "@/i18n/navigation";
import { firstNameOf, getCurrentUser } from "@/lib/auth/current-user";
import { getSsrClient } from "@/lib/supabase-server";

const ARROW = "rtl:-scale-x-100";

export default async function DashboardHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/${locale}/sign-in?next=/${locale}/dashboard`);

  const t = await getTranslations({ locale, namespace: "dashboard.home" });
  const format = await getFormatter({ locale });
  const tProfile = await getTranslations({ locale, namespace: "dashboard.home.profile" });
  const db = await getSsrClient();

  const [snapshot, chats] = await Promise.all([
    loadBillingSnapshot(),
    db
      .from("ask_conversations")
      .select("id,title,updated_at")
      .order("updated_at", { ascending: false })
      .limit(3)
      .then(({ data }) => data ?? []),
  ]);
  const name = firstNameOf(user);

  return (
    <DashPage
      header={
        <ProfileCard
          tag={t("tag")}
          title={name ? t("greeting", { name }) : t("greetingPlain")}
          displayName={user.name ?? user.email ?? ""}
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
        />
      }
    >
      {/* Ask first: the way in, then what is left this month and the latest chats. */}
      <section className={clsx(surface.shell, "grid grid-cols-1 gap-2 p-2 md:grid-cols-5")}>
        <AskPromoCard className="md:col-span-3" />
        <div className={clsx(surface.tray, "flex flex-col gap-2 p-2 md:col-span-2")}>
          {snapshot ? (
            <div className={clsx(surface.card, "px-3 py-2.5")}>
              <UsageMeter snapshot={snapshot} />
            </div>
          ) : null}
          <div className="flex min-h-7 items-center justify-between gap-3 px-1">
            <h2 className="ui-eyebrow text-[11px] text-[var(--color-cyan-dim)]">{t("chats.recent")}</h2>
            <Link href="/ask" className={SECTION_LINK}>
              <NotebookPen size={13} aria-hidden="true" />
              {t("chats.new")}
            </Link>
          </div>
          {chats.length > 0 ? (
            <ul className="flex flex-col gap-1.5">
              {chats.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/ask/${c.id}`}
                    className={clsx(
                      "nav-link",
                      surface.card,
                      "group flex h-10 items-center justify-between gap-3 px-3 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]/50",
                    )}
                  >
                    <span className="min-w-0 truncate text-sm text-[var(--color-fg-0)]">
                      {c.title ?? t("chats.untitled")}
                    </span>
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className={clsx(ARROW, "shrink-0 text-[var(--color-fg-3)] group-hover:text-[var(--color-cyan)]")}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-1 pb-1 text-sm leading-relaxed text-[var(--color-fg-2)]">{t("chats.emptyText")}</p>
          )}
        </div>
      </section>

      <DashSection title={t("reading.title")}>
        <ContinueReading />
      </DashSection>

      <DashSection title={t("links.title")} flush>
        <QuickLinks />
      </DashSection>
    </DashPage>
  );
}
