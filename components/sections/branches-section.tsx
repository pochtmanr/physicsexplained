import { Atom } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import { BRANCHES } from "@/lib/content/branches";
import { Link } from "@/i18n/navigation";
import { WIDE_CONTAINER } from "@/lib/layout";
import { BranchFigure } from "./branch-figures/branch-figure";
import { isBranchFigureKind } from "./branch-figures/points";
import { PhysicsAskCard } from "./physics-ask-card";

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
    <section id="branches" className={`${WIDE_CONTAINER} mt-20 md:mt-32 lg:mt-48`}>
      <div className="font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]">
        {t("tag")}
      </div>
      <h2 className="mt-4 text-3xl md:text-5xl tracking-tight leading-[1.1] text-[var(--color-fg-0)]">
        {t("sectionTitleLead")}{" "}
        <span className="font-display italic text-[var(--color-cyan)]">
          {t("sectionTitleHighlight")}
        </span>
      </h2>
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <p className="text-sm md:text-xl text-[var(--color-fg-1)] max-w-[48ch]">
          {t("sectionSubtitle")}
        </p>
        <p className="font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]">
          {t("sectionStats", {
            live: live.length,
            topics,
            soon: BRANCHES.length - live.length,
          })}
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-0 sm:grid-cols-2 md:grid-cols-3 [&>*]:-mt-px [&>*]:-ms-px">
        {BRANCHES.map((branch) => {
          const isLive = branch.status === "live";
          const item = items[branch.slug];
          return (
            <PhysicsAskCard
              key={branch.slug}
              href={`/${branch.slug}`}
              eyebrow={branch.eyebrow}
              kicker={
                isLive
                  ? t("topicsCount", { count: branch.topics.length })
                  : t("comingSoon")
              }
              title={item?.title ?? branch.title}
              body={item?.subtitle ?? branch.subtitle}
              tone={isLive ? "ask" : "play"}
              background={
                isBranchFigureKind(branch.slug) ? (
                  <div
                    className={`pointer-events-none absolute bottom-3 end-3 w-[62%] max-w-[250px] ${
                      isLive
                        ? "text-[var(--color-cyan-dim)]"
                        : "text-[var(--color-magenta)]"
                    }`}
                  >
                    <BranchFigure kind={branch.slug} />
                  </div>
                ) : null
              }
            />
          );
        })}
      </div>
      <div className="mt-10 flex justify-center">
        <Link
          href="/classical-mechanics"
          className={buttonVariants({ variant: "ghost", size: "cta-row", className: "nav-link" })}
        >
          <Atom aria-hidden="true" size={14} strokeWidth={1.6} />
          {tHero("ctaPrimary")}
        </Link>
      </div>
    </section>
  );
}
