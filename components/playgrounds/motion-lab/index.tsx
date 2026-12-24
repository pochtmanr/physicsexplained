"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { usePlaygroundState } from "@/app/[locale]/play/_components/use-playground-state";
import { PanelHint, usePanelOpen } from "@/components/playgrounds/_panel";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { LabClock } from "./clock";
import { Controls } from "./controls";
import { launchPicture, turntablePicture, type CanvasLabels } from "./draw";
import { lengthText, numberText } from "./format";
import { LabCanvas, benchDuration, type Bench } from "./lab-canvas";
import { launchReadings, simulateLaunch, slideOf, slideReadings } from "./physics";
import { PRESETS, type PresetId } from "./presets";
import { SETUP_KEYS, motionLabSchema, normaliseState, sameMotion, type MotionLabState } from "./schema";
import { SidePanel, paceKey } from "./side-panel";
import styles from "./lab.module.css";

const INFO_OPEN_KEY = "play.motion-lab.infoOpen";
/** A new setting starts the run again after this pause, ms, so a dragged slider does not set it off. */
const SETTLE = 350;
/** Changes closer together than this are one change: the earlier path to compare with is the one before it, ms. */
const ONE_CHANGE = 900;
/** Where the cursor stands when the page opens still. */
const STILL_SHARE = 0.4;

export function MotionLabPlayground() {
  const [raw, setState] = usePlaygroundState(motionLabSchema, "blob");
  const t = useTranslations("play.motion-lab");
  const reduced = useReducedMotion();
  const [infoOpen, changeInfoOpen] = usePanelOpen(INFO_OPEN_KEY);
  const [clock] = useState(() => new LabClock());
  const [playing, setPlaying] = useState(true);
  /** Whether a new setting should play by itself: yes, until the reader pauses. */
  const wantsPlay = useRef(true);
  const lastChange = useRef(-Infinity);
  const [previous, setPrevious] = useState<MotionLabState | null>(null);

  // With reduced motion the lab opens still, part-way through; pressing play is an explicit choice.
  useEffect(() => {
    if (!reduced) return;
    wantsPlay.current = false;
    setPlaying(false);
    clock.set(STILL_SHARE);
  }, [reduced, clock]);

  const state = useMemo(() => normaliseState(raw), [raw]);

  function restart() {
    if (!wantsPlay.current) return;
    clock.set(0);
    clock.holdUntil = performance.now() + SETTLE;
    setPlaying(true);
  }

  /** `compare`: keep the present path to look at beside the next one. */
  function update(next: Partial<MotionLabState>, compare = true) {
    const after = normaliseState({ ...state, ...next });
    if (!sameMotion(after, state)) {
      const now = performance.now();
      if (!compare || after.mode !== state.mode) setPrevious(null);
      else if (now - lastChange.current > ONE_CHANGE) setPrevious(state);
      lastChange.current = compare ? now : -Infinity;
      restart();
    }
    setState(after);
  }

  /** Back to the defaults of the bench in front of you; the other keeps its settings. */
  function reset() {
    const fresh = motionLabSchema.parse({});
    update(Object.fromEntries(SETUP_KEYS[state.mode].map((key) => [key, fresh[key]])), false);
    setPrevious(null);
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

  const { mode } = state;
  const setupKey = SETUP_KEYS[mode].map((key) => state[key]).join();
  const bench = useMemo<Bench>(() => {
    const ghost = previous?.mode === mode ? previous : null;
    if (mode === "turntable") {
      return { mode, picture: turntablePicture(state, slideOf(state), ghost ? slideOf(ghost) : null) };
    }
    const vacuum = state.vacuum && state.air !== "none" ? simulateLaunch({ ...state, air: "none" }) : null;
    return { mode, picture: launchPicture(state, simulateLaunch(state), vacuum, ghost ? simulateLaunch(ghost) : null) };
    // setupKey stands for every control that moves the body.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, setupKey, state.vacuum, previous]);
  const duration = benchDuration(bench);

  const pace = t(`pace.${paceKey(state.pace)}.canvas`);
  const labels = useMemo<CanvasLabels>(
    () => ({
      pace,
      height: t("canvas.height"),
      distance: t("canvas.distance"),
      position: t("canvas.position"),
      velocity: t("canvas.velocity"),
      acceleration: t("canvas.acceleration"),
      time: t("canvas.time"),
      noAir: t("canvas.noAir"),
      before: t("canvas.before"),
      noFlight: t("canvas.noFlight"),
      outside: t("canvas.outside"),
      onDisc: t("canvas.onDisc"),
      noForce: t("canvas.noForce"),
    }),
    [t, pace],
  );

  let ariaLabel: string;
  if (bench.mode === "launch") {
    const r = launchReadings(state, bench.picture.flight);
    ariaLabel = t("canvasLabel.launch", {
      time: numberText(r.time),
      range: lengthText(r.range),
      peak: lengthText(r.peak),
      gravity: t(`gravities.${state.gravity}`),
      air: t(`airs.${state.air}`),
    });
  } else {
    const r = slideReadings(state, bench.picture.slide);
    ariaLabel = t("canvasLabel.turntable", { spin: state.spin.toFixed(2), time: numberText(r.time) });
  }

  return (
    <div className="absolute inset-0">
      <div className="absolute inset-2 overflow-hidden rounded-[var(--radius-tray)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-bg-0)] md:inset-3">
        <div className={styles.stage} data-panel={infoOpen ? "open" : "closed"}>
          <LabCanvas
            bench={bench}
            clock={clock}
            pace={Number(state.pace)}
            playing={playing}
            labels={labels}
            ariaLabel={ariaLabel}
            onEnd={() => setPlaying(false)}
            onScrub={scrub}
          />
        </div>
      </div>

      <PanelHint items={[t(`hint.${mode}.a`), t(`hint.${mode}.b`)]} />

      <SidePanel
        state={state}
        bench={bench}
        clock={clock}
        open={infoOpen}
        onOpenChange={changeInfoOpen}
        onPreset={(id: PresetId) => update(PRESETS[id], false)}
        onChange={update}
      />

      <Controls
        state={state}
        clock={clock}
        duration={duration}
        playing={playing}
        onTogglePlay={togglePlay}
        onReset={reset}
        onScrub={scrub}
        onChange={update}
      />
    </div>
  );
}
