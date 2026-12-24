"use client";

import { useSyncExternalStore, type CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Plus } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import {
  PanelCard,
  PanelGroup,
  PanelReadout,
  PanelSection,
  PanelSegmented,
  PanelSwitch,
  type ReadoutItem,
} from "@/components/playgrounds/_panel";
import { PlaygroundSide } from "@/components/playgrounds/_panel/playground-side";
import { LabClock } from "@/components/playgrounds/motion-lab/clock";
import { ELECTRON_VOLT } from "@/lib/physics/constants";
import { HeadingControl, LaunchControl, MainControl, PlaceControls, RemoveButton } from "./controls";
import type { RunPicture } from "./draw";
import { angleText, chargeText, distanceText, energyText, levelText, quantity, speedText } from "./format";
import {
  FAST,
  SCALE,
  carry,
  inducedCharge,
  newtonError,
  readProbe,
  readRing,
  runAt,
  type ParticleId,
  type ProbeReading,
  type Sources,
} from "./physics";
import { PRESET_IDS, activePreset, type PresetId } from "./presets";
import {
  CHARGES_MAX,
  LAYER_IDS,
  PARTICLES_AT,
  STEP_IDS,
  chargeIndex,
  type ElectricFieldLabState,
  type LayerId,
  type StepId,
  type Thing,
} from "./schema";
import styles from "./side-panel.module.css";

const TOPICS = {
  charges: [
    { key: "coulomb", href: "/electromagnetism/coulombs-law" },
    { key: "field", href: "/electromagnetism/the-electric-field" },
    { key: "gauss", href: "/electromagnetism/gauss-law" },
    { key: "potential", href: "/electromagnetism/electric-potential" },
    { key: "capacitance", href: "/electromagnetism/capacitance-and-field-energy" },
    { key: "conductors", href: "/electromagnetism/conductors-and-shielding" },
    { key: "images", href: "/electromagnetism/method-of-images" },
  ],
  path: [
    { key: "field", href: "/electromagnetism/the-electric-field" },
    { key: "potential", href: "/electromagnetism/electric-potential" },
    { key: "coulomb", href: "/electromagnetism/coulombs-law" },
  ],
} as const;

const LEGEND = {
  charges: [
    ["charges", "var(--color-red)"],
    ["lines", "var(--color-cyan)"],
    ["levels", "var(--color-amber)"],
    ["arrows", "var(--color-fg-1)"],
    ["map", "var(--color-blue)"],
    ["probes", "var(--color-magenta)"],
    ["loop", "var(--color-mint)"],
  ],
  path: [
    ["trail", "var(--color-fg-0)"],
    ["velocity", "var(--color-cyan)"],
    ["force", "var(--color-magenta)"],
    ["energy", "var(--color-mint)"],
  ],
} as const;

interface Props {
  state: ElectricFieldLabState;
  sources: Sources;
  run: RunPicture | null;
  clock: LabClock;
  things: readonly Thing[];
  thing: Thing | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChoose: (thing: Thing) => void;
  onPreset: (id: PresetId) => void;
  onLayer: (layer: LayerId, on: boolean) => void;
  onAdd: () => void;
  onRemove: () => void;
  onChange: (next: Partial<ElectricFieldLabState>) => void;
}

