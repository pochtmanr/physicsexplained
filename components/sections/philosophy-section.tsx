import { getTranslations } from "next-intl/server";
import { IconTitle, SectionShell } from "./section-shell";
import { Lightbulb } from "@/components/ui/icons";
import { PhilosophyCards } from "./philosophy-cards";
import { IosAppBand } from "./ios-app-band";

interface Rule {
  label: string;
  title: string;
  body: string;
  cta?: string;
}

export async function PhilosophySection() {
  const t = await getTranslations("home.philosophy");
  const rules = t.raw("rules") as readonly Rule[];

  return (
    <SectionShell
      id="how-we-teach"
      title={<IconTitle icon={Lightbulb}>{t("title")}</IconTitle>}
      intro={t("intro")}
    >
      <PhilosophyCards rules={rules} />
      <IosAppBand />
    </SectionShell>
  );
}
