"use client";
import { useEffect, useRef } from "react";
import { useAnimationFrame } from "@/lib/animation/use-animation-frame";
import { useThemeColors } from "@/lib/hooks/use-theme-colors";
import { useTheme } from "@/lib/theme";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import type { Body } from "@/lib/physics/n-body";
import { advanceSimulation, SIM_DT } from "@/lib/physics/advance";
import { MAX_BODIES, type ImpactEvent } from "@/lib/physics/collisions";
import { addImpact, clearEffects, createEffects, updateEffects } from "./effects";
import { bodiesSignature, shouldAdopt } from "./live-sync";
import { attachGestures, type GestureCallbacks } from "./gestures";
import { normalizeWheelDelta } from "./wheel";
import {
  clampScale,
  defaultCamera,
  screenToWorld,
  zoomTowardScreenPoint,
  type Camera,
} from "./camera";
import { hitTest } from "./hit-test";
import { colorPalette } from "./palette";
import {
  appendTrails,
  clearTrails,
  createTrailBuffers,
  pruneOrphans,
} from "./trails";
import {
  drawBackground,
  drawBodies,
  drawDebugHud,
  drawDragArrow,
  drawEffects,
  drawHoverGhost,
  drawLabels,
  drawPredictiveTraces,
  drawSlingshot,
  drawTrails,
  prepareCanvas,
  type DragArrow,
  type HoverGhost,
  type PlaceAim,
} from "./draw";

interface Props {
  bodies: Body[];
  /**
   * Called for ANY user-driven change to the body list (place, remove,
   * drag-to-set-velocity, merge). The parent uses this as the single source
   * of truth — it both updates `state.bodies` and atomically promotes the
   * preset to "custom" in one setState.
   */
  onBodiesChange: (b: Body[]) => void;
  trails: boolean;
  speed: number;
  isPlaying: boolean;
  /** Mass used when the user adds a new body via tap */
  placeMass: number;
  /** Bumped by the parent to force a full trails rewind / camera recenter. */
  resetKey: number;
  /** Initial px-per-world-unit; applied on mount and every resetKey bump. */
  initialScale?: number;
  /** Per-body-id label/color overrides, already translated by the parent. */
  bodyMeta?: Record<string, { label?: string; color?: string }>;
  /** Collisions and break-ups, as they happen. */
  onImpacts?: (events: ImpactEvent[]) => void;
  /** The live bodies, several times a second, for the readouts. */
  onTelemetry?: (bodies: Body[]) => void;
}

const TELEMETRY_INTERVAL_S = 0.12;
/**
 * Amplification for drag gestures: launching a new body and flinging an
 * existing one. The gestures module emits a small px→px/s scaling (`0.02`),
 * far too weak to notice on its own. For a satisfying "fling" launch we multiply that by this
 * factor — at the default camera scale (80 px/unit) a 150 px drag now yields
 * ~5.6 world u/s, comfortably below the solar-mini orbital velocity (~8 u/s)
 * so a typical drag tends to fall into orbit rather than ejecting.
 */
const LAUNCH_BOOST = 200;
/** Forward sim time used for the predictive-orbit overlay when paused. */
const PREDICTION_SECONDS = 5;

