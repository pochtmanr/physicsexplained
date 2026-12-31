"use client";

import { useId, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Pause, Play, RotateCcw } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { PanelDock, PanelGroup, PanelSegmented, PanelSlider } from "@/components/playgrounds/_panel";
import { LabClock } from "../motion-lab/clock";
import { altitudeText, fixed, logTravel, pressureText } from "./format";
import { RANGE } from "./heating";
import { LIMITS, MODE_IDS, type ModeId, type PhaseLabState } from "./schema";

export type NumberKey = keyof typeof LIMITS;

const PRESSURE = { water: logTravel(RANGE.water.minPa, LIMITS.pressure[1]), co2: logTravel(RANGE.co2.minPa, LIMITS.pressure[1]) };

/** Step of the evenly spaced sliders. */
const STEP: Record<Exclude<NumberKey, "pressure">, number> = { altitude: 1, temperature: 0.001, field: 0.01 };

export function valueText(key: NumberKey, value: number): string {
  switch (key) {
    case "pressure":
      return pressureText(value);
    case "altitude":
      return altitudeText(value);
    case "temperature":
      return `${value.toFixed(3)} J/k`;
    case "field":
      return `${fixed(value, 2)} J`;
  }
}

/** One labelled slider for a number of the state. */
export function NumberControl({ name, state, onChange }: { name: NumberKey; state: PhaseLabState; onChange: (next: Partial<PhaseLabState>) => void }) {
  const t = useTranslations("play.phase-lab");
  const id = useId();
  const value = state[name];
  const travel = name === "pressure" ? PRESSURE[state.substance] : null;
  const text = valueText(name, value);
  return (
    <PanelGroup label={t(`controls.${name}`)} htmlFor={id} value={text}>
      <PanelSlider
        id={id}
        label={t(`controlsLong.${name}`)}
        value={travel ? travel.toPosition(value) : value}
        min={travel ? 0 : LIMITS[name][0]}
        max={travel ? travel.steps : LIMITS[name][1]}
        step={travel ? 1 : STEP[name as keyof typeof STEP]}
        valueText={text}
        onChange={(v) => onChange({ [name]: travel ? travel.toValue(v) : Number(v.toFixed(3)) })}
      />
    </PanelGroup>
  );
}

/** The heat put in so far as a slider. It follows the clock by itself, so the rest of the page need not. */
function HeatControl({ clock, onScrub }: { clock: LabClock; onScrub: (share: number) => void }) {
  const t = useTranslations("play.phase-lab");
  const id = useId();
  const position = useSyncExternalStore(clock.subscribe, () => Math.round(clock.share * LabClock.STEPS), () => 0);
  const text = `${Math.round((position / LabClock.STEPS) * 100)} %`;
  return (
    <PanelGroup label={t("controls.heat")} htmlFor={id} value={text}>
      <PanelSlider
        id={id}
        label={t("controlsLong.heat")}
        value={position}
        min={0}
        max={LabClock.STEPS}
        step={1}
        valueText={text}
        onChange={(v) => onScrub(v / LabClock.STEPS)}
      />
    </PanelGroup>
  );
}

interface Props {
  state: PhaseLabState;
  clock: LabClock;
  playing: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onScrub: (share: number) => void;
  onChange: (next: Partial<PhaseLabState>) => void;
}

/** The dock: the bench and the run always, then the numbers people change most. */
export function Controls({ state, clock, playing, onTogglePlay, onReset, onScrub, onChange }: Props) {
  const t = useTranslations("play.phase-lab");
  const tControls = useTranslations("play.controls");
  return (
    <PanelDock
      label={tControls("toolbar")}
      moreLabel={tControls("moreControls")}
      lessLabel={tControls("lessControls")}
      primary={
        <>
          <PanelSegmented<ModeId>
            label={t("modeLabel")}
            value={state.mode}
            onChange={(mode) => onChange({ mode })}
            options={MODE_IDS.map((id) => ({ value: id, label: t(`modes.${id}`) }))}
          />
          <Button
            variant="primary"
            size="icon"
            onClick={onTogglePlay}
            aria-label={playing ? tControls("pause") : tControls("play")}
            aria-pressed={playing}
          >
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" className="ms-0.5" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={onReset} aria-label={tControls("reset")} title={tControls("reset")}>
            <RotateCcw size={15} aria-hidden="true" />
          </Button>
        </>
      }
    >
      {state.mode === "water" ? (
        <>
          <HeatControl clock={clock} onScrub={onScrub} />
          <NumberControl name={state.by} state={state} onChange={onChange} />
        </>
      ) : (
        <>
          <NumberControl name="temperature" state={state} onChange={onChange} />
          <NumberControl name="field" state={state} onChange={onChange} />
        </>
      )}
    </PanelDock>
  );
}
