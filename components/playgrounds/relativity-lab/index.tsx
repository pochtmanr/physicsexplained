"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { usePlaygroundState } from "@/app/[locale]/play/_components/use-playground-state";
import { PanelHint, usePanelOpen } from "@/components/playgrounds/_panel";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { LabClock } from "../motion-lab/clock";
import { Controls } from "./controls";
import type { CanvasLabels } from "./draw";
import { betaText, gammaText, powerText } from "./format";
import { LabCanvas, RUN_SECONDS, benchSpan, type Bench } from "./lab-canvas";
import { framesRun, orderOf } from "./physics";
import { PRESETS, type PresetId } from "./presets";
import { SETUP_KEYS, relativityLabSchema, sameRun, type RelativityLabState } from "./schema";
import { SidePanel } from "./side-panel";
import styles from "./lab.module.css";

const INFO_OPEN_KEY = "play.relativity-lab.infoOpen";
/** A new setting starts the run again after this pause, ms, so a dragged slider does not set it off. */
const SETTLE = 350;
/** Where the cursor stands when the page opens still: some of the light has arrived, some has not. */
const STILL_SHARE = 0.55;
/** Switches that only change how the same moment looks: the run goes on from where it is. */
const KEEPS_TIME: readonly (keyof RelativityLabState)[] = ["theory", "rest", "lying", "contracted"];

function benchOf(state: RelativityLabState): Bench {
  return state.mode === "frames" ? { mode: "frames", run: framesRun(state) } : { mode: "clock", setup: state };
}

export function RelativityLabPlayground() {
  const [state, setState] = usePlaygroundState(relativityLabSchema, "blob");
  const t = useTranslations("play.relativity-lab");
  const reduced = useReducedMotion();
  const [infoOpen, changeInfoOpen] = usePanelOpen(INFO_OPEN_KEY);
  const [clock] = useState(() => new LabClock());
  const [playing, setPlaying] = useState(true);
  /** Whether a new setting should play by itself: yes, until the reader pauses. */
  const wantsPlay = useRef(true);

  // With reduced motion the lab opens still, part-way through; pressing play is an explicit choice.
  useEffect(() => {
    if (!reduced) return;
    wantsPlay.current = false;
    setPlaying(false);
    clock.set(STILL_SHARE);
  }, [reduced, clock]);

  // Everything but the bench in use is left out of the key, so its controls do not rebuild the run.
  const setupKey = SETUP_KEYS[state.mode].map((key) => state[key]).join();
  const bench = useMemo(
    () => benchOf(state),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.mode, setupKey],
  );
  const { start, end } = benchSpan(bench);

  function restart() {
    if (!wantsPlay.current) return;
    clock.set(0);
    clock.holdUntil = performance.now() + SETTLE;
    setPlaying(true);
  }

  function update(next: Partial<RelativityLabState>) {
    const after = { ...state, ...next };
    if (!sameRun(after, state)) {
      if (Object.keys(next).every((key) => KEEPS_TIME.includes(key as keyof RelativityLabState))) {
        // The same moment on the new run, which may start and end at other times.
        const moment = start + clock.share * (end - start);
        const span = benchSpan(benchOf(after));
        if (clock.share < 1) clock.set((moment - span.start) / (span.end - span.start));
      } else restart();
    }
    setState(after);
  }

  /** Back to the defaults of the bench in front of you; the other keeps its settings. */
  function reset() {
    const fresh = relativityLabSchema.parse({});
    setState({ ...state, ...Object.fromEntries(SETUP_KEYS[state.mode].map((key) => [key, fresh[key]])) });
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

  const pace = t("canvas.pace", { factor: powerText(RUN_SECONDS / (end - start), 2) });
  const labels = useMemo<CanvasLabels>(
    () => ({
      pace,
      platformFrame: t("canvas.platformFrame"),
      trainFrame: t("canvas.trainFrame"),
      nowPlatform: t("canvas.nowPlatform"),
      nowTrain: t("canvas.nowTrain"),
      clockA: t("canvas.clockA"),
      clockB: t("canvas.clockB"),
      atRest: t("canvas.atRest"),
      moving: t("canvas.moving"),
      upright: t("canvas.upright"),
      lying: t("canvas.lying"),
      slowCases: t("canvas.slowCases"),
      muons: t("canvas.muons"),
      protons: t("canvas.protons"),
    }),
    [t, pace],
  );

  let ariaLabel: string;
  if (bench.mode === "frames") {
    const { a, b } = bench.run.strikes;
    ariaLabel = t(`canvasLabel.${state.theory}`, {
      beta: betaText(state.beta),
      platform: t(`orders.${orderOf(a.platform, b.platform)}`),
      train: t(`orders.${orderOf(a.train, b.train)}`),
    });
  } else {
    ariaLabel = t("canvasLabel.clock", {
      beta: betaText(state.clockBeta),
      gamma: gammaText(state.clockBeta),
      rest: t(`clocks.${state.rest}`),
    });
  }

  return (
    <div className="absolute inset-0">
      <div className="absolute inset-2 overflow-hidden rounded-[var(--radius-tray)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-bg-0)] md:inset-3">
        <div className={styles.stage} data-panel={infoOpen ? "open" : "closed"}>
          <LabCanvas
            bench={bench}
            clock={clock}
            playing={playing}
            labels={labels}
            ariaLabel={ariaLabel}
            onEnd={() => setPlaying(false)}
            onScrub={scrub}
            onDrag={update}
          />
        </div>
      </div>

      <PanelHint items={[t(`hint.${state.mode}.a`), t(`hint.${state.mode}.b`)]} />

      <SidePanel
        state={state}
        bench={bench}
        clock={clock}
        open={infoOpen}
        onOpenChange={changeInfoOpen}
        onPreset={(id: PresetId) => update(PRESETS[id])}
        onChange={update}
      />

      <Controls
        state={state}
        clock={clock}
        start={start}
        end={end}
        playing={playing}
        onTogglePlay={togglePlay}
        onReset={reset}
        onScrub={scrub}
        onChange={update}
      />
    </div>
  );
}
