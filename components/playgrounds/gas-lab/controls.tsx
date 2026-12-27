"use client";

import { useId, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Pause, Play, RotateCcw } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { PanelDock, PanelGroup, PanelSegmented, PanelSlider } from "@/components/playgrounds/_panel";
import { LabClock } from "../motion-lab/clock";
import { logTravel, roundSig, speedText, temperatureText, type Travel } from "./format";
import { LIMITS, MODE_IDS, ratioMax, type GasLabState, type ModeId } from "./schema";

export type NumberKey = keyof typeof LIMITS;

/** Sliders that move by equal factors. */
const TRAVEL: Partial<Record<NumberKey, Travel>> = {
  pistonSpeed: logTravel(...LIMITS.pistonSpeed, false, 100),
  amount: logTravel(...LIMITS.amount),
};

/** Step of the evenly spaced sliders. */
const STEP: Record<Exclude<NumberKey, "pistonSpeed" | "amount">, number> = {
  count: 1,
  temperature: 10,
  volume: 0.01,
  tHot: 1,
  tCold: 1,
  ratio: 0.01,
};

export function valueText(key: NumberKey, value: number): string {
  switch (key) {
    case "count":
      return String(value);
    case "volume":
      return `${Math.round(value * 100)} %`;
    case "pistonSpeed":
      return speedText(value);
    case "ratio":
      return value.toFixed(2);
    case "amount":
      return `${roundSig(value)} mol`;
    default:
      return temperatureText(value);
  }
}

/** One labelled slider for a number of the state. */
export function NumberControl({
  name,
  state,
  max = LIMITS[name][1],
  onChange,
}: {
  name: NumberKey;
  state: GasLabState;
  max?: number;
  onChange: (next: Partial<GasLabState>) => void;
}) {
  const t = useTranslations("play.gas-lab");
  const id = useId();
  const value = state[name];
  const travel = TRAVEL[name];
  const text = valueText(name, value);
  return (
    <PanelGroup label={t(`controls.${name}`)} htmlFor={id} value={text}>
      <PanelSlider
        id={id}
        label={t(`controlsLong.${name}`)}
        value={travel ? travel.toPosition(value) : value}
        min={travel ? 0 : LIMITS[name][0]}
        max={travel ? travel.steps : max}
        step={travel ? 1 : STEP[name as keyof typeof STEP]}
        valueText={text}
        onChange={(v) => onChange({ [name]: travel ? travel.toValue(v) : Number(v.toFixed(2)) })}
      />
    </PanelGroup>
  );
}

/** The place in the round as a slider. It follows the clock by itself, so the rest of the page need not. */
function RoundControl({ clock, onScrub }: { clock: LabClock; onScrub: (share: number) => void }) {
  const t = useTranslations("play.gas-lab");
  const id = useId();
  const position = useSyncExternalStore(clock.subscribe, () => Math.round(clock.share * LabClock.STEPS), () => 0);
  const text = `${Math.round((position / LabClock.STEPS) * 100)} %`;
  return (
    <PanelGroup label={t("controls.round")} htmlFor={id} value={text}>
      <PanelSlider
        id={id}
        label={t("controlsLong.round")}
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
  state: GasLabState;
  clock: LabClock;
  playing: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onScrub: (share: number) => void;
  onChange: (next: Partial<GasLabState>) => void;
}

/** The dock: the bench and the run always, then the numbers people change most. */
export function Controls({ state, clock, playing, onTogglePlay, onReset, onScrub, onChange }: Props) {
  const t = useTranslations("play.gas-lab");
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
      {state.mode === "molecules" ? (
        <>
          <NumberControl name="temperature" state={state} onChange={onChange} />
          {state.partition === "out" ? <NumberControl name="volume" state={state} onChange={onChange} /> : null}
          <NumberControl name="count" state={state} onChange={onChange} />
        </>
      ) : (
        <>
          <RoundControl clock={clock} onScrub={onScrub} />
          <NumberControl name="tHot" state={state} onChange={onChange} />
          <NumberControl name="tCold" state={state} onChange={onChange} />
          <NumberControl name="ratio" state={state} max={ratioMax(state)} onChange={onChange} />
        </>
      )}
    </PanelDock>
  );
}
