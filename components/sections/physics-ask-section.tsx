import { Sparkles, Gamepad2, ListChecks, Plugs, Target } from "@/components/ui/icons";
import { getTranslations } from "next-intl/server";
import { buttonVariants } from "@/components/ui/button";
import { getTrainGroups } from "@/lib/train/catalogue";
import { PhysicsAskCard } from "./physics-ask-card";
import { EquationDrift } from "./physics-ask-bg/equation-drift";
import { NodeGraph } from "./physics-ask-bg/node-graph";
import { AsciiArtBg } from "./physics-ask-bg/ascii-art-bg";
import { OrbitRings } from "./physics-ask-bg/orbit-rings";
import { TrainSteps } from "./physics-ask-bg/train-steps";
import { SectionShell } from "./section-shell";

/** A button's look on a span: the card around it is the link. */
function CardCta({ icon, label, primary }: { icon: React.ReactNode; label: string; primary?: boolean }) {
  return (
    <span className={buttonVariants({ variant: primary ? "primary" : "ghost", size: "cta-row" })}>
      {icon}
      <span>{label}</span>
    </span>
  );
}

/** Ask, the connector, the two playgrounds, and practice problems: the site's ways in. */
export async function PhysicsAskSection() {
  const t = await getTranslations("home.physicsAsk");
  const problems = getTrainGroups().reduce((n, g) => n + g.problems.length, 0);

  return (
    <SectionShell
      id="physics-ask"
      layout="split-start"
      titleBeside
      title={t.rich("title", {
        train: (chunks) => (
          <span className="inline-flex items-center gap-[0.25em] rounded-full border border-[color-mix(in_srgb,var(--color-amber)_50%,transparent)] bg-[color-mix(in_srgb,var(--color-amber)_12%,transparent)] px-[0.4em] py-[0.05em] align-[0.04em] text-[var(--color-amber)]">
            <Target aria-hidden="true" size="0.8em" className="shrink-0" />
            {chunks}
          </span>
        ),
      })}
      intro={t("subtitle")}
    >
      <div className="grid grid-cols-1 gap-2 md:grid-cols-6 md:gap-3">
        <PhysicsAskCard
          href="/ask"
          eyebrow={t("cards.ask.eyebrow")}
          kicker={t("cards.ask.kicker")}
          title={t("cards.ask.title")}
          body={t("cards.ask.body")}
          cta={<CardCta primary icon={<Sparkles aria-hidden="true" size={14} />} label={t("cards.ask.cta")} />}
          background={
            <AsciiArtBg
              src="/images/play/spacecraft.avif"
              align="right"
              sizes="(min-width: 1024px) 40vw, (min-width: 768px) 60vw, 100vw"
            />
          }
          imageBleed
          className="md:col-span-4"
        />
        <PhysicsAskCard
          href="/connect"
          eyebrow={t("cards.connect.eyebrow")}
          kicker={t("cards.connect.kicker")}
          title={t("cards.connect.title")}
          body={t("cards.connect.body")}
          cta={<CardCta icon={<Plugs aria-hidden="true" size={14} />} label={t("cards.connect.cta")} />}
          background={<EquationDrift />}
          className="md:col-span-2"
        />
        <PhysicsAskCard
          href="/play/orbital-mechanics"
          eyebrow={t("cards.orbits.eyebrow")}
          kicker={t("cards.orbits.kicker")}
          title={t("cards.orbits.title")}
          body={t("cards.orbits.body")}
          cta={<CardCta icon={<Gamepad2 aria-hidden="true" size={14} />} label={t("cards.orbits.cta")} />}
          background={<NodeGraph />}
          tone="play"
          className="md:col-span-3"
        />
        <PhysicsAskCard
          href="/play/spacecraft"
          eyebrow={t("cards.spacecraft.eyebrow")}
          kicker={t("cards.spacecraft.kicker")}
          title={t("cards.spacecraft.title")}
          body={t("cards.spacecraft.body")}
          cta={<CardCta icon={<Gamepad2 aria-hidden="true" size={14} />} label={t("cards.spacecraft.cta")} />}
          background={<OrbitRings />}
          tone="play"
          className="md:col-span-3"
        />
        <PhysicsAskCard
          href="/train"
          eyebrow={t("cards.train.eyebrow")}
          kicker={t("cards.train.kicker")}
          title={t("cards.train.title")}
          body={t("cards.train.body", { count: problems })}
          cta={<CardCta icon={<ListChecks aria-hidden="true" size={14} />} label={t("cards.train.cta")} />}
          background={null}
          bandAside={<TrainSteps />}
          tone="train"
          className="md:col-span-6"
        />
      </div>
    </SectionShell>
  );
}
