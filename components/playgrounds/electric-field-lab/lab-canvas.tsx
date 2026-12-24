"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { syncCanvas, useSceneTokens } from "@/components/physics/_shared/scene-tokens";
import type { LabClock } from "@/components/playgrounds/motion-lab/clock";
import {
  drawCutGraphs,
  drawEnergyGraph,
  drawField,
  drawInstruments,
  drawParticle,
  fieldPicture,
  graphBoxes,
  handleAt,
  labLayout,
  shareAt,
  toPixel,
  toWorld,
  type CanvasLabels,
  type Handle,
  type RunPicture,
} from "./draw";
import type { Sources } from "./physics";
import { chargeIndex, type ElectricFieldLabState, type Thing } from "./schema";

/** Seconds a run takes on the screen, whatever it takes in the lab. */
export const RUN_SECONDS = 8;

/** How near a finger and a mouse have to come to a thing to take hold of it, px. */
const REACH = { touch: 26, mouse: 16 };

export const thingOf = (handle: Handle): Thing =>
  handle.kind === "charge" ? `c${handle.index}`
  : handle.kind === "radius" ? "ring"
  : handle.kind === "heading" ? "start"
  : handle.kind;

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

/** What is held, and the finger that holds it: a second finger changes nothing. */
type Drag = { pointer: number } & ({ kind: "graph" } | { kind: "handle"; handle: Handle; dx: number; dy: number });

