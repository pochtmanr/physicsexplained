"use client";
import { useMemo, type CSSProperties } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";
import {
  PanelCard,
  PanelReadout,
  PanelSection,
  PanelSegmented,
} from "@/components/playgrounds/_panel";
import { PlaygroundSide } from "@/components/playgrounds/_panel/playground-side";
import { formatSi } from "@/lib/physics/format-si";
import { DRAPER_POINT_K, blackbodyCss } from "@/lib/physics/quantum/blackbody-color";
import { visibleLineColor } from "@/lib/physics/quantum/bohr";
import { superscript } from "./draw";
import { LAMPS } from "./lines";
import {
  LAB_METALS,
  STRIP_VISIBLE,
  STRIP_WIDE,
  bohrAirNm,
  labMetal,
  lineEnergyEv,
  type BlackbodyReadings,
  type MetalId,
  type PhotocellReadings,
} from "./physics";
import { PRESET_IDS_BY_MODE, type PresetId } from "./presets";
import type { QuantumLightLabState } from "./schema";
import styles from "./side-panel.module.css";

const TOPICS = [
  "black-body-radiation",
  "the-photoelectric-effect",
  "the-momentum-of-light",
  "the-bohr-atom",
  "the-franck-hertz-experiment",
] as const;

interface Props {
  state: QuantumLightLabState;
  open: boolean;
  activePreset: PresetId | null;
  blackbody: BlackbodyReadings;
  photocell: PhotocellReadings;
  onOpenChange: (open: boolean) => void;
  onPreset: (id: PresetId) => void;
  onChange: (next: Partial<QuantumLightLabState>) => void;
}

/** 2.04 × 10¹³, for counts too large for a prefix. */
function scientific(value: number, digits = 3): string {
  if (!(value > 0)) return "0";
  const power = Math.floor(Math.log10(value));
  const mantissa = value / 10 ** power;
  return power === 0 ? mantissa.toPrecision(digits) : `${mantissa.toPrecision(digits)} × 10${superscript(power)}`;
}

function wavelengthText(nm: number): string {
  return nm < 1000 ? `${nm.toPrecision(4)} nm` : `${(nm / 1000).toPrecision(3)} µm`;
}

export function SidePanel({
  state,
  open,
  activePreset,
  blackbody,
  photocell,
  onOpenChange,
  onPreset,
  onChange,
}: Props) {
  const t = useTranslations("play.quantum-light-lab");
  const locale = useLocale();
  const pct = useMemo(() => new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }), [locale]);
  const nf0 = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }), [locale]);
  const mode = state.mode;

  return (
    <PlaygroundSide
      title={t("title")}
      sceneId="QuantumLightLabPlayground"
      aiPromptKey="play.quantum-light-lab.aiPrompt"
      open={open}
      onOpenChange={onOpenChange}
    >
      <PanelSection title={t(`modeIntro.${mode}.title`)}>
        <p className="text-[0.8125rem] leading-relaxed text-[var(--color-fg-1)]">{t(`modeIntro.${mode}.text`)}</p>
      </PanelSection>

      <PanelSection title={t("presetsTitle")}>
        <PanelSegmented<string>
          label={t("presetsTitle")}
          value={activePreset ?? ""}
          onChange={(id) => onPreset(id as PresetId)}
          columns={2}
          options={PRESET_IDS_BY_MODE[mode].map((id) => ({
            value: id,
            label: t(`presets.${id}.name`),
            meta: t(`presets.${id}.meta`),
          }))}
        />
        {activePreset ? <p className={styles.caption}>{t(`presets.${activePreset}.story`)}</p> : null}
      </PanelSection>

      {mode === "blackbody" ? <BlackbodySections state={state} r={blackbody} pct={pct} nf0={nf0} /> : null}
      {mode === "photocell" ? <PhotocellSections state={state} r={photocell} onChange={onChange} /> : null}
      {mode === "spectrometer" ? <SpectrometerSections state={state} onChange={onChange} /> : null}

      <PanelSection title={t("readMore")}>
        <div className={styles.links}>
          {TOPICS.map((slug) => (
            <Link key={slug} href={`/quantum/${slug}`} className={styles.link}>
              <span>{t(`topics.${slug}`)}</span>
              <ArrowUpRight size={13} aria-hidden="true" className="rtl:-scale-x-100" />
            </Link>
          ))}
        </div>
      </PanelSection>

      <PanelSection title={t("modelTitle")}>
        <p className={styles.note}>{t(`modelNote.${mode}`)}</p>
        <p className={styles.note}>{t(`sources.${mode}`)}</p>
      </PanelSection>
    </PlaygroundSide>
  );
}

/* ------------------------------------------------------------ black body */

