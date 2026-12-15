"use client";
import { useMemo, type CSSProperties, type RefObject } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, Globe } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";
import { useTheme } from "@/lib/theme";
import { PanelReadout, PanelSection, PanelSegmented } from "@/components/playgrounds/_panel";
import { PlaygroundSide } from "@/components/playgrounds/_panel/playground-side";
import { HOLE_THEME, particleColor } from "./black-hole-scene";
import { PotentialDiagram } from "./potential-diagram";
import {
  AU_KM,
  PRESETS,
  PRESET_IDS,
  iscoPeriodSeconds,
  schwarzschildRadiusKm,
  secondsPerUnit,
  type PresetId,
} from "./presets";
import styles from "./side-panel.module.css";

/** The particle the panel follows: fixed when it is launched. */
export interface FollowedInfo {
  id: number;
  E: number;
  L: number;
}

/** Live figures, written every frame by the playground without React state. */
export interface LiveRefs {
  radius: RefObject<HTMLSpanElement | null>;
  speed: RefObject<HTMLSpanElement | null>;
  clock: RefObject<HTMLSpanElement | null>;
  status: RefObject<HTMLSpanElement | null>;
  marker: RefObject<SVGCircleElement | null>;
}

interface Props {
  preset: PresetId;
  open: boolean;
  guides: boolean;
  followed: FollowedInfo | null;
  live: LiveRefs;
  onOpenChange: (open: boolean) => void;
  onChangePreset: (preset: PresetId) => void;
  onEarthView: () => void;
}

const TOPICS = ["the-event-horizon", "the-schwarzschild-metric", "light-deflection-and-lensing"] as const;

function useDuration() {
  const t = useTranslations("play.black-hole.units");
  const locale = useLocale();
  return useMemo(() => {
    const nf = new Intl.NumberFormat(locale, { maximumSignificantDigits: 3 });
    return (seconds: number) => {
      if (seconds < 1) return `${nf.format(seconds * 1000)} ${t("ms")}`;
      if (seconds < 120) return `${nf.format(seconds)} ${t("s")}`;
      if (seconds < 2 * 3600) return `${nf.format(seconds / 60)} ${t("min")}`;
      if (seconds < 3 * 86400) return `${nf.format(seconds / 3600)} ${t("h")}`;
      return `${nf.format(seconds / 86400)} ${t("days")}`;
    };
  }, [locale, t]);
}

