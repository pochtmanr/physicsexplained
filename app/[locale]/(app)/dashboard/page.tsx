import { redirect } from "next/navigation";
import clsx from "clsx";
import { ArrowRight, Bookmark, Check, Dumbbell, MessageCircleQuestion, Plus } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import { loadBillingSnapshot } from "@/app/actions/account";
import { UsageMeter } from "@/components/account/usage-meter";
import { AskPromoCard } from "@/components/dashboard/ask-promo-card";
import { ContinueReading } from "@/components/dashboard/continue-reading";
import { DashPage, DashSection, EmptyState, SECTION_LINK } from "@/components/dashboard/dash-page";
import { ProfileCard } from "@/components/dashboard/profile-card";
import { planNoteOf } from "@/components/dashboard/profile-facts";
import { SavedPreview } from "@/components/dashboard/saved-preview";
import { DifficultyChip } from "@/components/problems/difficulty-chip";
import surface from "@/components/sections/surface.module.css";
import { Link } from "@/i18n/navigation";
import { firstNameOf, getCurrentUser } from "@/lib/auth/current-user";
import { resolveSaved } from "@/lib/saved/resolve";
import { listSaved, type SavedEntry } from "@/lib/saved/store";
import { getSsrClient } from "@/lib/supabase-server";
import { getTrainGroups } from "@/lib/train/catalogue";
import { getSolvedProblemIds } from "@/lib/train/progress";

const ARROW = "rtl:-scale-x-100";

/** A failed read leaves its block empty instead of breaking the whole page. */
async function safe<T>(label: string, read: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await read();
  } catch (e) {
    console.error(`[dashboard] ${label}`, e);
    return fallback;
  }
}

