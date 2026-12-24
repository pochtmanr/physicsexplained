"use client";

import { useId, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Pause, Play, Plus, RotateCcw, Trash2 } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { PanelDock, PanelGroup, PanelSegmented, PanelSlider, PanelSwitch } from "@/components/playgrounds/_panel";
import { LabClock } from "@/components/playgrounds/motion-lab/clock";
import { logTravel } from "@/components/playgrounds/motion-lab/format";
import { angleText, chargeText, placeText, quantity, speedText } from "./format";
import { SCALE, WORLD, speedFrom, type ScaleId } from "./physics";
import {
  CHARGES_MAX,
  LIMITS,
  MODE_IDS,
  chargeIndex,
  moveThing,
  type ElectricFieldLabState,
  type ModeId,
  type Thing,
} from "./schema";

const LAUNCH: Record<ScaleId, ReturnType<typeof logTravel>> = {
  bench: logTravel(...SCALE.bench.launch, true),
  nucleus: logTravel(...SCALE.nucleus.launch, true),
};

type Change = (next: Partial<ElectricFieldLabState>) => void;

/** One labelled slider. */
function Slider({
  label,
  long,
  text,
  ...slider
}: {
  label: string;
  /** Name for screen readers. */
  long: string;
  text: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <PanelGroup label={label} htmlFor={id} value={text}>
      <PanelSlider id={id} label={long} valueText={text} {...slider} />
    </PanelGroup>
  );
}

export function LaunchControl({ state, onChange }: { state: ElectricFieldLabState; onChange: Change }) {
  const t = useTranslations("play.electric-field-lab");
  const travel = LAUNCH[state.scale];
  return (
    <Slider
      label={t("controls.launch")}
      long={t("controlsLong.launch")}
      text={speedText(speedFrom(state.particle, state.launch))}
      value={travel.toPosition(state.launch)}
      min={0}
      max={travel.steps}
      step={1}
      onChange={(v) => onChange({ launch: travel.toValue(v) })}
    />
  );
}

export function HeadingControl({ state, onChange }: { state: ElectricFieldLabState; onChange: Change }) {
  const t = useTranslations("play.electric-field-lab");
  return (
    <Slider
      label={t("controls.heading")}
      long={t("controlsLong.heading")}
      text={angleText(state.heading)}
      value={state.heading}
      min={LIMITS.heading[0]}
      max={LIMITS.heading[1]}
      step={1}
      onChange={(heading) => onChange({ heading })}
    />
  );
}

/** The size of the chosen charge, or the test charge or radius that goes with another thing. */
export function MainControl({ state, thing, onChange }: { state: ElectricFieldLabState; thing: Thing | null; onChange: Change }) {
  const t = useTranslations("play.electric-field-lab");
  const scale = SCALE[state.scale];
  const index = chargeIndex(thing);
  if (index !== null) {
    const { q } = state.charges[index];
    return (
      <Slider
        label={t("controls.charge", { n: index + 1 })}
        long={t("controlsLong.charge", { n: index + 1 })}
        text={chargeText(q, scale)}
        value={q}
        min={scale.charge[0]}
        max={scale.charge[1]}
        step={scale.chargeStep}
        onChange={(v) => onChange({ charges: state.charges.map((c, i) => (i === index ? { ...c, q: v } : c)) })}
      />
    );
  }
  if (thing === "ring") {
    return (
      <Slider
        label={t("controls.radius")}
        long={t("controlsLong.radius")}
        text={placeText(state.ring.r, scale)}
        value={state.ring.r}
        min={LIMITS.radius[0]}
        max={LIMITS.radius[1]}
        step={0.1}
        onChange={(r) => onChange({ ring: { ...state.ring, r } })}
      />
    );
  }
  if (thing === "a" || thing === "b") {
    return (
      <Slider
        label={t("controls.test")}
        long={t("controlsLong.test")}
        text={chargeText(state.test, scale)}
        value={state.test}
        min={-scale.testMax}
        max={scale.testMax}
        step={scale.testStep}
        onChange={(test) => onChange({ test: Number(test.toFixed(1)) })}
      />
    );
  }
  return null;
}