export function SidePanel(props: Props) {
  const { state, sources, run, clock, things, thing, open, onOpenChange, onChoose, onPreset, onLayer, onAdd, onRemove, onChange } = props;
  const t = useTranslations("play.electric-field-lab");
  const { mode } = state;
  const scale = SCALE[state.scale];
  const preset = activePreset(state);
  const index = chargeIndex(thing);
  const layers = LAYER_IDS.filter((id) => mode === "charges" || !["probes", "cut", "loop"].includes(id));

  return (
    <PlaygroundSide
      title={t("title")}
      sceneId="ElectricFieldLabPlayground"
      aiPromptKey="play.electric-field-lab.aiPrompt"
      open={open}
      onOpenChange={onOpenChange}
    >
      <PanelSection title={t(`intro.${mode}.title`)}>
        <p className="text-[0.8125rem] leading-relaxed text-[var(--color-fg-1)]">{t(`intro.${mode}.text`)}</p>
      </PanelSection>

      <PanelSection title={t("presetsTitle")}>
        <PanelSegmented<string>
          label={t("presetsTitle")}
          value={preset ?? ""}
          onChange={(id) => onPreset(id as PresetId)}
          columns={2}
          options={PRESET_IDS[mode].map((id) => ({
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

      {run ? (
        <>
          <RunReadings state={state} run={run} />
          <Now state={state} run={run} sources={sources} clock={clock} />
          <PanelSection title={t("particleTitle")}>
            <div className={styles.sliders}>
              <PanelSegmented<ParticleId>
                label={t("particleTitle")}
                value={state.particle}
                columns={2}
                options={PARTICLES_AT[state.scale].map((id) => ({ value: id, label: t(`particles.${id}`), meta: <span dir="ltr">{t(`particleMeta.${id}`)}</span> }))}
                onChange={(particle) => onChange({ particle })}
              />
              <LaunchControl state={state} onChange={onChange} />
              <HeadingControl state={state} onChange={onChange} />
            </div>
            <p className={styles.caption}>{t("particleHint")}</p>
          </PanelSection>
        </>
      ) : null}

      <PanelSection title={t("thingsTitle")}>
        {things.length > 0 ? (
          <PanelSegmented<string>
            label={t("thingsTitle")}
            value={thing ?? ""}
            columns={3}
            onChange={(id) => onChoose(id as Thing)}
            options={things.map((id) => {
              const i = chargeIndex(id);
              return i === null
                ? { value: id, label: t(`things.${id as "a" | "b" | "ring" | "start"}`) }
                : { value: id, label: <span dir="ltr">{chargeText(state.charges[i].q, scale)}</span>, meta: t("things.charge", { n: i + 1 }) };
            })}
          />
        ) : null}
        {thing ? (
          <div className={styles.sliders}>
            {/* The test charge has its slider beside the readings of the probes. */}
            {thing === "a" || thing === "b" ? null : <MainControl state={state} thing={thing} onChange={onChange} />}
            <PlaceControls state={state} thing={thing} onChange={onChange} />
          </div>
        ) : null}
        <div className={styles.row}>
          <Button variant="ghost" size="sm" onClick={onAdd} disabled={state.charges.length >= CHARGES_MAX}>
            <Plus size={14} aria-hidden="true" />
            {t("add")}
          </Button>
          <RemoveButton disabled={index === null} onRemove={onRemove} />
        </div>
        <p className={styles.caption}>{t(state.charges.length >= CHARGES_MAX ? "full" : `thingsHint.${state.scale}`)}</p>
      </PanelSection>

      {mode === "charges" && state.probes ? <Probes state={state} sources={sources} onChange={onChange} /> : null}
      {mode === "charges" && state.loop ? <Ring state={state} sources={sources} /> : null}

      <PanelSection title={t("viewTitle")}>
        <div className={styles.switches}>
          {layers.map((id) => (
            <PanelSwitch key={id} label={t(`layers.${id}`)} checked={state[id]} onChange={(on) => onLayer(id, on)} />
          ))}
          {state.scale === "bench" ? (
            <PanelSwitch label={t("controls.plane")} checked={state.plane} onChange={(plane) => onChange({ plane })} />
          ) : null}
        </div>
        {state.plane ? (
          <p className={styles.caption}>{t("planeCharge", { charge: quantity(inducedCharge(sources, scale), "C") })}</p>
        ) : null}
        {state.levels || state.map ? (
          <PanelGroup label={t("controls.step")}>
            <PanelSegmented<StepId>
              label={t("controls.step")}
              value={state.step}
              onChange={(step) => onChange({ step })}
              options={STEP_IDS.map((id) => ({ value: id, label: <span dir="ltr">{levelText(scale.steps[id]).slice(1)}</span> }))}
            />
          </PanelGroup>
        ) : null}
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
        <p className={styles.note}>{t("modelNote.cut")}</p>
        <p className={styles.note}>{t(`modelNote.${mode}`)}</p>
        <p className={styles.note}>{t(`modelNote.${mode}Method`)}</p>
      </PanelSection>
    </PlaygroundSide>
  );
}

/* -------------------------------------------------------------- readings */

/** Field, potential and force at both probes, the voltage between them and the work to go from one to the other. */
function Probes({ state, sources, onChange }: Pick<Props, "state" | "sources" | "onChange">) {
  const t = useTranslations("play.electric-field-lab");
  const scale = SCALE[state.scale];
  const a = readProbe(sources, scale, state.a, state.test);
  const b = readProbe(sources, scale, state.b, state.test);
  const items = (r: ProbeReading): ReadoutItem[] => [
    { label: t("read.field"), value: quantity(r.E, "V/m") },
    { label: t("read.direction"), value: r.angle === null ? "—" : angleText(r.angle) },
    { label: t("read.potential"), value: quantity(r.V, "V") },
    { label: t("read.force"), value: r.F === 0 ? "0 N" : `${quantity(r.F, "N")} · ${angleText(r.forceAngle ?? 0)}` },
  ];
  const both = a && b ? carry(a, b, scale, state.test) : null;
  const work = (joules: number) => (state.scale === "bench" ? quantity(joules, "J") : quantity(joules / ELECTRON_VOLT, "eV"));
  return (
    <PanelSection title={t("probesTitle")}>
      {[a, b].map((reading, i) => (
        <div key={i} className={i === 0 ? undefined : "mt-3"}>
          <p className={styles.status}>{t(i === 0 ? "things.a" : "things.b")}</p>
          {reading ? <PanelReadout items={items(reading)} /> : <p className={styles.caption}>{t("read.onCharge")}</p>}
        </div>
      ))}
      <div className="mt-3">
        <PanelReadout
          items={[
            { label: t("read.voltage"), value: both ? quantity(both.voltage, "V") : "—" },
            { label: t("read.work"), value: both ? work(both.work) : "—" },
          ]}
        />
      </div>
      <div className={styles.sliders}>
        <MainControl state={state} thing="a" onChange={onChange} />
      </div>
      <p className={styles.caption}>{t("read.workHint")}</p>
    </PanelSection>
  );
}

/** The Gaussian sphere: what is inside, the flux, and the field on the circle. */
function Ring({ state, sources }: { state: ElectricFieldLabState; sources: Sources }) {
  const t = useTranslations("play.electric-field-lab");
  const scale = SCALE[state.scale];
  const r = readRing(sources, scale, state.ring);
  return (
    <PanelSection title={t("ringTitle")}>
      <PanelReadout
        items={[
          { label: t("read.inside"), value: quantity(r.inside, "C") },
          { label: t("read.flux"), value: quantity(r.flux, "V·m") },
          {
            label: t("read.onRing"),
            value: r.range ? `${quantity(r.range[0], "V/m")} … ${quantity(r.range[1], "V/m")}` : "—",
            wide: true,
          },
        ]}
      />
      <p className={styles.caption}>{t("read.ringHint")}</p>
    </PanelSection>
  );
}

/** Results of the whole run. */
function RunReadings({ state, run }: { state: ElectricFieldLabState; run: RunPicture }) {
  const t = useTranslations("play.electric-field-lab");
  const scale = SCALE[state.scale];
  const { end, duration, topShare, closest } = run.run;
  const percent = (share: number) => {
    const p = share * 100;
    return `${p >= 10 ? Math.round(p) : p.toPrecision(2)} %`;
  };
  return (
    <PanelSection title={t("runTitle")}>
      <p className={styles.status}>
        <span className={styles.statusDot} aria-hidden="true" />
        <span aria-live="polite">{t(`status.${end}`)}</span>
      </p>
      <PanelReadout
        items={[
          { label: t("read.duration"), value: quantity(duration, "s") },
          { label: t("read.topSpeed"), value: speedText(run.topSpeed) },
          { label: t("read.closest"), value: closest ? distanceText(closest.distance, scale) : "—" },
          { label: t("read.startEnergy"), value: energyText(run.trace[0].moment.kinetic, state.particle) },
        ]}
      />
      {topShare > FAST ? (
        <p className={styles.warning} role="status">
          {topShare >= 1 ? t("fast.beyond") : t("fast.near", { share: percent(topShare), error: percent(newtonError(topShare)) })}
        </p>
      ) : null}
    </PanelSection>
  );
}

/** The state under the time cursor. It follows the clock by itself. */
function Now({ state, run, sources, clock }: { state: ElectricFieldLabState; run: RunPicture; sources: Sources; clock: LabClock }) {
  const t = useTranslations("play.electric-field-lab");
  const share = useSyncExternalStore(clock.subscribe, () => Math.round(clock.share * LabClock.STEPS)) / LabClock.STEPS;
  const time = share * run.run.duration;
  const m = runAt(run.run, sources, SCALE[state.scale], time);
  // Rounding leaves a trace of energy where the sum is exactly zero.
  const total = Math.abs(m.total) < 1e-6 * m.kinetic ? 0 : m.total;
  return (
    <PanelSection title={t("nowTitle")}>
      <PanelReadout
        items={[
          { label: t("read.time"), value: quantity(time, "s") },
          { label: t("read.speed"), value: speedText(m.speed) },
          { label: t("read.kinetic"), value: energyText(m.kinetic, state.particle) },
          { label: t("read.potentialEnergy"), value: energyText(m.potential, state.particle) },
          { label: t("read.total"), value: energyText(total, state.particle) },
          { label: t("read.force"), value: quantity(Math.hypot(m.Fx, m.Fy), "N") },
        ]}
      />
      <p className={styles.caption}>{t("read.energyHint")}</p>
    </PanelSection>
  );
}
