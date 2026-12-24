"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { usePlaygroundState } from "@/app/[locale]/play/_components/use-playground-state";
import { PanelHint, usePanelOpen } from "@/components/playgrounds/_panel";
import { LabClock } from "@/components/playgrounds/motion-lab/clock";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { Controls } from "./controls";
import { runPicture, sourcesFor, type CanvasLabels, type Handle } from "./draw";
import { quantity, roundedFactor } from "./format";
import { LabCanvas, RUN_SECONDS, thingOf } from "./lab-canvas";
import { SCALE } from "./physics";
import { PRESETS, type PresetId } from "./presets";
import {
  LIMITS,
  chargeIndex,
  electricFieldLabSchema,
  freeSpot,
  moveThing,
  normaliseState,
  runKey,
  thingsIn,
  withLayer,
  type ElectricFieldLabState,
  type Thing,
} from "./schema";
import { SidePanel } from "./side-panel";
import styles from "./lab.module.css";

const INFO_OPEN_KEY = "play.electric-field-lab.infoOpen";
/** A new setting starts the run again after this pause, ms, so a dragged thing does not set it off. */
const SETTLE = 350;
/** Where the cursor stands when the page opens still. */
const STILL_SHARE = 0.4;

export function ElectricFieldLabPlayground() {
  const [raw, setState] = usePlaygroundState(electricFieldLabSchema, "blob");
  const t = useTranslations("play.electric-field-lab");
  const reduced = useReducedMotion();
  const [infoOpen, changeInfoOpen] = usePanelOpen(INFO_OPEN_KEY);
  const [clock] = useState(() => new LabClock());
  const [playing, setPlaying] = useState(true);
  /** Whether a new setting should play by itself: yes, until the reader pauses. */
  const wantsPlay = useRef(true);
  /** The state while something is dragged. The shared link is written once, when it is let go. */
  const [held, setHeld] = useState<ElectricFieldLabState | null>(null);
  const [chosen, setChosen] = useState<Thing | null>("c0");

  // With reduced motion the lab opens still, part-way through; pressing play is an explicit choice.
  useEffect(() => {
    if (!reduced) return;
    wantsPlay.current = false;
    setPlaying(false);
    clock.set(STILL_SHARE);
  }, [reduced, clock]);

  const settled = useMemo(() => normaliseState(raw), [raw]);
  const state = held ?? settled;
  const things = thingsIn(state);
  const thing = chosen && things.includes(chosen) ? chosen : (things[0] ?? null);

  function restart() {
    if (!wantsPlay.current) return;
    clock.set(0);
    clock.holdUntil = performance.now() + SETTLE;
    setPlaying(true);
  }

  function change(next: Partial<ElectricFieldLabState>, dragged = false) {
    const after = normaliseState({ ...state, ...next });
    if (after.mode !== state.mode || (after.mode === "path" && runKey(after) !== runKey(state))) restart();
    if (dragged) setHeld(after);
    else {
      setHeld(null);
      setState(after);
    }
  }

  function moveHandle(handle: Handle, x: number, y: number) {
    if (handle.kind === "radius") {
      const r = Math.hypot(x - state.ring.x, y - state.ring.y);
      change({ ring: { ...state.ring, r: Number(Math.min(LIMITS.radius[1], Math.max(LIMITS.radius[0], r)).toFixed(2)) } }, true);
    } else if (handle.kind === "heading") {
      change({ heading: Math.round((Math.atan2(y - state.start.y, x - state.start.x) * 180) / Math.PI) }, true);
    } else {
      change(moveThing(state, thingOf(handle), x, y), true);
    }
  }

  function drop() {
    if (!held) return;
    setState(held);
    setHeld(null);
  }

  function add() {
    const q = state.scale === "bench" ? 2 : 79;
    change({ charges: [...state.charges, { ...freeSpot(state), q }] });
    setChosen(`c${state.charges.length}`);
  }

  function remove() {
    const index = chargeIndex(thing);
    if (index === null) return;
    change({ charges: state.charges.filter((_, i) => i !== index) });
    setChosen(`c${Math.max(0, index - 1)}`);
  }

  /** Back to the state the lab opens with, in the mode in front of you. */
  function reset() {
    change({ ...electricFieldLabSchema.parse({}), mode: state.mode });
    setChosen("c0");
    restart();
  }

  function togglePlay() {
    if (playing) {
      wantsPlay.current = false;
      setPlaying(false);
      clock.rest(clock.share);
      return;
    }
    wantsPlay.current = true;
    if (clock.share >= 1) clock.set(0);
    clock.holdUntil = 0;
    setPlaying(true);
  }

  function scrub(share: number) {
    setPlaying(false);
    clock.rest(share);
  }

  const { charges, plane, scale, mode } = state;
  const sources = useMemo(
    () => sourcesFor(state),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [charges, plane, scale],
  );
  const key = runKey(state);
  const run = useMemo(
    () => (mode === "path" ? runPicture(state, sources) : null),
    // key stands for every control that moves the particle.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mode, key],
  );
  const duration = run?.run.duration ?? 0;
  const slowed = RUN_SECONDS / (duration || RUN_SECONDS);

  const labels = useMemo<CanvasLabels>(
    () => ({
      steps: t("canvas.steps"),
      ground: t("canvas.ground"),
      start: t("canvas.start"),
      distance: t("canvas.distance"),
      time: t("canvas.time"),
      voltage: t("canvas.voltage"),
      along: t("canvas.along"),
      energy: t("canvas.energy"),
      kinetic: t("canvas.kinetic"),
      potential: t("canvas.potential"),
      total: t("canvas.total"),
    }),
    [t],
  );

  const ariaLabel = run
    ? t("canvasLabel.path", {
        particle: t(`particles.${state.particle}`),
        count: charges.length,
        time: quantity(duration, "s"),
        end: t(`status.${run.run.end}`),
      })
    : t("canvasLabel.charges", {
        count: charges.length,
        plane: plane ? "yes" : "no",
        list: charges.map((c) => `${c.q} ${SCALE[scale].id === "bench" ? "nC" : "e"}`).join(", "),
      });

  return (
    <div className="absolute inset-0">
      <div className="absolute inset-2 overflow-hidden rounded-[var(--radius-tray)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-bg-0)] md:inset-3">
        <div className={styles.stage} data-panel={infoOpen ? "open" : "closed"}>
          <LabCanvas
            state={state}
            sources={sources}
            run={run}
            thing={thing}
            clock={clock}
            playing={playing}
            labels={labels}
            pace={run && slowed > 1 ? t("slowed", { times: roundedFactor(slowed) }) : ""}
            ariaLabel={ariaLabel}
            onGrab={setChosen}
            onMove={moveHandle}
            onDrop={drop}
            onEnd={() => setPlaying(false)}
            onScrub={scrub}
          />
        </div>
      </div>

      <PanelHint items={[t(`hint.${mode}.a`), t(`hint.${mode}.b`)]} />

      <SidePanel
        state={state}
        sources={sources}
        run={run}
        clock={clock}
        things={things}
        thing={thing}
        open={infoOpen}
        onOpenChange={changeInfoOpen}
        onChoose={setChosen}
        onPreset={(id: PresetId) => change(PRESETS[id])}
        onLayer={(layer, on) => change(withLayer(state, layer, on))}
        onAdd={add}
        onRemove={remove}
        onChange={change}
      />

      <Controls
        state={state}
        thing={thing}
        clock={clock}
        duration={duration}
        playing={playing}
        onTogglePlay={togglePlay}
        onReset={reset}
        onScrub={scrub}
        onAdd={add}
        onRemove={remove}
        onChange={change}
      />
    </div>
  );
}
