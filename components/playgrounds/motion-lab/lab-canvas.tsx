"use client";

import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { syncCanvas, useSceneTokens } from "@/components/physics/_shared/scene-tokens";
import type { LabClock } from "./clock";
import {
  drawLaunch,
  drawTurntable,
  launchLayout,
  shareAt,
  type CanvasLabels,
  type LaunchPicture,
  type TurntablePicture,
} from "./draw";

/** What is on the bench: one of the two pictures. */
export type Bench =
  | { mode: "launch"; picture: LaunchPicture }
  | { mode: "turntable"; picture: TurntablePicture };

export function benchDuration(bench: Bench): number {
  return bench.mode === "launch" ? bench.picture.flight.duration : bench.picture.slide.duration;
}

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
  pace,
  playing,
  labels,
  ariaLabel,
  onEnd,
  onScrub,
}: {
  bench: Bench;
  clock: LabClock;
  /** Seconds of the run in one second. */
  pace: number;
  playing: boolean;
  labels: CanvasLabels;
  ariaLabel: string;
  onEnd: () => void;
  /** The reader took hold of the time cursor. */
  onScrub: (share: number) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const dragging = useRef(false);
  const tokens = useSceneTokens();
  const { width, height } = useBoxSize(host);

  // Everything a frame needs, read through a ref so the loop never restarts on a change.
  const latest = useRef({ bench, tokens, width, height, labels, pace, onEnd });
  latest.current = { bench, tokens, width, height, labels, pace, onEnd };

  function paint() {
    const { bench: b, tokens: tk, width: W, height: H, labels: lb } = latest.current;
    const el = canvas.current;
    if (!el || W < 120 || H < 120) return;
    const ctx = syncCanvas(el, W, H);
    if (!ctx) return;
    if (b.mode === "launch") drawLaunch(ctx, tk, W, H, { picture: b.picture, share: clock.share, labels: lb });
    else drawTurntable(ctx, tk, W, H, { picture: b.picture, share: clock.share, labels: lb });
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
      const { bench: b, pace: rate, onEnd: end } = latest.current;
      const ended = now >= clock.holdUntil && clock.advance(dt * rate, benchDuration(b));
      paint();
      if (ended) end();
      else raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, clock]);

  /** The share of the run under the pointer, on the graphs only. */
  function under(event: PointerEvent, slack: number): number | null {
    if (bench.mode !== "launch" || !host.current) return null;
    const box = host.current.getBoundingClientRect();
    return shareAt(launchLayout(width, height, tokens.scale), event.clientX - box.left, event.clientY - box.top, slack);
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
        const share = under(event, 10);
        if (share === null) return;
        dragging.current = true;
        event.currentTarget.setPointerCapture?.(event.pointerId);
        onScrub(share);
      }}
      onPointerMove={(event) => {
        if (dragging.current) {
          const share = under(event, 1e5);
          if (share !== null) onScrub(share);
        } else {
          event.currentTarget.style.cursor = under(event, 10) === null ? "" : "ew-resize";
        }
      }}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <canvas ref={canvas} className="block" aria-hidden="true" />
    </div>
  );
}