/** The place of the chosen thing as two sliders, for a keyboard or an exact value. */
export function PlaceControls({ state, thing, onChange }: { state: ElectricFieldLabState; thing: Thing; onChange: Change }) {
  const t = useTranslations("play.electric-field-lab");
  const scale = SCALE[state.scale];
  const index = chargeIndex(thing);
  const at = index !== null ? state.charges[index] : state[thing as "a" | "b" | "ring" | "start"];
  return (
    <>
      <Slider
        label="x"
        long={t("controlsLong.x")}
        text={placeText(at.x, scale)}
        value={at.x}
        min={-WORLD.x}
        max={WORLD.x}
        step={0.1}
        onChange={(x) => onChange(moveThing(state, thing, x, at.y))}
      />
      <Slider
        label="y"
        long={t("controlsLong.y")}
        text={placeText(at.y, scale)}
        value={at.y}
        min={-WORLD.y}
        max={WORLD.y}
        step={0.1}
        onChange={(y) => onChange(moveThing(state, thing, at.x, y))}
      />
    </>
  );
}

/** The time cursor as a slider. It follows the clock by itself, so the rest of the page need not. */
function TimeControl({ clock, duration, onScrub }: { clock: LabClock; duration: number; onScrub: (share: number) => void }) {
  const t = useTranslations("play.electric-field-lab");
  const position = useSyncExternalStore(clock.subscribe, () => Math.round(clock.share * LabClock.STEPS));
  return (
    <Slider
      label={t("controls.time")}
      long={t("controlsLong.time")}
      text={quantity((position / LabClock.STEPS) * duration, "s")}
      value={position}
      min={0}
      max={LabClock.STEPS}
      step={1}
      onChange={(v) => onScrub(v / LabClock.STEPS)}
    />
  );
}

export function RemoveButton({ disabled, onRemove }: { disabled: boolean; onRemove: () => void }) {
  const t = useTranslations("play.electric-field-lab");
  return (
    <Button variant="ghost" size="sm" disabled={disabled} onClick={onRemove}>
      <Trash2 size={14} aria-hidden="true" />
      {t("remove")}
    </Button>
  );
}

interface Props {
  state: ElectricFieldLabState;
  thing: Thing | null;
  clock: LabClock;
  /** Of the run, s. */
  duration: number;
  playing: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onScrub: (share: number) => void;
  onAdd: () => void;
  onRemove: () => void;
  onChange: Change;
}

/** The dock: the mode always, then the chosen thing or the run. */
export function Controls({ state, thing, clock, duration, playing, onTogglePlay, onReset, onScrub, onAdd, onRemove, onChange }: Props) {
  const t = useTranslations("play.electric-field-lab");
  const tControls = useTranslations("play.controls");
  const full = state.charges.length >= CHARGES_MAX;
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
          {state.mode === "path" ? (
            <Button
              variant="primary"
              size="icon"
              onClick={onTogglePlay}
              aria-label={playing ? tControls("pause") : tControls("play")}
              aria-pressed={playing}
            >
              {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" className="ms-0.5" />}
            </Button>
          ) : (
            <Button variant="primary" size="icon" onClick={onAdd} disabled={full} aria-label={t("add")} title={full ? t("full") : t("add")}>
              <Plus size={15} aria-hidden="true" />
            </Button>
          )}
          <Button variant="ghost" size="icon" onClick={onReset} aria-label={tControls("reset")} title={tControls("reset")}>
            <RotateCcw size={15} aria-hidden="true" />
          </Button>
        </>
      }
    >
      {state.mode === "path" ? (
        <>
          <TimeControl clock={clock} duration={duration} onScrub={onScrub} />
          <LaunchControl state={state} onChange={onChange} />
          <HeadingControl state={state} onChange={onChange} />
        </>
      ) : (
        <>
          <MainControl state={state} thing={thing} onChange={onChange} />
          {state.scale === "bench" ? (
            <PanelGroup>
              <PanelSwitch label={t("controls.plane")} checked={state.plane} onChange={(plane) => onChange({ plane })} />
            </PanelGroup>
          ) : null}
          <PanelGroup>
            <RemoveButton disabled={chargeIndex(thing) === null} onRemove={onRemove} />
          </PanelGroup>
        </>
      )}
    </PanelDock>
  );
}
