"use client";

import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { syncCanvas, useSceneTokens } from "@/components/physics/_shared/scene-tokens";
import type { LabClock } from "../motion-lab/clock";
import { drawMagnet, drawWater, magnetLayout, mapScales, temperatureAt, waterLayout, type CanvasLabels, type MapLines } from "./draw";
import { heat, shareAt, type Heating } from "./heating";
import type { MagnetRun } from "./run";
import { HEATING_TIME, LIMITS, SWEEP_PACE, normaliseState, type PhaseLabState } from "./schema";

/** What is on the bench: the lattice in motion, or the heated sample with its time cursor. */
export type Bench = { mode: "magnet"; run: MagnetRun } | { mode: "water"; heating: Heating; lines: MapLines; clock: LabClock };

/** The end of a heating stays on the screen this long before it begins again, ms. */
const REST = 1500;

function clamp(value: number, [min, max]: readonly [number, number]): number {
  return Math.min(max, Math.max(min, value));
}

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
  onPressure,
  onTemperature,
}: {
  bench: Bench;
  state: PhaseLabState;
  playing: boolean;
  labels: CanvasLabels;
  ariaLabel: string;
  /** The reader took hold of the moving point. */
  onScrub: (share: number) => void;
  /** The reader dragged the pressure line of the map. */
  onPressure: (pressure: number) => void;
  /** The reader dragged along the temperature axis of the magnet. */
  onTemperature: (temperature: number) => void;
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
    if (b.mode === "magnet") drawMagnet(ctx, tk, W, H, { magnet: b.run.magnet, labels: lb });
    else drawWater(ctx, tk, W, H, { heating: b.heating, lines: b.lines, share: b.clock.share, labels: lb });
  }

  // Redraw on every change, and when the cursor is moved or the lattice begins again while still.
  useEffect(() => {
    if (!playing) paint();
  });
  const source = bench.mode === "magnet" ? bench.run : bench.clock;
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
      if (b.mode === "magnet") b.run.advance(dt * SWEEP_PACE[st.pace], now);
      else if (now >= b.clock.holdUntil) {
        if (b.clock.share >= 1) b.clock.set(0);
        else if (b.clock.advance(dt, HEATING_TIME[st.pace])) b.clock.holdUntil = now + REST;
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

  /** True when the pointer is on something that can be dragged. */
  function grips(event: PointerEvent): boolean {
    const { x, y } = point(event);
    if (bench.mode === "magnet") return temperatureAt(magnetLayout(width, height, tokens.scale), x, y) !== null;
    const { map } = waterLayout(width, height, tokens.scale);
    return x >= map.x && x <= map.x + map.w && y >= map.y && y <= map.y + map.h;
  }

  function drag(event: PointerEvent) {
    const { x, y } = point(event);
    if (bench.mode === "magnet") {
      const at = temperatureAt(magnetLayout(width, height, tokens.scale), x, y, 60);
      if (at !== null) onTemperature(Number(clamp(at, LIMITS.temperature).toFixed(2)));
      return;
    }
    const { substance } = state;
    const scales = mapScales(waterLayout(width, height, tokens.scale), substance);
    let { heating } = bench;
    // At a chosen altitude the pressure is given, so only the temperature follows the finger.
    if (state.by === "pressure") {
      const wanted = Number(clamp(scales.P(y), LIMITS.pressure).toPrecision(3));
      const { pressure } = normaliseState({ ...state, pressure: wanted });
      if (pressure !== state.pressure) {
        onPressure(pressure);
        heating = heat(substance, pressure);
      }
    }
    const slack = scales.T(6) - scales.T(0);
    onScrub(shareAt(heating, scales.T(x), slack));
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
        else event.currentTarget.style.cursor = !grips(event) ? "" : bench.mode === "water" && state.by === "pressure" ? "move" : "ew-resize";
      }}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <canvas ref={canvas} className="block" aria-hidden="true" />
    </div>
  );
}
