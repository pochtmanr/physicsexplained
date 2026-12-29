import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Target } from "@/components/ui/icons";
import { ChatGptMark, ClaudeMark } from "@/components/ui/assistant-marks";
import { getTrainGroups } from "@/lib/train/catalogue";
import { PhysicsAskCard } from "./physics-ask-card";
import { NodeGraph } from "./physics-ask-bg/node-graph";
import { OrbitRings } from "./physics-ask-bg/orbit-rings";
import { IconTitle, SectionShell } from "./section-shell";

export async function PhysicsAskSection() {
  const t = await getTranslations("home.physicsAsk");
  const problems = getTrainGroups().reduce((n, g) => n + g.problems.length, 0);

  return (
    <SectionShell
      id="physics-ask"
      title={<IconTitle icon={Target}>{t("title")}</IconTitle>}
    >
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3">
        <PhysicsAskCard href="/ask" title={t("cards.ask.title")} body={t("cards.ask.body")}>
          <Image
            src="/images/play/spacecraft.avif"
            alt=""
            fill
            sizes="(min-width: 1024px) 20vw, (min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </PhysicsAskCard>
        <PhysicsAskCard href="/connect" title={t("cards.connect.title")} body={t("cards.connect.body")}>
          <div className="flex h-full items-center justify-center gap-[10%] text-[var(--color-fg-0)]">
            <ClaudeMark className="w-1/4 max-w-14" />
            <ChatGptMark className="w-1/4 max-w-14" />
          </div>
        </PhysicsAskCard>
        <PhysicsAskCard
          href="/play/spacecraft"
          title={t("cards.spacecraft.title")}
          body={t("cards.spacecraft.body")}
        >
          <OrbitRings />
        </PhysicsAskCard>
        <PhysicsAskCard
          href="/train"
          title={t("cards.train.title")}
          body={t("cards.train.body", { count: problems })}
        >
          <NodeGraph />
        </PhysicsAskCard>
      </div>
    </SectionShell>
  );
}