export function NBodyCanvas({
  bodies,
  onBodiesChange,
  trails,
  speed,
  isPlaying,
  placeMass,
  resetKey,
  initialScale,
  bodyMeta,
  onImpacts,
  onTelemetry,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const colors = useThemeColors();
  // The four extra body hues have a darker set for the light canvas.
  const isLight = useTheme() === "light";
  const reducedMotion = useReducedMotion();

  // ── Refs first so the effects below can read them without TDZ surprises ──
  const bodiesRef = useRef<Body[]>(bodies);
  const trailsRef = useRef(createTrailBuffers());
  const camRef = useRef<Camera>(defaultCamera());
  const dragRef = useRef<DragArrow | null>(null);
  const hoverRef = useRef<HoverGhost | null>(null);
  const placeAimRef = useRef<PlaceAim | null>(null);
  const placeMassRef = useRef(placeMass);
  const onBodiesChangeRef = useRef(onBodiesChange);
  const accumulatorRef = useRef(0);
  const effectsRef = useRef(createEffects());
  const telemetryAgeRef = useRef(TELEMETRY_INTERVAL_S);
  /** Id of the body under the finger; indices shift when bodies collide. */
  const heldIdRef = useRef<string | null>(null);
  /** Body lists this canvas sent to React since the last reset. */
  const reportedRef = useRef(new Set<string>());

  /** Make `next` the live list and tell React, which also updates the URL. */
  function commit(next: Body[]) {
    bodiesRef.current = next;
    reportedRef.current.add(bodiesSignature(next));
    onBodiesChangeRef.current(next);
  }

  function removeBody(id: string) {
    trailsRef.current.delete(id);
    commit(bodiesRef.current.filter((b) => b.id !== id));
  }

  /** Add a body, dropping the oldest ones past the cap. */
  function addBody(x: number, y: number, vx: number, vy: number) {
    const id = `u${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
    const next = [...bodiesRef.current, { id, mass: placeMassRef.current, x, y, vx, vy }];
    const excess = Math.max(0, next.length - MAX_BODIES);
    for (const dropped of next.slice(0, excess)) trailsRef.current.delete(dropped.id);
    commit(next.slice(excess));
  }

  // ?debug=1 HUD. Read once on mount: usePlaygroundState's router.replace()
  // rewrites the query string with only the ?s= blob, so live URL reads would
  // lose the flag after the first state write.
  const debugRef = useRef(false);
  useEffect(() => {
    debugRef.current =
      new URLSearchParams(window.location.search).get("debug") === "1";
  }, []);
  const hudRef = useRef({
    windowStart: 0,
    frames: 0,
    simSeconds: 0,
    fps: 0,
    simRate: 0,
  });

  // ── Ref ←→ prop sync ──
  // Only re-pull `bodies` into the live ref when the id set is new to us
  // (URL back-nav). Anything else would overwrite the freshly-stepped
  // simulation with a stale React snapshot; see `shouldAdopt`.
  const incomingSig = bodiesSignature(bodies);
  useEffect(() => {
    const live = bodiesSignature(bodiesRef.current);
    if (shouldAdopt(incomingSig, live, reportedRef.current)) bodiesRef.current = bodies;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [incomingSig]);

  useEffect(() => {
    placeMassRef.current = placeMass;
  }, [placeMass]);

  // `onBodiesChange` is a fresh function every parent render. Holding it in a
  // ref lets the gesture / mouse effects mount once instead of tearing down
  // and rebinding on every render (which would, e.g., kill an in-flight
  // long-press timer).
  useEffect(() => {
    onBodiesChangeRef.current = onBodiesChange;
  }, [onBodiesChange]);

  // Prune orphan trail entries (bodies replaced from outside).
  useEffect(() => {
    pruneOrphans(trailsRef.current, new Set(bodiesRef.current.map((b) => b.id)));
    // `incomingSig` encodes the id set (string).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [incomingSig]);

  // Hard reset: rewind the live simulation back to the canonical starting
  // frame, drop trails, recenter camera, abort any in-flight gesture state.
  useEffect(() => {
    clearTrails(trailsRef.current);
    clearEffects(effectsRef.current);
    reportedRef.current.clear();
    heldIdRef.current = null;
    camRef.current = defaultCamera();
    if (initialScale) camRef.current.scale = clampScale(initialScale);
    bodiesRef.current = bodies.map((b) => ({ ...b }));
    accumulatorRef.current = 0;
    dragRef.current = null;
    placeAimRef.current = null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  // ── Coordinate helpers ──
  function viewport(): { w: number; h: number } | null {
    const cv = canvasRef.current;
    if (!cv) return null;
    return { w: cv.clientWidth, h: cv.clientHeight };
  }

  function hit(x: number, y: number): number {
    const vp = viewport();
    if (!vp) return -1;
    return hitTest(bodiesRef.current, camRef.current, vp.w, vp.h, x, y);
  }

  function toWorld(x: number, y: number): { x: number; y: number } {
    const vp = viewport();
    if (!vp) return { x: 0, y: 0 };
    return screenToWorld(camRef.current, vp.w, vp.h, x, y);
  }

  // ── Mouse-only desktop affordances: contextmenu = remove, wheel = zoom,
  //    mousemove = ghost-preview position ──
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    function onContextMenu(e: MouseEvent) {
      e.preventDefault();
      const r = el!.getBoundingClientRect();
      const idx = hit(e.clientX - r.left, e.clientY - r.top);
      if (idx < 0) return;
      removeBody(bodiesRef.current[idx]!.id);
    }

    function onWheel(e: WheelEvent) {
      e.preventDefault();
      const r = el!.getBoundingClientRect();
      const cx = e.clientX - r.left;
      const cy = e.clientY - r.top;
      const vp = viewport();
      if (!vp) return;
      const px = normalizeWheelDelta(e.deltaY, e.deltaMode, vp.h);
      const factor = Math.exp(-px * 0.0015);
      zoomTowardScreenPoint(camRef.current, vp.w, vp.h, cx, cy, factor);
    }

    function onMouseMove(e: MouseEvent) {
      const r = el!.getBoundingClientRect();
      hoverRef.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    }
    function onMouseLeave() {
      hoverRef.current = null;
    }

    // ── Desktop pan: middle-button drag, or hold Space + left-drag ──
    let spaceHeld = false;
    let panning = false;
    let lastX = 0;
    let lastY = 0;

    function onKeyDown(e: KeyboardEvent) {
      if (e.code !== "Space" || e.repeat) return;
      const target = e.target as HTMLElement | null;
      // Don't hijack Space from form controls (play button, preset select…).
      if (target && /^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(target.tagName))
        return;
      spaceHeld = true;
      el!.style.cursor = "grab";
      e.preventDefault(); // stop page scroll
    }
    function onKeyUp(e: KeyboardEvent) {
      if (e.code !== "Space") return;
      spaceHeld = false;
      if (!panning) el!.style.cursor = "";
    }

    function onPanMove(e: PointerEvent) {
      const cam = camRef.current;
      cam.panX -= (e.clientX - lastX) / cam.scale;
      cam.panY -= (e.clientY - lastY) / cam.scale;
      lastX = e.clientX;
      lastY = e.clientY;
    }
    function onPanEnd() {
      panning = false;
      el!.style.cursor = spaceHeld ? "grab" : "";
      window.removeEventListener("pointermove", onPanMove);
      window.removeEventListener("pointerup", onPanEnd);
    }
    // Capture phase: runs before attachGestures' bubble listeners, so
    // stopPropagation() keeps pan drags out of the slingshot/tap machinery.
    function onPointerDownCapture(e: PointerEvent) {
      const isPan = e.button === 1 || (e.button === 0 && spaceHeld);
      if (!isPan) return;
      e.preventDefault();
      e.stopPropagation();
      panning = true;
      lastX = e.clientX;
      lastY = e.clientY;
      el!.style.cursor = "grabbing";
      window.addEventListener("pointermove", onPanMove);
      window.addEventListener("pointerup", onPanEnd);
    }
    // Windows middle-click autoscroll fires on mousedown — suppress it too.
    function onMouseDown(e: MouseEvent) {
      if (e.button === 1) e.preventDefault();
    }

    el.addEventListener("contextmenu", onContextMenu);
    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("mousemove", onMouseMove);
    el.addEventListener("mouseleave", onMouseLeave);
    el.addEventListener("pointerdown", onPointerDownCapture, { capture: true });
    el.addEventListener("mousedown", onMouseDown);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      el.removeEventListener("contextmenu", onContextMenu);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("mousemove", onMouseMove);
      el.removeEventListener("mouseleave", onMouseLeave);
      el.removeEventListener("pointerdown", onPointerDownCapture, {
        capture: true,
      });
      el.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("pointermove", onPanMove);
      window.removeEventListener("pointerup", onPanEnd);
    };
    // Mount-once on purpose — handlers read state via refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Pointer / multitouch gestures ──
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const cb: GestureCallbacks = {
      onTap: (x, y) => {
        const world = toWorld(x, y);
        addBody(world.x, world.y, 0, 0);
      },
      onBodyDown: (index) => {
        heldIdRef.current = bodiesRef.current[index]?.id ?? null;
      },
      onBodyDrag: (_index, x, y) => {
        const id = heldIdRef.current;
        dragRef.current = id ? { id, toX: x, toY: y } : null;
      },
      onBodyUp: (_index, dragVx, dragVy) => {
        const id = heldIdRef.current;
        heldIdRef.current = null;
        dragRef.current = null;
        if (dragVx === 0 && dragVy === 0) return;
        // The body may be gone: merged, removed or reset mid-drag.
        if (!bodiesRef.current.some((b) => b.id === id)) return;
        const k = LAUNCH_BOOST / camRef.current.scale;
        commit(
          bodiesRef.current.map((b) =>
            b.id === id ? { ...b, vx: dragVx * k, vy: dragVy * k } : b,
          ),
        );
      },
      onPinch: (ratio) => {
        // ratio is per-frame relative; multiply the live scale so wheel-zoom
        // and pinch-zoom compose instead of fighting.
        camRef.current.scale = clampScale(camRef.current.scale * ratio);
      },
      onPan: (dx, dy) => {
        const cam = camRef.current;
        cam.panX -= dx / cam.scale;
        cam.panY -= dy / cam.scale;
      },
      onLongPress: () => {
        const id = heldIdRef.current;
        heldIdRef.current = null;
        if (id && bodiesRef.current.some((b) => b.id === id)) removeBody(id);
      },
      onPlaceDrag: (downX, downY, curX, curY) => {
        placeAimRef.current = { downX, downY, curX, curY };
      },
      onPlaceUp: (downX, downY, dragVx, dragVy) => {
        placeAimRef.current = null;
        const world = toWorld(downX, downY);
        // Slingshot semantics: pull back, body launches forward. Angry Birds.
        const k = -LAUNCH_BOOST / camRef.current.scale;
        addBody(world.x, world.y, dragVx * k, dragVy * k);
      },
      onPlaceCancel: () => {
        placeAimRef.current = null;
      },
    };

    return attachGestures(el, { hit }, cb);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── rAF render + simulation loop ──
  useAnimationFrame({
    elementRef: containerRef,
    onFrame: (t, dt) => {
      const ctx = prepareCanvas(canvasRef.current);
      if (!ctx) return;
      const cv = canvasRef.current!;
      const width = cv.clientWidth;
      const height = cv.clientHeight;

      // Step physics and collisions in fixed SIM_DT steps — identical trajectories on every machine by construction.
      let stepsThisFrame = 0;
      if (isPlaying && !reducedMotion) {
        const r = advanceSimulation(
          bodiesRef.current,
          accumulatorRef.current,
          dt,
          speed,
        );
        bodiesRef.current = r.bodies;
        accumulatorRef.current = r.accumulator;
        stepsThisFrame = r.steps;
        const fx = effectsRef.current;
        for (const event of r.events) {
          addImpact(fx, event);
          for (const id of event.removedIds) trailsRef.current.delete(id);
        }
        updateEffects(fx, r.bodies, dt, r.steps * SIM_DT);
        // Surface the new list to React so URL state and readouts follow.
        if (r.events.length > 0) {
          if (r.events.some((e) => e.kind !== "graze")) commit(r.bodies);
          onImpacts?.(r.events);
        }
      } else if (reducedMotion) {
        clearEffects(effectsRef.current);
      }

      telemetryAgeRef.current += dt;
      if (telemetryAgeRef.current >= TELEMETRY_INTERVAL_S) {
        telemetryAgeRef.current = 0;
        onTelemetry?.(bodiesRef.current);
      }

      // Trails: append latest position once per frame.
      if (trails) {
        appendTrails(trailsRef.current, bodiesRef.current, dt);
      } else {
        clearTrails(trailsRef.current);
      }

      const palette = colorPalette(colors, isLight);
      const d = {
        ctx,
        width,
        height,
        cam: camRef.current,
        colors,
        palette,
        bodyMeta,
      };

      drawBackground(d);

      if (trails) drawTrails(d, trailsRef.current);

      // Pause-only predictive trace: when frozen the live trail can't show
      // future motion, so a forward-integrated dashed line answers
      // "is this orbit closed?" at a glance.
      if (!isPlaying && !reducedMotion) {
        drawPredictiveTraces(d, bodiesRef.current, PREDICTION_SECONDS);
      }

      drawBodies(d, bodiesRef.current);
      drawEffects(d, effectsRef.current, bodiesRef.current, isLight);
      drawLabels(d, bodiesRef.current);

      if (dragRef.current) drawDragArrow(d, bodiesRef.current, dragRef.current);

      const aim = placeAimRef.current;
      if (aim) {
        drawSlingshot(d, aim, placeMass);
      } else {
        const hover = hoverRef.current;
        if (hover && hit(hover.x, hover.y) === -1 && !dragRef.current) {
          drawHoverGhost(d, hover, placeMass);
        }
      }

      if (debugRef.current) {
        const hud = hudRef.current;
        hud.frames++;
        hud.simSeconds += stepsThisFrame * SIM_DT;
        const w = t - hud.windowStart;
        if (w >= 0.5) {
          hud.fps = hud.frames / w;
          hud.simRate = hud.simSeconds / w;
          hud.frames = 0;
          hud.simSeconds = 0;
          hud.windowStart = t;
        }
        drawDebugHud(d, {
          fps: hud.fps,
          dtMs: dt * 1000,
          dpr: window.devicePixelRatio || 1, // raw, uncapped — the diagnostic
          simRate: hud.simRate,
          bodyCount: bodiesRef.current.length,
          accumulator: accumulatorRef.current,
        });
      }
    },
  });

  return (
    <div ref={containerRef} className="absolute inset-0">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
