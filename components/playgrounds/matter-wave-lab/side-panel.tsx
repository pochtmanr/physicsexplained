"use client";

import { useId, useMemo, type CSSProperties } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";
import {
  PanelCard,
  PanelGroup,
  PanelReadout,
  PanelSection,
  PanelSegmented,
  PanelSlider,
  type ReadoutItem,
} from "@/components/playgrounds/_panel";
import { PlaygroundSide } from "@/components/playgrounds/_panel/playground-side";
import { formatSi } from "@/lib/physics/format-si";
import { contrast, matterFringeSpacing, pathGuess, visibilityFor } from "@/lib/physics/quantum/two-path";
import { lengthText, roundSig, scientific } from "./format";
import type { RunCount } from "./lab-canvas";
import {
  BENCHES,
  CONTRAST_MIN_HITS,
  HITS_MAX,
  MIN_SPACING_RATIO,
  RULER_SIZES,
  beamReadings,
  benchOf,
  contrastEstimator,
  darkBand,
  meanGap,
  rulerFraction,
  screenModel,
  slitSetup,
} from "./physics";
import { PRESET_IDS, activePreset, type PresetId } from "./presets";
import type { MatterWaveLabState } from "./schema";
import styles from "./side-panel.module.css";

const TOPICS = [
  { key: "deBroglie", href: "/quantum/de-broglie-matter-waves" },
  { key: "electronDiffraction", href: "/quantum/electron-diffraction" },
  { key: "doubleSlit", href: "/quantum/the-double-slit-one-at-a-time" },
  { key: "wavePackets", href: "/quantum/wave-packets-and-group-velocity" },
  { key: "lightSlits", href: "/electromagnetism/diffraction-and-the-double-slit" },
] as const;

interface Props {
  state: MatterWaveLabState;
  count: RunCount;
  playing: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPreset: (id: PresetId) => void;
  onChange: (next: Partial<MatterWaveLabState>) => void;
}

export function SidePanel({ state, count, playing, open, onOpenChange, onPreset, onChange }: Props) {
  const t = useTranslations("play.matter-wave-lab");
  const preset = activePreset(state);
  const { target } = state;

  return (
    <PlaygroundSide
      title={t("title")}
      sceneId="MatterWaveLabPlayground"
      aiPromptKey="play.matter-wave-lab.aiPrompt"
      open={open}
      onOpenChange={onOpenChange}
    >
      <PanelSection title={t(`targetIntro.${target}.title`)}>
        <p className="text-[0.8125rem] leading-relaxed text-[var(--color-fg-1)]">{t(`targetIntro.${target}.text`)}</p>
        {BENCHES[state.particle].foil ? null : <p className={styles.caption}>{t("noFoil")}</p>}
      </PanelSection>

      <PanelSection title={t("presetsTitle")}>
        <PanelSegmented<string>
          label={t("presetsTitle")}
          value={preset ?? ""}
          onChange={(id) => onPreset(id as PresetId)}
          columns={2}
          options={PRESET_IDS.map((id) => ({
            value: id,
            label: t(`presets.${id}.name`),
            meta: t(`presets.${id}.meta`),
          }))}
        />
        {preset ? (
          <>
            <p className={styles.caption}>{t(`presets.${preset}.story`)}</p>
            <p className={styles.caption}>{t(`presets.${preset}.source`)}</p>
          </>
        ) : null}
      </PanelSection>

      <Readings state={state} count={count} playing={playing} />
      <Geometry state={state} onChange={onChange} />
      <Ruler state={state} />

      <PanelSection title={t("seeTitle")}>
        <PanelCard>
          <ul className={styles.legend}>
            {(
              [
                ["wave", "var(--color-cyan)"],
                ["hits", "var(--color-magenta)"],
                ["bars", "var(--color-cyan)"],
                ["curve", "var(--color-amber)"],
                ...(target === "two" ? ([["record", "var(--color-magenta)"]] as const) : []),
                ...(target === "foil" ? ([["rings", "var(--color-amber)"]] as const) : []),
              ] as const
            ).map(([key, color]) => (
              <li key={key} style={{ "--swatch": color } as CSSProperties}>
                <span className={styles.legendSwatch} aria-hidden="true" />
                <span>
                  <span className={styles.legendTerm}>{t(`see.${key}.term`)}</span> {t(`see.${key}.text`)}
                </span>
              </li>
            ))}
          </ul>
        </PanelCard>
      </PanelSection>

      <PanelSection title={t("readMore")}>
        <div className={styles.links}>
          {TOPICS.map(({ key, href }) => (
            <Link key={key} href={href} className={styles.link}>
              <span>{t(`topics.${key}`)}</span>
              <ArrowUpRight size={13} aria-hidden="true" className="rtl:-scale-x-100" />
            </Link>
          ))}
        </div>
      </PanelSection>

      <PanelSection title={t("modelTitle")}>
        <p className={styles.note}>{t(`modelNote.${target === "foil" ? "foil" : "slits"}`)}</p>
        <p className={styles.note}>{t("modelNote.hits")}</p>
        <p className={styles.note}>{t("modelNote.constants")}</p>
      </PanelSection>
    </PlaygroundSide>
  );
}

