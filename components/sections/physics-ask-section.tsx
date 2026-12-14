import { Sparkles, Gamepad2 } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { PhysicsAskCard } from "./physics-ask-card";
import { EquationDrift } from "./physics-ask-bg/equation-drift";
import { NodeGraph } from "./physics-ask-bg/node-graph";
import { AsciiArtBg } from "./physics-ask-bg/ascii-art-bg";
import { SectionShell } from "./section-shell";

export async function PhysicsAskSection() {
  const t = await getTranslations("home.physicsAsk");

  return (
    <SectionShell
      id="physics-ask"
      layout="split-start"
      titleBeside
      tag={t("tag")}
      title={t("title")}
      titleClassName="uppercase"
      intro={t("subtitle")}
      actions={
        <>
          <Link
            href="/ask"
            className={buttonVariants({ variant: "primary", size: "cta-row", className: "nav-link" })}
          >
            <Sparkles aria-hidden="true" size={14} strokeWidth={1.6} />
            <span>{t("ctaAsk")}</span>
          </Link>
          <Link
            href="/play"
            className={buttonVariants({ variant: "ghost", size: "cta-row", className: "nav-link" })}
          >
            <Gamepad2 aria-hidden="true" size={14} strokeWidth={1.6} />
            <span>{t("ctaPlay")}</span>
          </Link>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-2 md:grid-cols-5 md:gap-3">
        <PhysicsAskCard
          href="/ask"
          variant="default"
          eyebrow={t("cards.ask.eyebrow")}
          kicker={t("cards.ask.kicker")}
          title={t("cards.ask.title")}
          body={t("cards.ask.body")}
          background={
            <AsciiArtBg
              src="/images/landing/ascii-orbit.avif"
              align="right"
              sizes="(min-width: 1024px) 40vw, (min-width: 768px) 60vw, 100vw"
            />
          }
          imageBleed
          className="md:col-span-3"
        />
        <PhysicsAskCard
          href="/ask"
          variant="default"
          eyebrow={t("cards.answers.eyebrow")}
          kicker={t("cards.answers.kicker")}
          title={t("cards.answers.title")}
          body={t("cards.answers.body")}
          background={<EquationDrift />}
          className="md:col-span-2"
        />
        <PhysicsAskCard
          href="/play/orbital-mechanics"
          variant="default"
          eyebrow={t("cards.drop.eyebrow")}
          kicker={t("cards.drop.kicker")}
          title={t("cards.drop.title")}
          body={t("cards.drop.body")}
          background={<NodeGraph />}
          tone="play"
          className="md:col-span-2"
        />
        <PhysicsAskCard
          href="/play/orbital-mechanics"
          variant="default"
          eyebrow={t("cards.trace.eyebrow")}
          kicker={t("cards.trace.kicker")}
          title={t("cards.trace.title")}
          body={t("cards.trace.body")}
          background={
            <AsciiArtBg
              src="/images/landing/ascii-spiral.avif"
              align="left"
              sizes="(min-width: 1024px) 40vw, (min-width: 768px) 60vw, 100vw"
            />
          }
          imageBleed
          tone="play"
          className="md:col-span-3"
        />
      </div>
    </SectionShell>
  );
}