function BlackbodySections({
  state,
  r,
  pct,
  nf0,
}: {
  state: QuantumLightLabState;
  r: BlackbodyReadings;
  pct: Intl.NumberFormat;
  nf0: Intl.NumberFormat;
}) {
  const t = useTranslations("play.quantum-light-lab");
  const glows = state.temperature >= DRAPER_POINT_K;
  return (
    <>
      <PanelSection title={t("readings")}>
        <PanelReadout
          items={[
            { label: t("bb.temperature"), value: `${nf0.format(state.temperature)} K` },
            { label: t("bb.peak"), value: wavelengthText(r.peakNm) },
            { label: t("bb.exitance"), value: formatSi(r.exitance, "W/m²") },
            { label: t("bb.peakPhoton"), value: `${r.peakPhotonEv.toPrecision(3)} eV` },
            { label: t("bb.visibleShare"), value: pct.format(r.visibleShare) },
            {
              label: t("bb.glow"),
              value: glows ? (
                <>
                  <span
                    className={styles.glow}
                    style={{ background: blackbodyCss(state.temperature) }}
                    aria-hidden="true"
                  />
                  {t("bb.glowSeen")}
                </>
              ) : (
                t("bb.glowNone")
              ),
            },
          ]}
        />
      </PanelSection>
      <PanelSection title={t("seeTitle")}>
        <PanelCard>
          <ul className={styles.legend}>
            {(
              [
                ["curve", "var(--color-amber)"],
                ["peak", "var(--color-cyan)"],
                ["rj", "var(--color-red)"],
                ["bands", "var(--color-fg-3)"],
                ["glow", glows ? blackbodyCss(state.temperature) : "var(--color-fg-4)"],
              ] as const
            ).map(([key, color]) => (
              <li key={key} style={{ "--swatch": color } as CSSProperties}>
                <span className={styles.legendSwatch} aria-hidden="true" />
                <span>
                  <span className={styles.legendTerm}>{t(`bbSee.${key}.term`)}</span> {t(`bbSee.${key}.text`)}
                </span>
              </li>
            ))}
          </ul>
        </PanelCard>
      </PanelSection>
    </>
  );
}

/* -------------------------------------------------------------- photocell */

function PhotocellSections({
  state,
  r,
  onChange,
}: {
  state: QuantumLightLabState;
  r: PhotocellReadings;
  onChange: (next: Partial<QuantumLightLabState>) => void;
}) {
  const t = useTranslations("play.quantum-light-lab");
  const status = state.intensity === 0 ? "dark" : r.aboveThreshold ? (r.currentA > 0 ? "flowing" : "stopped") : "below";
  const dot = status === "flowing" ? "var(--color-cyan)" : status === "below" ? "var(--color-red)" : "var(--color-fg-3)";
  return (
    <>
      <PanelSection title={t("pc.metal")}>
        <PanelSegmented<MetalId>
          label={t("pc.metal")}
          value={state.metal}
          onChange={(metal) => onChange({ metal })}
          columns={3}
          options={LAB_METALS.map((m) => ({
            value: m.id,
            label: t(`metals.${m.id}`),
            meta: `φ ${m.workFunctionEv.toFixed(2)} eV`,
          }))}
        />
        <p className={styles.caption}>{t("pc.metalHint")}</p>
      </PanelSection>

      <PanelSection title={t("readings")}>
        <div className={styles.status} style={{ "--dot": dot } as CSSProperties} aria-live="polite">
          <span className={styles.statusDot} aria-hidden="true" />
          <span>{t(`pc.status.${status}`)}</span>
        </div>
        <PanelReadout
          items={[
            { label: t("pc.photonEnergy"), value: `${r.photonEv.toFixed(2)} eV` },
            { label: t("pc.frequency"), value: `${scientific(r.frequencyHz)} Hz` },
            { label: t("pc.threshold"), value: `${r.thresholdNm.toFixed(0)} nm` },
            { label: t("pc.kMax"), value: `${r.kMaxEv.toFixed(2)} eV` },
            { label: t("pc.stopping"), value: `${r.stoppingV.toFixed(2)} V` },
            { label: t("pc.photonRate"), value: `${scientific(r.photonRate)} /s` },
            { label: t("pc.current"), value: formatSi(r.currentA, "A"), wide: true },
          ]}
        />
        <p className={styles.caption}>
          {t("pc.equation", {
            hv: r.photonEv.toFixed(2),
            phi: labMetal(state.metal).workFunctionEv.toFixed(2),
            k: r.aboveThreshold ? r.kMaxEv.toFixed(2) : "0",
          })}
        </p>
      </PanelSection>

      <PanelSection title={t("seeTitle")}>
        <PanelCard>
          <ul className={styles.legend}>
            {(
              [
                ["photons", "var(--color-magenta)"],
                ["electrons", "var(--color-cyan)"],
                ["reach", "var(--color-cyan)"],
                ["iv", "var(--color-cyan)"],
                ["point", "var(--color-amber)"],
                ["stopping", "var(--color-magenta)"],
              ] as const
            ).map(([key, color]) => (
              <li key={key} style={{ "--swatch": color } as CSSProperties}>
                <span className={styles.legendSwatch} aria-hidden="true" />
                <span>
                  <span className={styles.legendTerm}>{t(`pcSee.${key}.term`)}</span> {t(`pcSee.${key}.text`)}
                </span>
              </li>
            ))}
          </ul>
        </PanelCard>
      </PanelSection>
    </>
  );
}

