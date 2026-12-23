"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { syncCanvas, useSceneTokens } from "@/components/physics/_shared/scene-tokens";
import { seededRandom } from "@/lib/physics/double-slit";
import { pathPhase } from "@/lib/physics/quantum/two-path";
import { FLASH_SECONDS, addHits, drawFrame, labLayout, type CanvasLabels, type Flash } from "./draw";
import { BINS, HITS_MAX, landHits, makeDraws, slitSetup, type Landings } from "./physics";
import type { MatterWaveLabState } from "./schema";

/** What the side panel needs to know about the run. */
export interface RunCount {
  hits: number;
  /** Mean of cos φ over the hits (two slits), for the contrast estimate. */
  meanCos: number;
}

/** Above this rate the flashes at the screen would only be a glow. */
const FLASHES_MAX = 24;
/** Seconds between reports to the side panel. */
const REPORT_EVERY = 0.2;

function useBoxSize(ref: React.RefObject<HTMLDivElement | null>) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setSize({ width: el.clientWidth, height: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return size;
}

export function LabCanvas({
  state,
  run,
  playing,
  labels,
  ariaLabel,
  onCount,
}: {
  state: MatterWaveLabState;
  /** A new object starts the screen again with this many hits on it. */
  run: { hits: number };
  playing: boolean;
  labels: CanvasLabels;
  ariaLabel: string;
  onCount: (count: RunCount) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const layer = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();
  const { width, height } = useBoxSize(host);

  const draws = useMemo(() => makeDraws(), []);
  const { particle, target, drive, a, d, distance, metal, which } = state;
  // Rate and curve do not move a hit.
  const landings = useMemo(
    () => landHits(state, draws),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [particle, target, drive, a, d, distance, metal, which, draws],
  );

  const sim = useRef({
    hits: 0,
    counts: new Uint32Array(BINS),
    sumCos: 0,
    /** Mean waiting times left until the next hit. */
    wait: 0,
    phase: 0,
    sinceReport: 0,
    flashes: [] as Flash[],
    random: seededRandom(1989),
  });

  // Everything a frame needs, read through a ref so the loop never restarts on a change.
  const latest = useRef({ state, landings, tokens, width, height, labels, onCount });
  latest.current = { state, landings, tokens, width, height, labels, onCount };

  function layerContext() {
    const { state: st, tokens: tk, width: W, height: H } = latest.current;
    const box = labLayout(W, H, tk.scale, st.target === "foil").screen;
    const el = (layer.current ??= document.createElement("canvas"));
    const dpr = window.devicePixelRatio || 1;
    return { el, box, dpr };
  }

  /** Counts and draws hits `from` to `to`. */
  function land(from: number, to: number) {
    const { state: st, landings: ld, tokens: tk } = latest.current;
    const c = sim.current;
    for (let i = from; i < to; i++) c.counts[ld.bin[i]]++;
    if (st.target === "two") {
      const setup = slitSetup(st);
      for (let i = from; i < to; i++) c.sumCos += Math.cos(pathPhase(ld.x[i] * ld.screen.half, setup));
    }
    const { el, box, dpr } = layerContext();
    const ctx = el.getContext("2d");
    if (!ctx || box.w < 1) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    addHits(ctx, ld, from, to, box.w, box.h, tk.scale);
  }

  /** The screen again from nothing, with the hits so far where the present settings put them. */
  function rebuild() {
    const c = sim.current;
    c.counts.fill(0);
    c.sumCos = 0;
    const { el, box, dpr } = layerContext();
    // Setting the size also clears it.
    el.width = Math.max(1, Math.round(box.w * dpr));
    el.height = Math.max(1, Math.round(box.h * dpr));
    land(0, c.hits);
  }

  function report() {
    const c = sim.current;
    c.sinceReport = 0;
    latest.current.onCount({ hits: c.hits, meanCos: c.hits > 0 ? c.sumCos / c.hits : 0 });
  }

  function paint() {
    const { state: st, landings: ld, tokens: tk, width: W, height: H, labels: lb } = latest.current;
    const el = canvas.current;
    if (!el || !layer.current || W < 120 || H < 120) return;
    const ctx = syncCanvas(el, W, H);
    if (!ctx) return;
    const c = sim.current;
    drawFrame(ctx, tk, W, H, {
      state: st,
      landings: ld,
      hits: c.hits,
      counts: c.counts,
      layer: layer.current,
      flashes: c.flashes,
      phase: c.phase,
      labels: lb,
    });
  }

  function step(dt: number) {
    const { state: st, landings: ld } = latest.current;
    const c = sim.current;
    c.phase += dt;
    for (const flash of c.flashes) flash.age += dt;
    c.flashes = c.flashes.filter((flash) => flash.age < FLASH_SECONDS);

    // Hits come at random moments, `rate` a second on average.
    const from = c.hits;
    c.wait -= dt * st.rate;
    while (c.wait <= 0 && c.hits < HITS_MAX) {
      c.wait -= Math.log(1 - c.random());
      c.flashes.push({ at: heightOf(st, ld, c.hits), age: 0 });
      c.hits++;
    }
    if (c.flashes.length > FLASHES_MAX) c.flashes = c.flashes.slice(-FLASHES_MAX);
    if (c.hits > from) land(from, c.hits);
    c.sinceReport += dt;
    if (c.sinceReport >= REPORT_EVERY) report();
  }

  // Declared before the rebuild below, which then draws the new number of hits.
  useLayoutEffect(() => {
    const c = sim.current;
    c.hits = Math.min(HITS_MAX, run.hits);
    c.flashes = [];
    c.wait = 0;
  }, [run]);

  useLayoutEffect(() => {
    if (width === 0) return;
    rebuild();
    report();
    // rebuild and report read everything through refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run, landings, width, height, tokens.scale]);

  // Redraw on every change while still.
  useEffect(() => {
    if (!playing) paint();
  });

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      step(dt);
      paint();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  return (
    <div ref={host} dir="ltr" className="absolute inset-0" role="img" aria-label={ariaLabel}>
      <canvas ref={canvas} className="block" aria-hidden="true" />
    </div>
  );
}

/** Where hit i shows on the screen seen from the side: across the slits, or up the ring. */
function heightOf(state: MatterWaveLabState, landings: Landings, i: number): number {
  return state.target === "foil" ? landings.y[i] : landings.x[i];
}
