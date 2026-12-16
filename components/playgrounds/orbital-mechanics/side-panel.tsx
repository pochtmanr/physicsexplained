"use client";
import { useMemo, type CSSProperties, type RefObject } from "react";
import { useLocale, useTranslations } from "next-intl";
import { PanelCard, PanelReadout, PanelSection, PanelSegmented } from "@/components/playgrounds/_panel";
import { PlaygroundSide } from "@/components/playgrounds/_panel/playground-side";
import { isPiece, rootId, type ImpactEvent } from "@/lib/physics/collisions";
import { PRESET_IDS, type PresetId } from "./presets";
import styles from "./side-panel.module.css";

/** What the bodies table lists. Speeds are live and written through refs. */
export interface RosterEntry {
  id: string;
  mass: number;
}

export interface LoggedImpact {
  key: number;
  event: ImpactEvent;
}

/** DOM nodes the parent writes live figures into; no React state. */
export interface LiveNodes {
  energy: HTMLSpanElement | null;
  fastest: HTMLSpanElement | null;
  speeds: Map<string, HTMLSpanElement>;
}

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preset: PresetId | "custom";
  onChangePreset: (preset: PresetId) => void;
  roster: readonly RosterEntry[];
  /** Newest first. */
  impacts: readonly LoggedImpact[];
  impactCount: number;
  live: RefObject<LiveNodes>;
  /** Translated names of the known bodies, by id. */
  bodyMeta: Record<string, { label?: string }>;
  colorOf: (id: string) => string;
}

function Dot({ color }: { color: string }) {
  return (
    <span aria-hidden="true" className={styles.dot} style={{ "--body": color } as CSSProperties} />
  );
}

/** The playground's side card: scenario picker, live figures and the rules. */
export function SidePanel({
  open,
  onOpenChange,
  preset,
  onChangePreset,
  roster,
  impacts,
  impactCount,
  live,
  bodyMeta,
  colorOf,
}: Props) {
  const t = useTranslations("play.orbital-mechanics");
  const tControls = useTranslations("play.controls");
  const locale = useLocale();
  const nf = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }), [locale]);

  const isCustom = preset === "custom";
  const interactions = t.raw("info.interactions") as string[];

  function nameOf(id: string): string {
    const label = bodyMeta[rootId(id)]?.label;
    if (isPiece(id)) return label ? t("live.pieceOf", { name: label }) : t("live.piece");
    return label ?? t("live.body");
  }

  /** In the event list, bodies without a name of their own go by their mass. */
  function nameWithMass(id: string, mass: number): string {
    const name = nameOf(id);
    return bodyMeta[rootId(id)]?.label ? name : `${name} (${nf.format(mass)})`;
  }

  return (
    <PlaygroundSide
      title={t("title")}
      sceneId="OrbitalMechanicsPlayground"
      aiPromptKey="play.orbital-mechanics.aiPrompt"
      open={open}
      onOpenChange={onOpenChange}
    >
      <PanelSection>
        <div className={styles.head}>
          <p className={styles.kicker}>{t("info.scenariosTitle")}</p>
          <h3 className={styles.scenarioTitle}>
            {isCustom ? tControls("custom") : t(`presets.${preset}`)}
          </h3>
        </div>
        <p className={styles.text}>{isCustom ? t("info.custom") : t(`presetsInfo.${preset}`)}</p>
      </PanelSection>

      <PanelSegmented
        label={t("info.scenariosTitle")}
        columns={2}
        value={preset}
        options={PRESET_IDS.map((id): { value: PresetId | "custom"; label: string } => ({
          value: id,
          label: t(`presets.${id}`),
        }))}
        onChange={(id) => {
          if (id !== "custom") onChangePreset(id);
        }}
      />

      <PanelSection title={t("live.title")}>
        <PanelReadout
          items={[
            { label: tControls("bodies"), value: nf.format(roster.length) },
            { label: t("live.collisions"), value: nf.format(impactCount) },
            {
              label: t("live.fastest"),
              value: <span ref={(el) => void (live.current.fastest = el)}>–</span>,
            },
            {
              label: t("live.energy"),
              value: <span ref={(el) => void (live.current.energy = el)}>–</span>,
            },
          ]}
        />
      </PanelSection>

      <PanelSection title={tControls("bodies")}>
        {roster.length > 0 ? (
          <PanelCard className={styles.tableCard}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">{t("live.name")}</th>
                  <th scope="col">{tControls("mass")}</th>
                  <th scope="col">{tControls("speed")}</th>
                </tr>
              </thead>
              <tbody>
                {roster.map((entry) => (
                  <tr key={entry.id}>
                    <td>
                      <span className={styles.body}>
                        <Dot color={colorOf(entry.id)} />
                        <span className="truncate">{nameOf(entry.id)}</span>
                      </span>
                    </td>
                    <td dir="ltr">{nf.format(entry.mass)}</td>
                    <td dir="ltr">
                      <span
                        ref={(el) => {
                          if (el) live.current.speeds.set(entry.id, el);
                          else live.current.speeds.delete(entry.id);
                        }}
                      >
                        –
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </PanelCard>
        ) : (
          <p className={styles.empty}>{t("live.noBodies")}</p>
        )}
      </PanelSection>

      <PanelSection title={t("events.title")}>
        {impacts.length > 0 ? (
          <ul className={styles.events}>
            {impacts.map(({ key, event }) => (
              <li key={key}>
                <span className={styles.dots}>
                  <Dot color={colorOf(event.survivorId)} />
                  <Dot color={colorOf(event.otherId)} />
                </span>
                <span>
                  {t(`events.${event.kind}`, {
                    main: nameWithMass(event.survivorId, event.survivorMass),
                    other: nameWithMass(event.otherId, event.otherMass),
                  })}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.empty}>{t("events.none")}</p>
        )}
      </PanelSection>

      <PanelSection title={t("info.title")}>
        <p className={styles.text}>{t("info.intro")}</p>
        <p className={styles.text}>{t("info.collisions")}</p>
        <p className={styles.text}>{t("info.chaos")}</p>
      </PanelSection>

      <PanelSection title={t("info.interactionsTitle")}>
        <PanelCard>
          <ul className={styles.tips}>
            {interactions.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </PanelCard>
      </PanelSection>
    </PlaygroundSide>
  );
}
