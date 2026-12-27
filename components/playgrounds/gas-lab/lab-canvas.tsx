"use client";

import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { syncCanvas, useSceneTokens } from "@/components/physics/_shared/scene-tokens";
import type { LabClock } from "../motion-lab/clock";
import { cycleLayout, drawCycle, drawMolecules, moleculesLayout, shareNear, volumeAt, type CanvasLabels, type CyclePicture } from "./draw";
import type { GasRun } from "./run";
import { GAS_PACE, LIMITS, ROUND_TIME, type GasLabState } from "./schema";

/** What is on the bench: the box in motion, or the loop with its time cursor. */
export type Bench = { mode: "molecules"; run: GasRun } | { mode: "cycle"; picture: CyclePicture; clock: LabClock };

function useBoxSize(ref: RefObject<HTMLDivElement | null>) {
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
  bench,
  state,
  playing,
  labels,
  ariaLabel,
  onScrub,
  onVolume,
}: {
  bench: Bench;
  state: GasLabState;
  playing: boolean;
  labels: CanvasLabels;
  ariaLabel: string;
  /** The reader took hold of the moving point. */
  onScrub: (share: number) => void;
  /** The reader dragged the piston. */
  onVolume: (volume: number) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const dragging = useRef(false);
  const tokens = useSceneTokens();
  const { width, height } = useBoxSize(host);

  // Everything a frame needs, read through a ref so the loop never restarts on a change.
  const latest = useRef({ bench, state, tokens, width, height, labels });
  latest.current = { bench, state, tokens, width, height, labels };

  function paint() {
    const { bench: b, state: st, tokens: tk, width: W, height: H, labels: lb } = latest.current;
    const el = canvas.current;
    if (!el || W < 120 || H < 120) return;
    const ctx = syncCanvas(el, W, H);
    if (!ctx) return;
    if (b.mode === "molecules") {
      const parts = st.start !== "all" || st.partition !== "out";
      drawMolecules(ctx, tk, W, H, { box: b.run.box, walls: st.walls, graph: st.graph, nominal: st.temperature, parts, labels: lb });
    } else drawCycle(ctx, tk, W, H, { picture: b.picture, share: b.clock.share, labels: lb });
  }

  // Redraw on every change, and when the cursor is moved or the box refilled while still.
  useEffect(() => {
    if (!playing) paint();
  });
  const source = bench.mode === "molecules" ? bench.run : bench.clock;
  useEffect(() => {
    if (playing) return;
    return source.subscribe(paint);
    // paint reads everything through refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, source]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const { bench: b, state: st } = latest.current;
      if (b.mode === "molecules") b.run.advance(dt * GAS_PACE[st.pace], now);
      else if (now >= b.clock.holdUntil) {
        const next = b.clock.share + dt / ROUND_TIME[st.pace];
        b.clock.set(next >= 1 ? next % 1 : next);
      }
      paint();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  function point(event: PointerEvent) {
    const box = host.current!.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  }

  const pistonMoves = state.partition === "out";

  /** True when the pointer is on something that can be dragged. */
  function grips(event: PointerEvent): boolean {
    const { x, y } = point(event);
    if (bench.mode === "cycle") return shareNear(cycleLayout(width, height, tokens.scale), bench.picture, x, y, 0) !== null;
    if (!pistonMoves) return false;
    const { gas, px } = moleculesLayout(width, height, tokens.scale);
    return Math.abs(x - (gas.x + bench.run.box.length * px)) < 24 && y > gas.y - 8 && y < gas.y + gas.h + 8;
  }

  function drag(event: PointerEvent) {
    const { x, y } = point(event);
    if (bench.mode === "cycle") {
      const share = shareNear(cycleLayout(width, height, tokens.scale), bench.picture, x, y, 40);
      if (share !== null) onScrub(share);
      return;
    }
    const volume = volumeAt(moleculesLayout(width, height, tokens.scale), x);
    onVolume(Math.round(Math.min(LIMITS.volume[1], Math.max(LIMITS.volume[0], volume)) * 100) / 100);
  }

  return (
    <div
      ref={host}
      dir="ltr"
      className="absolute inset-0"
      role="img"
      aria-label={ariaLabel}
      style={{ touchAction: "none" }}
      onPointerDown={(event) => {
        if (!grips(event)) return;
        dragging.current = true;
        event.currentTarget.setPointerCapture?.(event.pointerId);
        drag(event);
      }}
      onPointerMove={(event) => {
        if (dragging.current) drag(event);
        else event.currentTarget.style.cursor = !grips(event) ? "" : bench.mode === "cycle" ? "pointer" : "ew-resize";
      }}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <canvas ref={canvas} className="block" aria-hidden="true" />
    </div>
  );
}
