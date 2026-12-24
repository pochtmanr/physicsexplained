"use client";

import { useId, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Pause, Play, RotateCcw } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { PanelDock, PanelGroup, PanelSegmented, PanelSlider } from "@/components/playgrounds/_panel";
import { LabClock } from "./clock";
import { angleText, lengthText, logTravel, massText, numberText, speedText, type Travel } from "./format";
import { LIMITS, MODE_IDS, type ModeId, type MotionLabState } from "./schema";

/** Sliders that move by equal factors. */
export const TRAVEL = {
  height: logTravel(0.1, LIMITS.height[1], true),
  mass: logTravel(...LIMITS.mass),
  diameter: logTravel(...LIMITS.diameter),
} as const;

export type NumberKey = keyof typeof LIMITS;

/** Step of the evenly spaced sliders. */
const STEP: Record<Exclude<NumberKey, keyof typeof TRAVEL>, number> = {
  speed: 0.1,
  angle: 1,
  dragCoefficient: 0.01,
  disc: 0.1,
  start: 0.01,
  push: 0.1,
  heading: 1,
  spin: 0.01,
};

export function valueText(key: NumberKey, value: number): string {
  switch (key) {
    case "speed":
    case "push":
      return speedText(value);
    case "angle":
    case "heading":
      return angleText(value);
    case "mass":
      return massText(value);
    case "dragCoefficient":
      return value.toFixed(2);
    case "spin":
      return `${value.toFixed(2)} rad/s`;
    default:
      return lengthText(value);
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
  state: MotionLabState;
  max?: number;
  onChange: (next: Partial<MotionLabState>) => void;
}) {
  const t = useTranslations("play.motion-lab");
  const id = useId();
  const value = state[name];
  const travel: Travel | undefined = name in TRAVEL ? TRAVEL[name as keyof typeof TRAVEL] : undefined;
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
        onChange={(v) => onChange({ [name]: travel ? travel.toValue(v) : Number(v.toFixed(3)) })}
      />
    </PanelGroup>
  );
}

/** The time cursor as a slider. It follows the clock by itself, so the rest of the page need not. */
function TimeControl({ clock, duration, onScrub }: { clock: LabClock; duration: number; onScrub: (share: number) => void }) {
  const t = useTranslations("play.motion-lab");
  const id = useId();
  const position = useSyncExternalStore(clock.subscribe, () => Math.round(clock.share * LabClock.STEPS));
  const text = `${numberText((position / LabClock.STEPS) * duration)} s`;
  return (
    <PanelGroup label={t("controls.time")} htmlFor={id} value={text}>
      <PanelSlider
        id={id}
        label={t("controlsLong.time")}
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
  state: MotionLabState;
  clock: LabClock;
  duration: number;
  playing: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onScrub: (share: number) => void;
  onChange: (next: Partial<MotionLabState>) => void;
}

/** The dock: the bench and the run always, then time and the throw itself. */
export function Controls({ state, clock, duration, playing, onTogglePlay, onReset, onScrub, onChange }: Props) {
  const t = useTranslations("play.motion-lab");
  const tControls = useTranslations("play.controls");
  const keys: NumberKey[] = state.mode === "launch" ? ["speed", "angle", "height"] : ["push", "heading", "spin"];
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
      <TimeControl clock={clock} duration={duration} onScrub={onScrub} />
      {keys.map((name) => (
        <NumberControl key={name} name={name} state={state} onChange={onChange} />
      ))}
    </PanelDock>
  );
}
