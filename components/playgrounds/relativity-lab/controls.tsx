"use client";

import { useId, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Pause, Play, RotateCcw } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { PanelDock, PanelGroup, PanelSegmented, PanelSlider } from "@/components/playgrounds/_panel";
import { LabClock } from "../motion-lab/clock";
import { betaText, metresText, microText, timeText } from "./format";
import { C } from "./physics";
import { LIMITS, MODE_IDS, type ModeId, type RelativityLabState } from "./schema";

export type NumberKey = keyof typeof LIMITS;

const STEP: Record<NumberKey, number> = { beta: 0.01, separation: 10, delay: 10, clockBeta: 0.01 };

function valueText(key: NumberKey, value: number): string {
  if (key === "separation") return metresText(value);
  if (key === "delay") return microText(value / C);
  return betaText(value);
}

/** One labelled slider for a number of the state. A preset may stand between two steps or past the end. */
function NumberControl({
  name,
  state,
  onChange,
}: {
  name: NumberKey;
  state: RelativityLabState;
  onChange: (next: Partial<RelativityLabState>) => void;
}) {
  const t = useTranslations("play.relativity-lab");
  const id = useId();
  const [min, max] = LIMITS[name];
  const text = valueText(name, state[name]);
  return (
    <PanelGroup label={t(`controls.${name}`)} htmlFor={id} value={text}>
      <PanelSlider
        id={id}
        label={t(`controlsLong.${name}`)}
        value={Math.min(max, state[name])}
        min={min}
        max={max}
        step={STEP[name]}
        valueText={text}
        onChange={(v) => onChange({ [name]: Number(v.toFixed(2)) })}
      />
    </PanelGroup>
  );
}

/** The time cursor as a slider. It follows the clock by itself, so the rest of the page need not. */
function TimeControl({ clock, start, end, onScrub }: { clock: LabClock; start: number; end: number; onScrub: (share: number) => void }) {
  const t = useTranslations("play.relativity-lab");
  const id = useId();
  const position = useSyncExternalStore(clock.subscribe, () => Math.round(clock.share * LabClock.STEPS));
  const now = start + (position / LabClock.STEPS) * (end - start);
  const text = end - start < 5e-7 ? timeText(now) : microText(now);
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
  state: RelativityLabState;
  clock: LabClock;
  start: number;
  end: number;
  playing: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onScrub: (share: number) => void;
  onChange: (next: Partial<RelativityLabState>) => void;
}

/** The dock: the bench and the run always, then time and the numbers of the bench. */
export function Controls({ state, clock, start, end, playing, onTogglePlay, onReset, onScrub, onChange }: Props) {
  const t = useTranslations("play.relativity-lab");
  const tControls = useTranslations("play.controls");
  const keys: NumberKey[] = state.mode === "frames" ? ["beta", "separation", "delay"] : ["clockBeta"];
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
      <TimeControl clock={clock} start={start} end={end} onScrub={onScrub} />
      {keys.map((name) => (
        <NumberControl key={name} name={name} state={state} onChange={onChange} />
      ))}
    </PanelDock>
  );
}
