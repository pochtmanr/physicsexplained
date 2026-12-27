"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { usePlaygroundState } from "@/app/[locale]/play/_components/use-playground-state";
import { PanelHint, usePanelOpen } from "@/components/playgrounds/_panel";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { LabClock } from "../motion-lab/clock";
import { Controls } from "./controls";
import { cyclePicture, type CanvasLabels } from "./draw";
import { amountText, temperatureText } from "./format";
import { LabCanvas, type Bench } from "./lab-canvas";
import { buildCycle } from "./physics";
import { PRESETS, type PresetId } from "./presets";
import { GasRun } from "./run";
import { GAS_PACE, SETUP_KEYS, gasLabSchema, goesOn, normaliseState, sameSetup, type GasLabState } from "./schema";
import { SidePanel } from "./side-panel";
import styles from "./lab.module.css";

const INFO_OPEN_KEY = "play.gas-lab.infoOpen";
/** A changed loop starts again after this pause, ms, so a dragged slider does not set it off. */
const SETTLE = 350;
/** Where a still page opens: the gas has begun to spread, the loop is on its first leg. */
const STILL = { ps: 35, share: 0.12 };

export function GasLabPlayground() {
  const [raw, setState] = usePlaygroundState(gasLabSchema, "blob");
  const t = useTranslations("play.gas-lab");
  const reduced = useReducedMotion();
  const [infoOpen, changeInfoOpen] = usePanelOpen(INFO_OPEN_KEY);
  const state = useMemo(() => normaliseState(raw), [raw]);
  const [clock] = useState(() => new LabClock());
  const [run] = useState(() => new GasRun(state));
  const [playing, setPlaying] = useState(true);

  // With reduced motion the lab opens still, a little way in; pressing play is an explicit choice.
  useEffect(() => {
    if (!reduced) return;
    setPlaying(false);
    clock.set(STILL.share);
    run.box.advance(STILL.ps);
    run.tell();
  }, [reduced, clock, run]);

  // The box follows the state, whoever changed it: a control, the address or the back button.
  const shown = useRef(state);
  useEffect(() => {
    const before = shown.current;
    shown.current = state;
    if (before === state || SETUP_KEYS.molecules.every((key) => before[key] === state[key])) return;
    if (goesOn(before, state)) run.box.configure(state);
    else run.restart(state);
    run.tell();
  }, [state, run]);

  function update(next: Partial<GasLabState>) {
    const after = normaliseState({ ...state, ...next });
    if (after.mode === "cycle" && !sameSetup(after, state) && playing) {
      clock.set(0);
      clock.holdUntil = performance.now() + SETTLE;
    }
    setState(after);
  }

  function preset(id: PresetId) {
    const after = normaliseState({ ...state, ...PRESETS[id] });
    // A preset is a run of its own, also when the box could have gone on.
    shown.current = after;
    if (after.mode === "molecules") run.restart(after);
    setState(after);
    clock.set(0);
  }

  /** Back to the defaults of the bench in front of you, from the start; the other keeps its settings. */
  function reset() {
    const fresh = gasLabSchema.parse({});
    const keys = state.mode === "molecules" ? [...SETUP_KEYS.molecules, "graph" as const] : SETUP_KEYS.cycle;
    const after = normaliseState({ ...state, ...Object.fromEntries(keys.map((key) => [key, fresh[key]])) });
    shown.current = after;
    if (after.mode === "molecules") run.restart(after);
    else clock.set(0);
    setState(after);
  }

  function scrub(share: number) {
    setPlaying(false);
    clock.rest(share);
  }

  const { mode } = state;
  const loopKey = SETUP_KEYS.cycle.map((key) => state[key]).join();
  const bench = useMemo<Bench>(
    () => (mode === "molecules" ? { mode, run } : { mode, clock, picture: cyclePicture(state, buildCycle(state)) }),
    // loopKey stands for every control that shapes the loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mode, loopKey, run, clock],
  );

  const labels = useMemo<CanvasLabels>(() => {
    const plain = ["speeds", "temperature", "pressure", "share", "argon", "helium", "all", "measured", "ideal", "gasPressure", "volume", "entropy", "heatIn", "heatOut", "noHeat", "workOut", "workIn", "noWork"] as const;
    const kinds = ["isothermal", "adiabatic", "isochoric", "isobaric"] as const;
    return {
      ...(Object.fromEntries(plain.map((key) => [key, t(`canvas.${key}`)])) as Record<(typeof plain)[number], string>),
      pace: t("canvas.pace", { ps: GAS_PACE[state.pace] }),
      legs: Object.fromEntries(kinds.map((kind) => [kind, t(`legs.${kind}`)])) as CanvasLabels["legs"],
    };
  }, [t, state.pace]);

  const ariaLabel =
    bench.mode === "molecules"
      ? t("canvasLabel.molecules", {
          count: state.count,
          temperature: temperatureText(state.temperature),
          gas: t(`gases.${state.gas}`),
          walls: t(`walls.${state.walls}`),
          partition: t(`partitions.${state.partition}`),
          volume: Math.round(state.volume * 100),
        })
      : t("canvasLabel.cycle", {
          cycle: t(`cycles.${state.cycle}`),
          direction: t(`directions.${state.direction}`),
          tCold: temperatureText(state.tCold),
          tHot: temperatureText(state.tHot),
          work: amountText(bench.picture.cycle.sum.W, "J"),
        });

  return (
    <div className="absolute inset-0">
      <div className="absolute inset-2 overflow-hidden rounded-[var(--radius-tray)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-bg-0)] md:inset-3">
        <div className={styles.stage} data-panel={infoOpen ? "open" : "closed"}>
          <LabCanvas
            bench={bench}
            state={state}
            playing={playing}
            labels={labels}
            ariaLabel={ariaLabel}
            onScrub={scrub}
            onVolume={(volume) => {
              if (volume !== state.volume) update({ volume });
            }}
          />
        </div>
      </div>

      <PanelHint items={[t(`hint.${mode}.a`), t(`hint.${mode}.b`)]} />

      <SidePanel
        state={state}
        bench={bench}
        open={infoOpen}
        onOpenChange={changeInfoOpen}
        onPreset={preset}
        onChange={update}
        onStartAgain={() => {
          run.restart(state);
        }}
        onTurnRound={() => {
          run.box.reverse();
          run.tell();
        }}
      />

      <Controls
        state={state}
        clock={clock}
        playing={playing}
        onTogglePlay={() => setPlaying((on) => !on)}
        onReset={reset}
        onScrub={scrub}
        onChange={update}
      />
    </div>
  );
}
