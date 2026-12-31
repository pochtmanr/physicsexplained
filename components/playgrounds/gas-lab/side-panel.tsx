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
import { LabClock } from "../motion-lab/clock";
import { NumberControl } from "./controls";
import { amountText, axisUnits, flatPressureText, inUnit, percentText, temperatureText } from "./format";
import {
  ENERGY_ZJ,
  GAS_IDS,
  LEAD,
  PARTITION_IDS,
  PRESSURE_MN,
  REVERSAL_IDS,
  SPREAD,
  START_IDS,
  WALL_IDS,
  type GasId,
  type PartitionId,
  type ReversalId,
  type StartId,
  type WallId,
} from "./gas-box";
import type { Bench } from "./lab-canvas";
import {
  CYCLE_IDS,
  DIRECTION_IDS,
  WORKING_IDS,
  cycleAt,
  cycleReadings,
  type Cycle,
  type CycleId,
  type DirectionId,
  type Exchange,
  type WorkingId,
} from "./physics";
import { PRESET_IDS, activePreset, type PresetId } from "./presets";
import type { GasRun } from "./run";
import { GRAPH_IDS, PACE_IDS, type GasLabState, type GraphId, type PaceId } from "./schema";
import styles from "./side-panel.module.css";

const TOPICS = {
  molecules: [
    { key: "temperature", href: "/thermodynamics/what-is-temperature" },
    { key: "processes", href: "/thermodynamics/isothermal-and-adiabatic-processes" },
    { key: "pressure", href: "/thermodynamics/pressure-from-molecular-collisions" },
    { key: "speeds", href: "/thermodynamics/the-maxwell-boltzmann-distribution" },
    { key: "arrow", href: "/thermodynamics/the-arrow-of-time" },
    { key: "demon", href: "/thermodynamics/free-energies-and-maxwells-demon" },
  ],
  cycle: [
    { key: "firstLaw", href: "/thermodynamics/internal-energy-and-the-first-law" },
    { key: "work", href: "/thermodynamics/work-and-pv-diagrams" },
    { key: "processes", href: "/thermodynamics/isothermal-and-adiabatic-processes" },
    { key: "engines", href: "/thermodynamics/heat-engines-and-carnot" },
    { key: "refrigerators", href: "/thermodynamics/refrigerators-and-heat-pumps" },
    { key: "entropy", href: "/thermodynamics/entropy-and-the-clausius-inequality" },
  ],
} as const;

const LEGEND = {
  molecules: [
    ["argon", "var(--color-cyan)"],
    ["helium", "var(--color-amber)"],
    ["walls", "var(--color-fg-1)"],
    ["bars", "var(--color-fg-0)"],
    ["record", "var(--color-cyan)"],
  ],
  cycle: [
    ["loop", "var(--color-fg-0)"],
    ["now", "var(--color-amber)"],
    ["carnotBox", "var(--color-fg-2)"],
    ["heatArrow", "var(--color-amber)"],
    ["workArrow", "var(--color-cyan)"],
  ],
} as const;

interface Props {
  state: GasLabState;
  bench: Bench;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPreset: (id: PresetId) => void;
  onChange: (next: Partial<GasLabState>) => void;
  onStartAgain: () => void;
  onTurnRound: () => void;
}