export function SidePanel({
  preset: presetId,
  open,
  guides,
  followed,
  live,
  onOpenChange,
  onChangePreset,
  onEarthView,
}: Props) {
  const t = useTranslations("play.black-hole");
  const locale = useLocale();
  const theme = useTheme();
  const duration = useDuration();
  const compact = useMemo(
    () => new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }),
    [locale],
  );
  const nf = useMemo(() => new Intl.NumberFormat(locale, { maximumSignificantDigits: 3 }), [locale]);

  const preset = PRESETS[presetId];
  const rsKm = schwarzschildRadiusKm(preset);
  const rsAu = rsKm / AU_KM;
  const palette = HOLE_THEME[theme];
  const followedColor = followed ? particleColor(followed.id, theme) : palette.grid;

  return (
    <PlaygroundSide
      title={t("title")}
      sceneId="BlackHolePlayground"
      aiPromptKey="play.black-hole.aiPrompt"
      open={open}
      onOpenChange={onOpenChange}
    >
      <PanelSegmented<PresetId>
        label={t("pickPreset")}
        value={presetId}
        onChange={onChangePreset}
        columns={3}
        options={PRESET_IDS.map((id) => ({
          value: id,
          label: t(`presets.${id}.name`),
          meta: `${compact.format(PRESETS[id].massSolar)} M☉`,
        }))}
      />

      <PanelSection>
        <div className={styles.head}>
          <p className={styles.kicker}>{t(`presets.${presetId}.kicker`)}</p>
          <h3 className={styles.name}>{t(`presets.${presetId}.name`)}</h3>
        </div>
        <p className={styles.story}>{t(`presets.${presetId}.story`)}</p>
        <PanelReadout
          items={[
            { label: t("facts.mass"), value: `${compact.format(preset.massSolar)} M☉` },
            { label: t("facts.distance"), value: `${compact.format(preset.distanceLy)} ${t("units.ly")}` },
            {
              label: t("facts.horizon"),
              value:
                rsAu >= 0.01
                  ? `${compact.format(rsKm)} ${t("units.km")} · ${nf.format(rsAu)} ${t("units.au")}`
                  : `${nf.format(rsKm)} ${t("units.km")}`,
              wide: true,
            },
            { label: t("facts.iscoPeriod"), value: duration(iscoPeriodSeconds(preset)) },
            { label: t("facts.sceneUnit"), value: duration(secondsPerUnit(preset)) },
          ]}
        />
        <p className={styles.caption}>{t(`presets.${presetId}.scale`)}</p>
        <button type="button" className={styles.earthButton} onClick={onEarthView}>
          <Globe size={14} aria-hidden="true" />
          {t("earthView", { angle: nf.format(preset.inclinationDeg) })}
        </button>
      </PanelSection>

      <PanelSection title={t("live.title")}>
        {followed ? (
          <>
            <div className={styles.liveHead} style={{ "--particle": followedColor } as CSSProperties}>
              <span className={styles.liveDot} aria-hidden="true" />
              <span className={styles.status} ref={live.status} aria-live="polite" />
            </div>
            <PanelReadout
              items={[
                { label: t("live.radius"), value: <><span ref={live.radius}>–</span> r<sub>s</sub></> },
                { label: t("live.speed"), value: <><span ref={live.speed}>–</span> c</> },
                { label: t("live.clock"), value: <span ref={live.clock}>–</span>, wide: true },
              ]}
            />
            <div className={styles.diagram}>
              <PotentialDiagram
                key={followed.id}
                L={followed.L}
                E={followed.E}
                color={followedColor}
                markerRef={live.marker}
                labels={{
                  potential: t("diagram.label"),
                  energy: t("diagram.energy"),
                  photonSphere: t("diagram.photonSphere"),
                  isco: t("diagram.isco"),
                  radius: t("diagram.radius"),
                }}
              />
            </div>
            <p className={styles.caption}>{t("diagram.hint")}</p>
          </>
        ) : (
          <p className={styles.hint}>{t("live.empty")}</p>
        )}
      </PanelSection>

      <PanelSection title={t("see.title")}>
        <ul className={styles.legend}>
          {(["shadow", "ring", "arc", "beaming", "stars"] as const).map((key) => (
            <li key={key}>
              <span className={styles.legendTerm}>{t(`see.${key}.term`)}</span> {t(`see.${key}.text`)}
            </li>
          ))}
        </ul>
        {guides ? (
          <ul className={styles.guides}>
            {(
              [
                ["horizon", palette.horizon],
                ["photonSphere", palette.photon],
                ["isco", palette.isco],
              ] as const
            ).map(([key, color]) => (
              <li key={key} style={{ "--swatch": color } as CSSProperties}>
                <span className={styles.swatch} aria-hidden="true" />
                <span>
                  <span className={styles.legendTerm}>{t(`guide.${key}.term`)}</span> {t(`guide.${key}.text`)}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </PanelSection>

      <PanelSection title={t("readMore")}>
        <div className={styles.links}>
          {TOPICS.map((slug) => (
            <Link key={slug} href={`/relativity/${slug}`} className={styles.link}>
              <span>{t(`topics.${slug}`)}</span>
              <ArrowUpRight size={13} aria-hidden="true" className="rtl:-scale-x-100" />
            </Link>
          ))}
        </div>
      </PanelSection>

      <PanelSection>
        <p className="text-xs leading-relaxed text-[var(--color-fg-2)]">{t("modelNote")}</p>
      </PanelSection>
    </PlaygroundSide>
  );
}
