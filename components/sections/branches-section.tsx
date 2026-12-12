import { Atom } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import { BRANCHES } from "@/lib/content/branches";
import { Link } from "@/i18n/navigation";
import { BranchCard } from "./branch-card";
import { isBranchFigureKind } from "./branch-figures/points";
import { SectionShell } from "./section-shell";

export async function BranchesSection() {
  const t = await getTranslations("home.branches");
  const tHero = await getTranslations("home.hero");

  const items = t.raw("items") as Record<
    string,
    { title: string; subtitle: string } | undefined
  >;
  const live = BRANCHES.filter((b) => b.status === "live");
  const topics = live.reduce((sum, b) => sum + b.topics.length, 0);

  return (
    <SectionShell
      id="branches"
      tag={t("tag")}
      title={
        <>
          {t("sectionTitleLead")}{" "}
          <span className="font-display italic text-[var(--color-cyan)]">
            {t("sectionTitleHighlight")}
          </span>
        </>
      }
      intro={t("sectionSubtitle")}
      actions={
        <Link
          href="/classical-mechanics"
          className={buttonVariants({ variant: "ghost", size: "cta-row", className: "nav-link" })}
        >
          <Atom aria-hidden="true" size={14} strokeWidth={1.6} />
          {tHero("ctaPrimary")}
        </Link>
      }
      aside={
        <p className="font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]">
          {t("sectionStats", {
            live: live.length,
            topics,
            soon: BRANCHES.length - live.length,
          })}
        </p>
      }
    >
      {/* Column counts keep each card wide enough to put its figure beside
          the text; the card itself falls back to stacking on phones. */}
      <div className="grid grid-cols-1 gap-2 md:gap-3 lg:grid-cols-2 2xl:grid-cols-3">
        {BRANCHES.map((branch) => {
          const isLive = branch.status === "live";
          const item = items[branch.slug];
          return (
            <BranchCard
              key={branch.slug}
              href={`/${branch.slug}`}
              eyebrow={branch.eyebrow}
              chip={
                isLive
                  ? t("topicsCount", { count: branch.topics.length })
                  : t("comingSoon")
              }
              title={item?.title ?? branch.title}
              body={item?.subtitle ?? branch.subtitle}
              tone={isLive ? "ask" : "play"}
              figure={isBranchFigureKind(branch.slug) ? branch.slug : undefined}
            />
          );
        })}
      </div>
    </SectionShell>
  );
}
