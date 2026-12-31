"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { usePlaygroundState } from "@/app/[locale]/play/_components/use-playground-state";
import { PanelHint, usePanelOpen } from "@/components/playgrounds/_panel";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { LabClock } from "../motion-lab/clock";
import { Controls } from "./controls";
import { mapLines, type CanvasLabels } from "./draw";
import { celsiusText, fixed, pressureText } from "./format";
import { heat, pressureOf } from "./heating";
import { LabCanvas, type Bench } from "./lab-canvas";
import { PRESETS, type PresetId } from "./presets";
import { MagnetRun } from "./run";
import { SETUP_KEYS, goesOn, normaliseState, phaseLabSchema, type PhaseLabState } from "./schema";
import { SidePanel } from "./side-panel";
import styles from "./lab.module.css";

const INFO_OPEN_KEY = "play.phase-lab.infoOpen";
/** Where a still page opens: the ice is melting, the spins have begun to form patches. */
const STILL = { share: 0.08, sweeps: 30 };

export function PhaseLabPlayground() {
  const [raw, setState] = usePlaygroundState(phaseLabSchema, "blob");
  const t = useTranslations("play.phase-lab");
  const reduced = useReducedMotion();
  const [infoOpen, changeInfoOpen] = usePanelOpen(INFO_OPEN_KEY);
  const state = useMemo(() => normaliseState(raw), [raw]);
  const [clock] = useState(() => new LabClock());
  const [run] = useState(() => new MagnetRun(state));
  const [playing, setPlaying] = useState(true);

  // With reduced motion the lab opens still, a little way in; pressing play is an explicit choice.
  useEffect(() => {
    if (!reduced) return;
    setPlaying(false);
    clock.set(STILL.share);
    run.magnet.advance(STILL.sweeps);
    run.tell();
  }, [reduced, clock, run]);

  // The lattice follows the state, whoever changed it: a control, the address or the back button.
  const shown = useRef(state);
  useEffect(() => {
    const before = shown.current;
    shown.current = state;
    if (before === state || SETUP_KEYS.magnet.every((key) => before[key] === state[key])) return;
    if (goesOn(before, state)) run.magnet.configure(state);
    else run.restart(state);
    run.tell();
  }, [state, run]);

  function update(next: Partial<PhaseLabState>) {
    setState(normaliseState({ ...state, ...next }));
  }

  /** Begins the bench in front of the reader again. */
  function startAgain(after: PhaseLabState) {
    shown.current = after;
    if (after.mode === "magnet") run.restart(after);
    else {
      clock.holdUntil = 0;
      clock.set(0);
    }
  }

  function preset(id: PresetId) {
    const after = normaliseState({ ...state, ...PRESETS[id] });
    startAgain(after);
    setState(after);
  }

  /** Back to the defaults of the bench in front of you, from the start; the other keeps its settings. */
  function reset() {
    const fresh = phaseLabSchema.parse({});
    const keys = [...SETUP_KEYS[state.mode], "pace" as const];
    const after = normaliseState({ ...state, ...Object.fromEntries(keys.map((key) => [key, fresh[key]])) });
    startAgain(after);
    setState(after);
  }

  function scrub(share: number) {
    setPlaying(false);
    clock.rest(share);
  }

  const { mode, substance } = state;
  const pressure = pressureOf(state);
  const lines = useMemo(() => mapLines(substance), [substance]);
  const heating = useMemo(() => heat(substance, pressure), [substance, pressure]);
  const bench = useMemo<Bench>(() => (mode === "magnet" ? { mode, run } : { mode, heating, lines, clock }), [mode, run, heating, lines, clock]);

  const labels = useMemo<CanvasLabels>(() => {
    const plain = ["solid", "liquid", "gas", "fluid", "triple", "critical", "atmosphere", "temperature", "pressure", "heat", "magnetisation", "energy", "exact", "now", "mean", "sweeps", "up", "down"] as const;
    const kinds = ["solid", "melting", "liquid", "boiling", "sublimating", "gas", "fluid"] as const;
    return {
      ...(Object.fromEntries(plain.map((key) => [key, t(`canvas.${key}`)])) as Record<(typeof plain)[number], string>),
      legs: Object.fromEntries(kinds.map((kind) => [kind, t(`legs.${kind}`)])) as CanvasLabels["legs"],
    };
  }, [t]);

  const change = heating.boils ?? heating.sublimates;
  const ariaLabel =
    mode === "magnet"
      ? t("canvasLabel.magnet", { size: state.size, temperature: state.temperature.toFixed(3), field: fixed(state.field, 2) })
      : t(heating.boils !== null ? "canvasLabel.boils" : heating.sublimates !== null ? "canvasLabel.sublimates" : "canvasLabel.fluid", {
          substance: t(`substances.${substance}`),
          pressure: pressureText(pressure),
          temperature: change === null ? "" : celsiusText(change),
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
            onPressure={(next) => update({ pressure: next })}
            onTemperature={(temperature) => {
              if (temperature !== state.temperature) update({ temperature });
            }}
          />
        </div>
      </div>

      <PanelHint items={[t(`hint.${mode}.a`), t(`hint.${mode}.b`)]} />

      <SidePanel state={state} bench={bench} open={infoOpen} onOpenChange={changeInfoOpen} onPreset={preset} onChange={update} onStartAgain={() => startAgain(state)} />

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
