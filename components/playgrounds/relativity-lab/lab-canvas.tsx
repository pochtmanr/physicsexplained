"use client";

import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { syncCanvas, useSceneTokens } from "@/components/physics/_shared/scene-tokens";
import type { LabClock } from "../motion-lab/clock";
import { diagramView, draggedTo, drawClock, drawFrames, framesLayout, gripAt, type CanvasLabels, type Grip } from "./draw";
import { C, RUN_TICKS, TICK, type ClockSetup, type FramesRun } from "./physics";
import { MUON_BETA, caseBeta } from "./presets";

/** What is on the bench: one of the two pictures. */
export type Bench = { mode: "frames"; run: FramesRun } | { mode: "clock"; setup: ClockSetup };

/** The stretch of time the run covers, s. */
export function benchSpan(bench: Bench): { start: number; end: number } {
  return bench.mode === "frames" ? bench.run : { start: 0, end: RUN_TICKS * TICK };
}

/** Every run takes this long on the screen, s. */
export const RUN_SECONDS = 12;

const CASES = { slow: caseBeta("iss"), muons: MUON_BETA };
/** How near a press must be to a strike to take hold of it, px. */
const REACH = { mouse: 16, touch: 28 };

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
  bench,
  clock,
  playing,
  labels,
  ariaLabel,
  onEnd,
  onScrub,
  onDrag,
}: {
  bench: Bench;
  clock: LabClock;
  playing: boolean;
  labels: CanvasLabels;
  ariaLabel: string;
  onEnd: () => void;
  /** The reader took hold of the time. */
  onScrub: (share: number) => void;
  /** The reader moved a strike in the diagram. */
  onDrag: (next: { separation: number; delay: number }) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const grip = useRef<Grip>(null);
  const tokens = useSceneTokens();
  const { width, height } = useBoxSize(host);

  // Everything a frame needs, read through a ref so the loop never restarts on a change.
  const latest = useRef({ bench, tokens, width, height, labels, onEnd });
  latest.current = { bench, tokens, width, height, labels, onEnd };

  function paint() {
    const { bench: b, tokens: tk, width: W, height: H, labels: lb } = latest.current;
    const el = canvas.current;
    if (!el || W < 120 || H < 120) return;
    const ctx = syncCanvas(el, W, H);
    if (!ctx) return;
    if (b.mode === "frames") drawFrames(ctx, tk, W, H, { run: b.run, share: clock.share, labels: lb });
    else drawClock(ctx, tk, W, H, { setup: b.setup, share: clock.share, labels: lb, cases: CASES });
  }

  // Redraw on every change, and when the cursor is moved while still.
  useEffect(() => {
    if (!playing) paint();
  });
  useEffect(() => {
    if (playing) return;
    return clock.subscribe(paint);
    // paint reads everything through refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, clock]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const ended = now >= clock.holdUntil && clock.advance(dt, RUN_SECONDS);
      paint();
      if (ended) latest.current.onEnd();
      else raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, clock]);

  function locate(event: PointerEvent) {
    if (bench.mode !== "frames" || !host.current) return null;
    const box = host.current.getBoundingClientRect();
    const view = diagramView(framesLayout(width, height, tokens.scale).diagram);
    return { view, run: bench.run, x: event.clientX - box.left, y: event.clientY - box.top };
  }

  function gripUnder(event: PointerEvent): Grip {
    const place = locate(event);
    const reach = REACH[event.pointerType === "mouse" ? "mouse" : "touch"];
    return place && gripAt(place.view, place.run, place.x, place.y, reach * tokens.scale);
  }

  function move(event: PointerEvent) {
    const place = locate(event);
    if (!place || !grip.current) return;
    const { x, ct } = place.view.at(place.x, place.y);
    if (grip.current.on === "time") onScrub(clampShare((ct / C - place.run.start) / (place.run.end - place.run.start)));
    else onDrag(draggedTo(grip.current.on, x, ct));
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
        // One finger at a time: a second one must not pull the strike away from the first.
        if (event.isPrimary === false || event.button > 0) return;
        grip.current = gripUnder(event);
        if (!grip.current) return;
        event.currentTarget.setPointerCapture?.(event.pointerId);
        // Taking hold of a strike does not move it; the time follows the press at once.
        if (grip.current.on === "time") move(event);
      }}
      onPointerMove={(event) => {
        if (event.isPrimary === false) return;
        if (grip.current) return move(event);
        const under = gripUnder(event);
        event.currentTarget.style.cursor = !under ? "" : under.on === "time" ? "ns-resize" : "grab";
      }}
      onPointerUp={(event) => {
        if (event.isPrimary !== false) grip.current = null;
      }}
      onPointerCancel={(event) => {
        if (event.isPrimary !== false) grip.current = null;
      }}
    >
      <canvas ref={canvas} className="block" aria-hidden="true" />
    </div>
  );
}

const clampShare = (share: number) => Math.min(1, Math.max(0, share));