/* -------------------------------------------------------------- readings */

function Readings({ state, count, playing }: { state: MatterWaveLabState; count: RunCount; playing: boolean }) {
  const t = useTranslations("play.matter-wave-lab");
  const locale = useLocale();
  const nf = useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const beam = beamReadings(state.particle, state.drive);
  const { target, which, metal, distance } = state;
  const setup = slitSetup(state);
  const { lambda, a, d, L } = setup;
  const screen = useMemo(
    () => screenModel(state),
    // Only what moves the pattern.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.particle, target, state.drive, state.a, state.d, distance, metal, which],
  );
  const estimate = useMemo(
    () => (target === "two" ? contrastEstimator({ lambda, a, d, L }, screen.half) : null),
    [target, lambda, a, d, L, screen.half],
  );
  const measured = estimate && count.hits >= CONTRAST_MIN_HITS ? estimate(count.meanCos, count.hits) : null;
  const visibility = visibilityFor(which);
  const first = screen.rings[0];

  const pattern: ReadoutItem[] =
    target === "two"
      ? [
          { label: t("read.fringe"), value: lengthText(matterFringeSpacing(setup)) },
          // The fringes' own contrast, at the middle of the screen.
          { label: t("read.contrast"), value: contrast(1 + visibility, 1 - visibility).toFixed(2) },
          {
            label: t("read.measured"),
            value: measured ? `${measured.value.toFixed(2)} ± ${measured.error.toFixed(2)}` : t("read.tooFew"),
          },
          { label: t("read.guess"), value: `${Math.round(pathGuess(which) * 100)} %` },
        ]
      : target === "one"
        ? [{ label: t("read.darkBand"), value: lengthText(darkBand(setup)) }]
        : first
          ? [
              { label: t("read.ring", { hkl: first.label }), value: lengthText(first.radius) },
              { label: t("read.planes", { hkl: first.label }), value: lengthText(first.spacing) },
            ]
          : [];

  const full = count.hits >= HITS_MAX;
  const status = full ? "full" : playing ? "running" : "paused";
  return (
    <PanelSection title={t("readings")}>
      <div
        className={styles.status}
        style={{ "--dot": playing && !full ? "var(--color-cyan)" : "var(--color-fg-3)" } as CSSProperties}
      >
        <span className={styles.statusDot} aria-hidden="true" />
        <span aria-live="polite">{t(`status.${status}`)}</span>
      </div>
      <PanelReadout
        items={[
          { label: "λ = h/p", value: formatSi(beam.lambda, "m") },
          { label: t("read.hits"), value: nf.format(count.hits) },
          { label: t("read.momentum"), value: `${scientific(beam.momentum)} kg·m/s`, wide: true },
          {
            label: t("read.speed"),
            value:
              beam.beta > 0.001
                ? `${formatSi(beam.speed, "m/s")} · ${(beam.beta * 100).toFixed(beam.beta < 0.1 ? 1 : 0)} % c`
                : `${Math.round(beam.speed)} m/s`,
            wide: beam.beta > 0.001,
          },
          { label: t("read.energy"), value: formatSi(beam.kineticEv, "eV") },
          ...pattern,
          { label: t("read.gap"), value: lengthText(meanGap(beam.speed, state.rate)) },
        ]}
      />
      <p className={styles.caption}>{t("read.gapHint")}</p>
      {target === "two" ? <p className={styles.caption}>{t("read.contrastHint")}</p> : null}
    </PanelSection>
  );
}

