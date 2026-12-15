import { getTranslations } from "next-intl/server";
import { SectionShell } from "./section-shell";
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
      tag={t("tag")}
      title={
        <>
          {t("titleLead")}{" "}
          <span className="font-display italic text-[var(--color-cyan)]">{t("titleHighlight")}</span>
        </>
      }
      intro={t("intro")}
    >
      <PhilosophyCards rules={rules} />
      <IosAppBand />
    </SectionShell>
  );
}