export function SidePanel({ state, bench, open, onOpenChange, onPreset, onChange, onStartAgain, onTurnRound }: Props) {
  const t = useTranslations("play.gas-lab");
  const { mode } = state;
  const preset = activePreset(state);

  return (
    <PlaygroundSide title={t("title")} sceneId="GasLabPlayground" aiPromptKey="play.gas-lab.aiPrompt" open={open} onOpenChange={onOpenChange}>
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

      {bench.mode === "molecules" ? (
        <>
          <GasReadings run={bench.run} state={state} onStartAgain={onStartAgain} onTurnRound={onTurnRound} />
          <PanelSection title={t("fillTitle")}>
            <div className={styles.sliders}>
              <Choice<GasId> label={t("controls.gas")} value={state.gas} ids={GAS_IDS} name={(id) => t(`gases.${id}`)} onChange={(gas) => onChange({ gas })} />
              <Choice<StartId>
                label={t("controls.start")}
                value={state.start}
                ids={START_IDS}
                name={(id) => t(`starts.${id}`)}
                // Two gases in two parts: the second gas comes with it.
                onChange={(start) => onChange(start === "apart" ? { start, gas: "mixed" } : { start })}
              />
              <NumberControl name="count" state={state} onChange={onChange} />
              <NumberControl name="temperature" state={state} onChange={onChange} />
            </div>
            <p className={styles.caption}>{t("fillHint")}</p>
          </PanelSection>
          <PanelSection title={t("boxTitle")}>
            <div className={styles.sliders}>
              <Choice<WallId> label={t("controls.walls")} value={state.walls} ids={WALL_IDS} name={(id) => t(`walls.${id}`)} onChange={(walls) => onChange({ walls })} />
              <Choice<PartitionId>
                label={t("controls.partition")}
                value={state.partition}
                ids={PARTITION_IDS}
                columns={2}
                name={(id) => t(`partitions.${id}`)}
                onChange={(partition) => onChange({ partition })}
              />
              {state.partition === "out" ? (
                <>
                  <NumberControl name="volume" state={state} onChange={onChange} />
                  <NumberControl name="pistonSpeed" state={state} onChange={onChange} />
                </>
              ) : null}
            </div>
            <p className={styles.caption}>{t("boxHint")}</p>
            <div className={styles.sliders}>
              <Choice<ReversalId>
                label={t("controls.reversal")}
                value={state.reversal}
                ids={REVERSAL_IDS}
                name={(id) => t(`reversals.${id}`)}
                onChange={(reversal) => onChange({ reversal })}
              />
            </div>
            <p className={styles.caption}>{t("echoHint")}</p>
          </PanelSection>
        </>
      ) : (
        <>
          <CycleReadingsCard state={state} cycle={bench.picture.cycle} clock={bench.clock} />
          <PanelSection title={t("loopTitle")}>
            <div className={styles.sliders}>
              <Choice<CycleId> label={t("controls.cycle")} value={state.cycle} ids={CYCLE_IDS} columns={3} name={(id) => t(`cycles.${id}`)} onChange={(cycle) => onChange({ cycle })} />
              <Choice<DirectionId>
                label={t("controls.direction")}
                value={state.direction}
                ids={DIRECTION_IDS}
                name={(id) => t(`directions.${id}`)}
                onChange={(direction) => onChange({ direction })}
              />
              <Choice<WorkingId>
                label={t("controls.working")}
                value={state.working}
                ids={WORKING_IDS}
                name={(id) => t(`workings.${id}`)}
                onChange={(working) => onChange({ working })}
              />
              <NumberControl name="amount" state={state} onChange={onChange} />
            </div>
            <p className={styles.caption}>{t("loopHint")}</p>
          </PanelSection>
        </>
      )}

      <PanelSection title={t("viewTitle")}>
        <div className={styles.sliders}>
          {mode === "molecules" ? (
            <Choice<GraphId> label={t("controls.graph")} value={state.graph} ids={GRAPH_IDS} name={(id) => t(`graphs.${id}`)} onChange={(graph) => onChange({ graph })} />
          ) : null}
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

/* ------------------------------------------------------------- molecules */

type Phase = "waiting" | "running" | "piston" | "forward" | "back" | "after";

/** What the box is doing, in one word. */
function phaseOf({ box }: GasRun, state: GasLabState): Phase {
  const begins = state.start !== "all" || state.volume < 1 || state.reversal !== "never";
  if (box.now < LEAD && begins) return "waiting";
  if (state.reversal !== "never" && state.start !== "all" && state.partition === "out") {
    if (!box.reversed) return "forward";
    return box.now <= LEAD + 2 * SPREAD ? "back" : "after";
  }
  return box.pistonSpeed !== 0 ? "piston" : "running";
}

function GasReadings({ run, state, onStartAgain, onTurnRound }: { run: GasRun; state: GasLabState; onStartAgain: () => void; onTurnRound: () => void }) {
  const t = useTranslations("play.gas-lab");
  useSyncExternalStore(run.subscribe, () => run.version, () => 0);
  const { box } = run;
  const expected = box.expectedPressure();
  const zj = (energy: number) => `${Math.abs(energy * ENERGY_ZJ) < 0.05 ? "0.0" : (energy * ENERGY_ZJ).toFixed(1).replace("-", "−")} zJ`;
  const items: ReadoutItem[] = [
    { label: t("read.temperature"), value: temperatureText(box.temperature()) },
    { label: t("read.collisions"), value: String(box.collisions) },
    { label: t("read.energy"), value: zj(box.energy()) },
    { label: t("read.heat"), value: zj(box.heat) },
    { label: t("read.work"), value: zj(box.work) },
  ];
  const split = state.partition !== "out" || box.partition !== "out";
  if (!split) {
    items.push(
      { label: t("read.pressure"), value: flatPressureText(box.wallPressure() * PRESSURE_MN) },
      { label: t("read.ideal"), value: flatPressureText(expected.ideal * PRESSURE_MN) },
      { label: t("read.discs"), value: flatPressureText(expected.discs * PRESSURE_MN) },
    );
  }
  if (box.counts[0] > 0 && box.counts[1] > 0) {
    items.push(
      { label: t("read.argonEnergy"), value: `${(box.meanEnergy(0) * ENERGY_ZJ).toFixed(2)} zJ` },
      { label: t("read.heliumEnergy"), value: `${(box.meanEnergy(1) * ENERGY_ZJ).toFixed(2)} zJ` },
    );
  }
  const inA = box.inA()[0] + box.inA()[1];
  const parts: ReadoutItem[] = [
    { label: t("read.inPart", { part: "A" }), value: String(inA) },
    { label: t("read.inPart", { part: "B" }), value: String(box.n - inA) },
    { label: t("read.partTemperature", { part: "A" }), value: temperatureText(box.temperature("a")) },
    { label: t("read.partTemperature", { part: "B" }), value: temperatureText(box.temperature("b")) },
    { label: t("read.partPressure", { part: "A" }), value: flatPressureText(box.wallPressure(0) * PRESSURE_MN) },
    { label: t("read.partPressure", { part: "B" }), value: flatPressureText(box.wallPressure(1) * PRESSURE_MN) },
  ];
  if (state.partition === "sort" || state.partition === "oneway") parts.push({ label: t("read.passed"), value: String(box.passed), wide: true });
  return (
    <>
      <PanelSection title={t("gasTitle")}>
        <p className={styles.status}>
          <span className={styles.statusDot} aria-hidden="true" />
          <span aria-live="polite">{t(`status.${phaseOf(run, state)}`)}</span>
        </p>
        <PanelReadout items={items} />
        <p className={styles.caption}>{t("read.gasHint")}</p>
        <div className={styles.actions}>
          <Button variant="secondary" size="sm" onClick={onStartAgain}>
            {t("startAgain")}
          </Button>
          <Button variant="secondary" size="sm" onClick={onTurnRound} disabled={box.pistonSpeed !== 0}>
            {t("turnRound")}
          </Button>
        </div>
      </PanelSection>
      {split || state.start !== "all" ? (
        <PanelSection title={t("partsTitle")}>
          <PanelReadout items={parts} />
        </PanelSection>
      ) : null}
    </>
  );
}

/* ----------------------------------------------------------------- cycle */

function CycleReadingsCard({ state, cycle, clock }: { state: GasLabState; cycle: Cycle; clock: LabClock }) {
  const t = useTranslations("play.gas-lab");
  const r = cycleReadings(state, cycle);
  const engine = state.direction === "engine";
  const dust = Math.max(1, r.heatIn);
  const items: ReadoutItem[] = [
    { label: t("read.work_cycle"), value: amountText(r.work, "J", dust) },
    { label: t("read.heatIn"), value: amountText(r.heatIn, "J", dust) },
    { label: t("read.heatOut"), value: amountText(r.heatOut, "J", dust) },
  ];
  if (engine) {
    items.push(
      { label: t("read.efficiency"), value: percentText(r.efficiency ?? NaN) },
      { label: t("read.limit"), value: percentText(r.limit) },
      { label: t("read.made"), value: amountText(r.made, "J/K") },
    );
  } else if (r.cop !== null) {
    items.push({ label: t("read.cop"), value: `${r.cop.toFixed(2)} J` }, { label: t("read.copLimit"), value: `${r.copLimit.toFixed(2)} J` });
  }
  return (
    <>
      <PanelSection title={t("controls.round")}>
        <Moment cycle={cycle} clock={clock} />
      </PanelSection>
      <PanelSection title={t("ledger.round")}>
        <PanelReadout items={items} />
        <p className={styles.caption}>{t(engine ? "read.madeHint" : r.cop === null ? "read.reversedHint" : "read.carnotFridgeHint")}</p>
      </PanelSection>
      <PanelSection title={t("ledgerTitle")}>
        <Ledger cycle={cycle} clock={clock} />
        <p className={styles.caption}>{t("ledgerHint")}</p>
      </PanelSection>
    </>
  );
}

/** The state under the time cursor. It follows the clock by itself. */
function Moment({ cycle, clock }: { cycle: Cycle; clock: LabClock }) {
  const t = useTranslations("play.gas-lab");
  const share = useSyncExternalStore(clock.subscribe, () => Math.round(clock.share * 200), () => 0) / 200;
  const { state, soFar } = cycleAt(cycle, share);
  const units = axisUnits(cycle.legs.map((leg) => leg.from));
  const dust = Math.max(1, cycle.heatIn);
  return (
    <PanelReadout
      items={[
        { label: t("read.temperature"), value: temperatureText(state.T) },
        { label: t("canvas.gasPressure"), value: inUnit(state.P, units.P) },
        { label: t("read.volume"), value: inUnit(state.V, units.V) },
        { label: t("read.entropy"), value: inUnit(state.S, units.S) },
        { label: t("read.heat"), value: amountText(soFar.Q, "J", dust) },
        { label: t("read.work"), value: amountText(soFar.W, "J", dust) },
      ]}
    />
  );
}

/** What each leg exchanges, and the round; the leg under way is marked. */
function Ledger({ cycle, clock }: { cycle: Cycle; clock: LabClock }) {
  const t = useTranslations("play.gas-lab");
  const current = useSyncExternalStore(clock.subscribe, () => Math.min(3, Math.floor(clock.share * 4)), () => 0);
  const dust = Math.max(1, cycle.heatIn);
  const cells = ({ Q, W, dU, dS }: Exchange) => (
    <>
      <td>{amountText(Q, "J", dust)}</td>
      <td>{amountText(W, "J", dust)}</td>
      <td>{amountText(dU, "J", dust)}</td>
      <td>{amountText(dS, "J/K")}</td>
    </>
  );
  return (
    <PanelCard>
      <div style={{ overflowX: "auto" }}>
        <table className={styles.ledger}>
          <thead>
            <tr>
              <th scope="col">{t("ledger.leg")}</th>
              {["Q", "W", "ΔU", "ΔS"].map((name) => (
                <th key={name} scope="col" dir="ltr">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody dir="ltr">
            {cycle.legs.map((leg, i) => (
              <tr key={i} data-current={i === current}>
                <th scope="row">
                  {i + 1}. {t(`legs.${leg.kind}`)}
                </th>
                {cells(leg)}
              </tr>
            ))}
            <tr>
              <th scope="row">{t("ledger.round")}</th>
              {cells(cycle.sum)}
            </tr>
          </tbody>
        </table>
      </div>
    </PanelCard>
  );
}
