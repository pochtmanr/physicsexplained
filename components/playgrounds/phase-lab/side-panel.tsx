"use client";

import { useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import {
  PanelCard,
  PanelGroup,
  PanelReadout,
  PanelSection,
  PanelSegmented,
  type ReadoutItem,
} from "@/components/playgrounds/_panel";
import { PlaygroundSide } from "@/components/playgrounds/_panel/playground-side";
import type { LabClock } from "../motion-lab/clock";
import { NumberControl } from "./controls";
import { celsiusText, fixed, heatText, kelvinText, pressureText, shareText } from "./format";
import { HEATS, PRESSURE_BY_IDS, SUBSTANCE_IDS, boilingHeat, heatKnown, momentAt, sublimationHeat, type Heating, type PressureById, type Substance } from "./heating";
import type { Bench } from "./lab-canvas";
import { CRITICAL, SIZE_IDS, START_IDS, exactEnergy, exactMagnetisation, type SizeId, type StartId } from "./physics";
import { PRESET_IDS, activePreset, type PresetId } from "./presets";
import type { MagnetRun } from "./run";
import { PACE_IDS, type PaceId, type PhaseLabState } from "./schema";
import styles from "./side-panel.module.css";

const TOPICS = {
  water: [
    { key: "phaseChanges", href: "/thermodynamics/phase-changes-and-latent-heat" },
    { key: "clapeyron", href: "/thermodynamics/the-clausius-clapeyron-relation" },
    { key: "heatCapacity", href: "/thermodynamics/heat-capacity-and-calorimetry" },
    { key: "critical", href: "/thermodynamics/critical-phenomena-and-universality" },
  ],
  magnet: [
    { key: "ising", href: "/thermodynamics/the-ising-model" },
    { key: "critical", href: "/thermodynamics/critical-phenomena-and-universality" },
    { key: "partition", href: "/thermodynamics/the-partition-function" },
  ],
} as const;

const LEGEND = {
  water: [
    ["lines", "var(--color-fg-0)"],
    ["isobar", "var(--color-amber)"],
    ["triple", "var(--color-magenta)"],
    ["critical", "var(--color-magenta)"],
    ["sample", "var(--color-cyan)"],
    ["curve", "var(--color-fg-0)"],
  ],
  magnet: [
    ["cells", "var(--color-cyan)"],
    ["exact", "var(--color-fg-0)"],
    ["now", "var(--color-amber)"],
    ["mean", "var(--color-magenta)"],
    ["record", "var(--color-cyan)"],
  ],
} as const;

interface Props {
  state: PhaseLabState;
  bench: Bench;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPreset: (id: PresetId) => void;
  onChange: (next: Partial<PhaseLabState>) => void;
  onStartAgain: () => void;
}

export function SidePanel({ state, bench, open, onOpenChange, onPreset, onChange, onStartAgain }: Props) {
  const t = useTranslations("play.phase-lab");
  const { mode } = state;
  const preset = activePreset(state);

  return (
    <PlaygroundSide title={t("title")} sceneId="PhaseLabPlayground" aiPromptKey="play.phase-lab.aiPrompt" open={open} onOpenChange={onOpenChange}>
      <PanelSection title={t(`intro.${mode}.title`)}>
        <p className="text-[0.8125rem] leading-relaxed text-[var(--color-fg-1)]">{t(`intro.${mode}.text`)}</p>
      </PanelSection>

      <PanelSection title={t("presetsTitle")}>
        <PanelSegmented<string>
          label={t("presetsTitle")}
          value={preset ?? ""}
          onChange={(id) => onPreset(id as PresetId)}
          columns={2}
          options={PRESET_IDS[mode].map((id) => ({ value: id, label: t(`presets.${id}.name`), meta: t(`presets.${id}.meta`) }))}
        />
        {preset ? (
          <>
            <p className={styles.caption}>{t(`presets.${preset}.story`)}</p>
            <p className={styles.caption}>{t(`presets.${preset}.source`)}</p>
          </>
        ) : null}
      </PanelSection>

      {bench.mode === "water" ? (
        <>
          <PanelSection title={t("sampleTitle")}>
            <SampleReadings heating={bench.heating} clock={bench.clock} />
            <div className={styles.actions}>
              <Button variant="secondary" size="sm" onClick={onStartAgain}>
                {t("startAgain")}
              </Button>
            </div>
          </PanelSection>
          <PanelSection title={t("changesTitle")}>
            <Changes heating={bench.heating} />
          </PanelSection>
          <PanelSection title={t("setupTitle")}>
            <div className={styles.sliders}>
              <Choice<Substance>
                label={t("controls.substance")}
                value={state.substance}
                ids={SUBSTANCE_IDS}
                name={(id) => t(`substances.${id}`)}
                onChange={(substance) => onChange({ substance })}
              />
              <Choice<PressureById>
                label={t("controls.by")}
                value={state.by}
                ids={PRESSURE_BY_IDS}
                name={(id) => t(`by.${id}`)}
                onChange={(by) => onChange({ by })}
              />
              <NumberControl name={state.by} state={state} onChange={onChange} />
            </div>
            <p className={styles.caption}>{t(`setupHint.${state.by}`)}</p>
          </PanelSection>
        </>
      ) : (
        <>
          <MagnetReadings run={bench.run} state={state} onStartAgain={onStartAgain} />
          <PanelSection title={t("latticeTitle")}>
            <div className={styles.sliders}>
              <NumberControl name="temperature" state={state} onChange={onChange} />
              <NumberControl name="field" state={state} onChange={onChange} />
              <Choice<SizeId> label={t("controls.size")} value={state.size} ids={SIZE_IDS} columns={4} name={(id) => id} onChange={(size) => onChange({ size })} />
              <Choice<StartId> label={t("controls.start")} value={state.start} ids={START_IDS} name={(id) => t(`starts.${id}`)} onChange={(start) => onChange({ start })} />
            </div>
            <p className={styles.caption}>{t("latticeHint")}</p>
          </PanelSection>
        </>
      )}

      <PanelSection title={t("viewTitle")}>
        <div className={styles.sliders}>
          <Choice<PaceId> label={t("controls.pace")} value={state.pace} ids={PACE_IDS} name={(id) => t(`pace.${id}`)} onChange={(pace) => onChange({ pace })} />
        </div>
      </PanelSection>

      <PanelSection title={t("seeTitle")}>
        <PanelCard>
          <ul className={styles.legend}>
            {LEGEND[mode].map(([key, color]) => (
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
          {TOPICS[mode].map(({ key, href }) => (
            <Link key={key} href={href} className={styles.link}>
              <span>{t(`topics.${key}`)}</span>
              <ArrowUpRight size={13} aria-hidden="true" className="rtl:-scale-x-100" />
            </Link>
          ))}
        </div>
      </PanelSection>

      <PanelSection title={t("modelTitle")}>
        <p className={styles.note}>{t(`modelNote.${mode}`)}</p>
        <p className={styles.note}>{t(`modelNote.${mode}Method`)}</p>
      </PanelSection>
    </PlaygroundSide>
  );
}

function Choice<T extends string>({
  label,
  value,
  ids,
  columns,
  name,
  onChange,
}: {
  label: string;
  value: T;
  ids: readonly T[];
  columns?: number;
  name: (id: T) => ReactNode;
  onChange: (id: T) => void;
}) {
  return (
    <PanelGroup label={label}>
      <PanelSegmented<T> label={label} value={value} onChange={onChange} columns={columns} options={ids.map((id) => ({ value: id, label: name(id) }))} />
    </PanelGroup>
  );
}

/* ----------------------------------------------------------------- water */

/** The sample under the time cursor. It follows the clock by itself. */
function SampleReadings({ heating, clock }: { heating: Heating; clock: LabClock }) {
  const t = useTranslations("play.phase-lab");
  const share = useSyncExternalStore(clock.subscribe, () => Math.round(clock.share * 200), () => 0) / 200;
  const { kind, T, q, shares } = momentAt(heating, share);
  const items: ReadoutItem[] = [
    { label: t("read.temperature"), value: celsiusText(T) },
    { label: t("read.kelvin"), value: kelvinText(T) },
    { label: t("read.pressure"), value: pressureText(heating.pressure) },
    { label: t("read.heat"), value: heatKnown(heating) ? heatText(q) : "—" },
  ];
  for (const phase of ["solid", "liquid", "gas", "fluid"] as const)
    if (shares[phase] > 0) items.push({ label: t(`canvas.${phase}`), value: shareText(shares[phase]) });
  return (
    <>
      <p className={styles.status}>
        <span className={styles.statusDot} aria-hidden="true" />
        <span aria-live="polite">{t(`status.${kind}`)}</span>
      </p>
      <PanelReadout items={items} />
      {heatKnown(heating) ? null : <p className={styles.caption}>{t("read.noHeat")}</p>}
    </>
  );
}

/** Where the substance changes at this pressure, and what each change takes. */
function Changes({ heating: { substance, melts, boils, sublimates } }: { heating: Heating }) {
  const t = useTranslations("play.phase-lab");
  const items: ReadoutItem[] =
    sublimates !== null
      ? [
          { label: t("read.sublimates"), value: celsiusText(sublimates) },
          { label: t("read.latentSublimation"), value: heatText(sublimationHeat(substance, sublimates), "J/kg") },
        ]
      : [
          { label: t("read.melts"), value: melts === null ? "—" : celsiusText(melts) },
          { label: t("read.boils"), value: boils === null ? t("read.never") : celsiusText(boils) },
          { label: t("read.latentMelting"), value: heatText(HEATS[substance].fusion, "J/kg") },
          { label: t("read.latentBoiling"), value: boils === null ? "—" : heatText(boilingHeat(substance, boils), "J/kg") },
        ];
  return (
    <>
      <PanelReadout items={items} />
      <p className={styles.caption}>{t(sublimates !== null ? "changesHint.sublimates" : boils !== null ? "changesHint.boils" : "changesHint.fluid")}</p>
    </>
  );
}

/* ---------------------------------------------------------------- magnet */

function MagnetReadings({ run, state, onStartAgain }: { run: MagnetRun; state: PhaseLabState; onStartAgain: () => void }) {
  const t = useTranslations("play.phase-lab");
  useSyncExternalStore(run.subscribe, () => run.version, () => 0);
  const { magnet } = run;
  const means = magnet.means();
  const { temperature, field } = state;
  const away = temperature / CRITICAL - 1;
  const items: ReadoutItem[] = [
    { label: t("read.m"), value: fixed(magnet.m(), 3) },
    { label: t("read.e"), value: `${fixed(magnet.e(), 3)} J` },
    { label: t("read.meanM"), value: means ? fixed(means.absM, 3) : "…" },
    { label: t("read.meanE"), value: means ? `${fixed(means.e, 3)} J` : "…" },
  ];
  if (field === 0)
    items.push(
      { label: t("read.exactM"), value: fixed(exactMagnetisation(temperature), 3) },
      { label: t("read.exactE"), value: `${fixed(exactEnergy(temperature), 3)} J` },
    );
  items.push({ label: t("read.ratio"), value: (temperature / CRITICAL).toFixed(3) }, { label: t("read.sweeps"), value: magnet.sweeps.toLocaleString("en-US") });
  const status = field !== 0 ? (magnet.m() * field < 0 ? "against" : "along") : Math.abs(away) < 0.01 ? "critical" : away < 0 ? "below" : "above";
  return (
    <PanelSection title={t("magnetTitle")}>
      <p className={styles.status}>
        <span className={styles.statusDot} aria-hidden="true" />
        <span aria-live="polite">{t(`status.${status}`)}</span>
      </p>
      <PanelReadout items={items} />
      <p className={styles.caption}>{t(field === 0 ? "read.magnetHint" : "read.fieldHint")}</p>
      <div className={styles.actions}>
        <Button variant="secondary" size="sm" onClick={onStartAgain}>
          {t("startAgain")}
        </Button>
      </div>
    </PanelSection>
  );
}