/* -------------------------------------------------------------- geometry */

function Geometry({ state, onChange }: { state: MatterWaveLabState; onChange: Props["onChange"] }) {
  const t = useTranslations("play.matter-wave-lab");
  const ids = { a: useId(), d: useId(), distance: useId() };
  const { slits } = BENCHES[state.particle];
  const [near, far] = benchOf(state.particle, state.target).distance;
  const nm = (v: number) => formatSi(v * 1e-9, "m");
  const slider = (key: "a" | "d", min: number, max: number) => (
    <PanelGroup label={t(`controls.${key}`)} htmlFor={ids[key]} value={nm(state[key])}>
      <PanelSlider
        id={ids[key]}
        label={t(`controls.${key}Long`)}
        value={state[key]}
        min={min}
        max={max}
        scale="log"
        valueText={nm(state[key])}
        onChange={(v) => onChange({ [key]: Math.min(max, Math.max(min, roundSig(v))) })}
      />
    </PanelGroup>
  );
  return (
    <PanelSection title={t("geometryTitle")}>
      <div className={styles.sliders}>
        {state.target === "foil" ? null : slider("a", ...slits.a)}
        {state.target === "two" ? slider("d", Math.max(slits.d[0], MIN_SPACING_RATIO * state.a), slits.d[1]) : null}
        <PanelGroup label={t("controls.distance")} htmlFor={ids.distance} value={lengthText(state.distance)}>
          <PanelSlider
            id={ids.distance}
            label={t("controls.distanceLong")}
            value={state.distance}
            min={near}
            max={far}
            step={0.005}
            valueText={lengthText(state.distance)}
            onChange={(v) => onChange({ distance: roundSig(v, 4) })}
          />
        </PanelGroup>
      </div>
      <p className={styles.caption}>{t("geometryHint")}</p>
    </PanelSection>
  );
}

/* ----------------------------------------------------------------- ruler */

const DECADES = [
  { length: 1e-12, text: "1 pm" },
  { length: 1e-9, text: "1 nm" },
  { length: 1e-6, text: "1 µm" },
  { length: 1e-4, text: "0.1 mm" },
];

/** λ on a logarithmic ruler, across from the sizes of real things. */
function Ruler({ state }: { state: MatterWaveLabState }) {
  const t = useTranslations("play.matter-wave-lab");
  const { lambda } = beamReadings(state.particle, state.drive);
  const at = (length: number) => ({ "--at": rulerFraction(length) }) as CSSProperties;
  const opening = state.target === "foil" ? null : state.a * 1e-9;
  return (
    <PanelSection title={t("ruler.title")}>
      <PanelCard>
        <div className={styles.ruler} dir="ltr">
          <div className={styles.rulerBar} aria-hidden="true" />
          {DECADES.map(({ length, text }) => (
            <span key={text} className={styles.rulerScale} style={at(length)}>
              {text}
            </span>
          ))}
          {RULER_SIZES.map(({ id, length }) => (
            <span key={id} className={styles.rulerThing} style={at(length)}>
              <bdi>{t(`ruler.${id}`)}</bdi>
            </span>
          ))}
          {opening ? (
            <span className={styles.rulerOwn} style={at(opening)}>
              <bdi>{t("ruler.slit")}</bdi>
            </span>
          ) : null}
          <span className={styles.rulerOwn} data-wave="true" style={at(lambda)}>
            λ {formatSi(lambda, "m")}
          </span>
        </div>
      </PanelCard>
      <p className={styles.caption}>{t(state.target === "foil" ? "ruler.hintFoil" : "ruler.hint")}</p>
    </PanelSection>
  );
}