/* ----------------------------------------------------------- spectrometer */

function SpectrometerSections({
  state,
  onChange,
}: {
  state: QuantumLightLabState;
  onChange: (next: Partial<QuantumLightLabState>) => void;
}) {
  const t = useTranslations("play.quantum-light-lab");
  const lamp = LAMPS[state.lamp];
  const lines = lamp.lines;
  const index = Math.min(state.line, lines.length - 1);
  const line = lines[index];
  const range = state.wide ? STRIP_WIDE : STRIP_VISIBLE;
  const strongest = Math.max(...lines.map((l) => l.intensity));
  const band = line.nm < 380 ? t("spec.uv") : line.nm > 750 ? t("spec.ir") : t("spec.visible");
  const order = lines.map((l, i) => ({ l, i })).sort((a, b) => a.l.nm - b.l.nm);

  return (
    <>
      <PanelSection title={t("spec.selected")}>
        <div className={styles.lineHead}>
          <h3 className={styles.lineName} dir="ltr">
            {line.name ? `${line.name} · ` : ""}
            {line.nm.toFixed(2)} nm
          </h3>
          <span className={styles.dim}>{band}</span>
        </div>
        <p className={styles.lineLevels} dir="ltr">
          {line.upper} → {line.lower}
        </p>
        <PanelReadout
          items={[
            { label: t("spec.airWavelength"), value: `${line.nm.toFixed(3)} nm` },
            { label: t("spec.photonEnergy"), value: `${lineEnergyEv(line.nm).toFixed(3)} eV` },
            { label: t("spec.intensity"), value: `${line.intensity.toLocaleString("en-US")} / ${strongest.toLocaleString("en-US")}` },
            ...(line.n
              ? [
                  {
                    label: t("spec.bohr"),
                    value: `${bohrAirNm(line.n.upper, line.n.lower).toFixed(3)} nm`,
                  },
                ]
              : []),
          ]}
        />
        {line.n ? (
          <p className={styles.caption}>{t("spec.bohrHint", { upper: line.n.upper, lower: line.n.lower })}</p>
        ) : null}
        {line.nm < range[0] || line.nm > range[1] ? <p className={styles.caption}>{t("spec.offStrip")}</p> : null}
      </PanelSection>

      <PanelSection title={t("spec.listTitle", { spectrum: lamp.spectrum })}>
        <ul className={styles.lineList}>
          {order.map(({ l, i }) => {
            const color = visibleLineColor(l.nm);
            const shown = l.nm >= range[0] && l.nm <= range[1];
            return (
              <li key={l.nm}>
                <button
                  type="button"
                  className={styles.lineButton}
                  aria-pressed={i === index}
                  data-hidden={!shown}
                  onClick={() => onChange(shown ? { line: i } : { line: i, wide: true })}
                >
                  <span
                    className={styles.lineSwatch}
                    data-band={!color}
                    style={color ? ({ "--swatch": color } as CSSProperties) : undefined}
                    aria-hidden="true"
                  />
                  <span className={styles.mono} dir="ltr">
                    {l.nm.toFixed(2)} nm
                  </span>
                  <span className={styles.mono} dir="ltr">
                    {l.name ?? (l.n ? `${l.n.upper}→${l.n.lower}` : l.upper.split(" ")[0])}
                  </span>
                  <span className={`${styles.mono} ${styles.dim}`} dir="ltr">
                    {l.intensity.toLocaleString("en-US")}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className={styles.caption}>{t("spec.intensityNote")}</p>
      </PanelSection>

      <PanelSection title={t("seeTitle")}>
        <PanelCard>
          <ul className={styles.legend}>
            {(
              [
                ["strip", "var(--color-fg-1)"],
                ["bands", "var(--color-fg-3)"],
                ["marker", "var(--color-magenta)"],
                [state.lamp === "h" ? "levels" : "sticks", "var(--color-magenta)"],
              ] as const
            ).map(([key, color]) => (
              <li key={key} style={{ "--swatch": color } as CSSProperties}>
                <span className={styles.legendSwatch} aria-hidden="true" />
                <span>
                  <span className={styles.legendTerm}>{t(`specSee.${key}.term`)}</span> {t(`specSee.${key}.text`)}
                </span>
              </li>
            ))}
          </ul>
        </PanelCard>
      </PanelSection>
    </>
  );
}