export default async function DashboardHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/${locale}/sign-in?next=/${locale}/dashboard`);

  const t = await getTranslations({ locale, namespace: "dashboard.home" });
  const tDifficulty = await getTranslations({ locale, namespace: "common.problems.difficulty" });
  const format = await getFormatter({ locale });
  const tProfile = await getTranslations({ locale, namespace: "dashboard.home.profile" });
  const db = await getSsrClient();

  const [saved, solvedIds, snapshot, chats] = await Promise.all([
    safe<SavedEntry[]>("saved", () => listSaved(db), []),
    safe<string[]>("solved", () => getSolvedProblemIds(db, user.id), []),
    loadBillingSnapshot(),
    db
      .from("ask_conversations")
      .select("id,title,updated_at")
      .order("updated_at", { ascending: false })
      .limit(4)
      .then(({ data }) => data ?? []),
  ]);
  const latest = await resolveSaved(saved.slice(0, 4), locale);

  const problems = getTrainGroups().flatMap((g) => g.problems);
  const solved = new Set(solvedIds);
  const solvedCount = problems.filter((p) => solved.has(p.id)).length;
  const nextUp = problems.filter((p) => !solved.has(p.id)).slice(0, 3);
  const name = firstNameOf(user);

  const stat = (
    href: string,
    icon: React.ReactNode,
    label: string,
    value: React.ReactNode,
    note: string,
  ) => (
    <Link
      href={href}
      className={clsx(
        "nav-link",
        surface.card,
        "group flex flex-col gap-3 p-4 md:col-span-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]/50 md:p-5",
      )}
    >
      <span className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-cyan-dim)]">
        <span className="inline-flex items-center gap-2">
          {icon}
          {label}
        </span>
        <ArrowRight
          size={14}
          strokeWidth={1.6}
          aria-hidden="true"
          className={clsx(
            ARROW,
            "text-[var(--color-fg-3)] transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-[var(--color-cyan)] motion-reduce:transition-none rtl:group-hover:-translate-x-0.5",
          )}
        />
      </span>
      <span className="text-3xl tabular-nums tracking-tight text-[var(--color-fg-0)] md:text-4xl">{value}</span>
      <span className="text-sm text-[var(--color-fg-2)]">{note}</span>
    </Link>
  );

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
      <section className={clsx(surface.shell, "p-2 md:p-3")}>
        {/* Phones: Ask first, then the counts. From md: counts stacked beside it. */}
        <div className="grid grid-cols-1 gap-2 md:grid-cols-5 md:grid-rows-2">
          <AskPromoCard className="md:col-span-3 md:col-start-3 md:row-span-2 md:row-start-1" />
          {stat(
            "/dashboard/saved",
            <Bookmark size={14} strokeWidth={1.6} aria-hidden="true" />,
            t("stats.saved"),
            saved.length,
            t("stats.savedNote", { count: saved.length }),
          )}
          {stat(
            "/dashboard/train",
            <Dumbbell size={14} strokeWidth={1.6} aria-hidden="true" />,
            t("stats.train"),
            <>
              {solvedCount}
              <span className="text-xl text-[var(--color-fg-3)]"> / {problems.length}</span>
            </>,
            t("stats.trainNote", { left: problems.length - solvedCount }),
          )}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-2 md:gap-4 xl:grid-cols-2">
        <DashSection title={t("reading.title")}>
          <ContinueReading />
        </DashSection>

        <DashSection
          title={t("saved.title")}
          action={
            saved.length > 0 ? (
              <Link href="/dashboard/saved" className={SECTION_LINK}>
                {t("seeAll")}
                <ArrowRight size={12} strokeWidth={1.8} aria-hidden="true" className={ARROW} />
              </Link>
            ) : null
          }
        >
          {latest.length > 0 ? (
            <SavedPreview cards={latest} />
          ) : (
            <EmptyState
              icon={<Bookmark size={18} strokeWidth={1.6} />}
              title={t("saved.emptyTitle")}
              text={t("saved.emptyText")}
            />
          )}
        </DashSection>

        <DashSection
          title={t("train.title")}
          action={
            <Link href="/dashboard/train" className={SECTION_LINK}>
              {t("seeAll")}
              <ArrowRight size={12} strokeWidth={1.8} aria-hidden="true" className={ARROW} />
            </Link>
          }
        >
          {nextUp.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {nextUp.map((p) => (
                <li key={p.id}>
                  <Link
                    href={p.href}
                    className={clsx(
                      "nav-link",
                      surface.card,
                      "group flex items-center justify-between gap-3 p-3 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]/50 md:px-4",
                    )}
                  >
                    <span className="min-w-0 text-sm text-[var(--color-fg-0)] transition-colors group-hover:text-[var(--color-cyan)] md:text-base">
                      {p.title}
                    </span>
                    <DifficultyChip difficulty={p.difficulty} label={tDifficulty(p.difficulty)} className="shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={<Check size={18} strokeWidth={2} />}
              title={t("train.doneTitle")}
              text={t("train.doneText")}
            />
          )}
        </DashSection>

        <DashSection
          title={t("chats.title")}
          action={
            <Link href="/ask" className={SECTION_LINK}>
              <Plus size={12} strokeWidth={2} aria-hidden="true" />
              {t("chats.new")}
            </Link>
          }
        >
          {snapshot ? (
            <div className={clsx(surface.card, "mb-2 p-3 md:p-4")}>
              <UsageMeter snapshot={snapshot} />
            </div>
          ) : null}
          {chats.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {chats.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/ask/${c.id}`}
                    className={clsx(
                      "nav-link",
                      surface.card,
                      "group flex items-center justify-between gap-3 p-3 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]/50 md:px-4",
                    )}
                  >
                    <span className="min-w-0 truncate text-sm text-[var(--color-fg-0)] transition-colors group-hover:text-[var(--color-cyan)]">
                      {c.title ?? t("chats.untitled")}
                    </span>
                    <ArrowRight
                      size={14}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className={clsx(ARROW, "shrink-0 text-[var(--color-fg-3)] group-hover:text-[var(--color-cyan)]")}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={<MessageCircleQuestion size={18} strokeWidth={1.6} />}
              title={t("chats.emptyTitle")}
              text={t("chats.emptyText")}
            />
          )}
        </DashSection>
      </div>
    </DashPage>
  );
}
