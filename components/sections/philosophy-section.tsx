import { getTranslations } from "next-intl/server";
import { SectionShell } from "./section-shell";
import { PhilosophyCards } from "./philosophy-cards";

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
    <SectionShell tag={t("tag")} title={t("title")} titleClassName="uppercase">
      <PhilosophyCards rules={rules} />
    </SectionShell>
  );
}