export function LabCanvas({
  state,
  sources,
  run,
  thing,
  clock,
  playing,
  labels,
  pace,
  ariaLabel,
  onGrab,
  onMove,
  onDrop,
  onEnd,
  onScrub,
}: {
  state: ElectricFieldLabState;
  sources: Sources;
  /** Present when the test particle is on. */
  run: RunPicture | null;
  /** The chosen thing, marked on the picture. */
  thing: Thing | null;
  clock: LabClock;
  playing: boolean;
  labels: CanvasLabels;
  /** How much the run is slowed. */
  pace: string;
  ariaLabel: string;
  onGrab: (thing: Thing) => void;
  /** The handle is now at this place of the plane, in length units. */
  onMove: (handle: Handle, x: number, y: number) => void;
  onDrop: () => void;
  onEnd: () => void;
  /** The reader took hold of the time cursor. */
  onScrub: (share: number) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useRef<{ canvas: HTMLCanvasElement; key: unknown[] } | null>(null);
  const drag = useRef<Drag | null>(null);
  /** The place on the cut the reader points at. */
  const cutShare = useRef<number | null>(null);
  const tokens = useSceneTokens();
  const { width, height } = useBoxSize(host);

  const graphs = run !== null || (state.mode === "charges" && state.cut);
  const layout = useMemo(() => labLayout(width, height, tokens.scale, graphs), [width, height, tokens.scale, graphs]);
  const { scale, charges, plane, lines, levels, map, step } = state;
  const picture = useMemo(
    () => fieldPicture(state, sources, layout.view),
    // Only what the picture is made of: probes and the particle do not change it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sources, scale, lines, levels, map, step, layout],
  );
  const selected = chargeIndex(thing);
  // Names of equipotentials keep clear of the probes and the start, so those count too.
  const fixed = state.mode === "path" ? state.start : state.probes ? state.a : null;
  const other = state.mode === "charges" && state.probes ? state.b : null;
  const stillKey = [picture, charges, plane, state.arrows, state.mode, fixed, other, selected, labels, pace, tokens, layout];

  // Everything a frame needs, read through a ref so the loop never restarts on a change.
  const latest = useRef({ state, sources, run, tokens, width, height, labels, pace, layout, picture, selected, stillKey, onEnd });
  latest.current = { state, sources, run, tokens, width, height, labels, pace, layout, picture, selected, stillKey, onEnd };

  function paint() {
    const now = latest.current;
    const { width: W, height: H, tokens: tk, layout: l, state: st, labels: lb } = now;
    const el = canvas.current;
    if (!el || W < 120 || H < 120) return;
    const old = still.current;
    if (!old || old.key.some((part, i) => part !== now.stillKey[i])) {
      const layer = old?.canvas ?? document.createElement("canvas");
      const own = syncCanvas(layer, W, H);
      if (!own) return;
      drawField(own, tk, W, H, l, now.picture, st, lb, now.selected, now.pace);
      still.current = { canvas: layer, key: now.stillKey };
    }
    const ctx = syncCanvas(el, W, H);
    if (!ctx) return;
    ctx.drawImage(still.current!.canvas, 0, 0, W, H);
    if (now.run) {
      drawParticle(ctx, tk, l, now.run, now.sources, st, lb, clock.share);
      if (l.graph) drawEnergyGraph(ctx, tk, W, H, l.graph, now.run, st, lb, clock.share);
    } else {
      drawInstruments(ctx, tk, l, now.sources, st, cutShare.current);
      if (l.graph) drawCutGraphs(ctx, tk, W, H, l.graph, st, now.sources, lb, cutShare.current);
    }
  }

  const moving = playing && run !== null;

  // Redraw on every change, and when the cursor is moved while still.
  useEffect(() => {
    if (!moving) paint();
  });
  useEffect(() => {
    if (moving) return;
    return clock.subscribe(paint);
    // paint reads everything through refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moving, clock]);

  useEffect(() => {
    if (!moving) return;
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const still = !latest.current.run?.run.duration;
      const ended = now >= clock.holdUntil && clock.advance(dt, still ? 0 : RUN_SECONDS);
      paint();
      if (ended) latest.current.onEnd();
      else raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moving, clock]);

  function spot(event: PointerEvent) {
    const box = host.current!.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  }

  /** The share of the graphs under the pointer. */
  function onGraph(p: { x: number; y: number }, slack: number): number | null {
    if (!layout.graph) return null;
    return shareAt(graphBoxes(layout.graph, tokens.scale, run ? 1 : 2), p.x, p.y, slack);
  }

  const find = (p: { x: number; y: number }, touch: boolean) =>
    handleAt(layout, state, tokens.scale, p.x, p.y, (touch ? REACH.touch : REACH.mouse) * tokens.scale);

  function pointAt(share: number) {
    if (run) onScrub(share);
    else {
      cutShare.current = share;
      paint();
    }
  }

  function down(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (drag.current) return;
    const p = spot(event);
    const share = onGraph(p, 8);
    const handle = share === null ? find(p, event.pointerType === "touch") : null;
    if (share === null && !handle) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    if (share !== null) {
      drag.current = { pointer: event.pointerId, kind: "graph" };
      pointAt(share);
      return;
    }
    // A thing keeps its distance from the finger, so it does not jump when taken.
    const at =
      handle!.kind === "charge" ? toPixel(layout, state.charges[handle!.index])
      : handle!.kind === "radius" || handle!.kind === "heading" ? p
      : toPixel(layout, state[handle!.kind]);
    drag.current = { pointer: event.pointerId, kind: "handle", handle: handle!, dx: at.x - p.x, dy: at.y - p.y };
    onGrab(thingOf(handle!));
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const p = spot(event);
    const held = drag.current;
    if (held && held.pointer !== event.pointerId) return;
    if (held?.kind === "graph") {
      const share = onGraph(p, 1e5);
      if (share !== null) pointAt(share);
    } else if (held) {
      const at = toWorld(layout, p.x + held.dx, p.y + held.dy);
      onMove(held.handle, at.x, at.y);
    } else if (event.pointerType === "mouse") {
      event.currentTarget.style.cursor = onGraph(p, 8) !== null ? "ew-resize" : find(p, false) ? "grab" : "";
    }
  }

  function up(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointer !== event.pointerId) return;
    if (drag.current?.kind === "handle") onDrop();
    drag.current = null;
  }

  return (
    <div
      ref={host}
      dir="ltr"
      className="absolute inset-0"
      role="img"
      aria-label={ariaLabel}
      style={{ touchAction: "none" }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
    >
      <canvas ref={canvas} className="block" aria-hidden="true" />
    </div>
  );
}
