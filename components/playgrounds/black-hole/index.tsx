"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useLocale, useTranslations } from "next-intl";
import { usePlaygroundState } from "@/app/[locale]/play/_components/use-playground-state";
import { PanelHint, usePanelOpen } from "@/components/playgrounds/_panel";
import { PlaygroundLoading } from "@/components/playgrounds/_panel/playground-loading";
import { useTheme } from "@/lib/theme";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import {
  AdaptiveResolution,
  CameraRig,
  FOV,
  HOLE_THEME,
  LensQuad,
  MAX_ELEVATION,
  ParticleLayer,
  addParticle,
  createStore,
  type HoleClock,
  type HoleFlags,
  type HoleInput,
  type HoleView,
  type ParticleStore,
} from "./black-hole-scene";
import {
  circularParticle,
  classify,
  clockRate,
  launchParticle,
  localSpeed,
  radius,
  type OrbitKind,
  type Particle,
  type Vec3,
} from "./physics";
import { setPotentialMarker } from "./potential-diagram";
import { PRESETS, type PresetId } from "./presets";
import { blackHoleSchema, type BlackHoleState } from "./schema";
import { pickDisk, planePoint, predictPath, throwVelocity } from "./throw";
import { Controls, type DragMode } from "./controls";
import { SidePanel, type FollowedInfo } from "./side-panel";

const INFO_OPEN_KEY = "play.blackHole.infoOpen";
/** If WebGL never draws, the loader still has to go. */
const LOADER_TIMEOUT_MS = 8000;
/** Default view: just above the disk plane, where lensing is most striking. */
const DEFAULT_VIEW: HoleInput = { yaw: 0.4, elevation: 0.17, zoom: 1 };
/** Pointer travel (px) before a press counts as a drag rather than a tap. */
const TAP_SLOP = 6;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const degToRad = (deg: number) => (deg * Math.PI) / 180;

/** Reports once, on the frame after the first one was drawn. */
function FirstFrame({ onDrawn }: { onDrawn: () => void }) {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 2) onDrawn();
  });
  return null;
}

interface Press {
  x: number;
  y: number;
  dragging: boolean;
  /** Where a throw starts on the disk, in throw mode. */
  throwFrom: Vec3 | null;
  throwBeta: Vec3 | null;
}

export function BlackHolePlayground() {
  const [state, setState, resetUrlState] = usePlaygroundState(blackHoleSchema, "blob");
  const t = useTranslations("play.black-hole");
  const locale = useLocale();
  const reduced = useReducedMotion();
  const theme = useTheme();
  const preset = PRESETS[state.preset];

  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setDrawn(true), LOADER_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, []);
  const [isPlaying, setIsPlaying] = useState(true);
  // With reduced motion the scene starts still; pressing play is an explicit choice.
  useEffect(() => {
    if (reduced) setIsPlaying(false);
  }, [reduced]);
  const [dragMode, setDragMode] = useState<DragMode>("turn");
  const [followed, setFollowed] = useState<FollowedInfo | null>(null);
  const [infoOpen, changeInfoOpen] = usePanelOpen(INFO_OPEN_KEY);

  const clock = useRef<HoleClock>({ age: 0, sim: 0, rate: state.rate, playing: true, reduced: false });
  clock.current.rate = state.rate;
  clock.current.playing = isPlaying;
  clock.current.reduced = reduced;
  const input = useRef<HoleInput>({ ...DEFAULT_VIEW });
  const view = useRef<HoleView>({ cam: [0, 0, 30], right: [1, 0, 0], up: [0, 1, 0], forward: [0, 0, -1], tanHalf: 0.29, aspect: 1 });
  const store = useRef<ParticleStore>(createStore());

  const host = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef(0);
  const press = useRef<Press | null>(null);

  const live = {
    radius: useRef<HTMLSpanElement>(null),
    speed: useRef<HTMLSpanElement>(null),
    clock: useRef<HTMLSpanElement>(null),
    status: useRef<HTMLSpanElement>(null),
    marker: useRef<SVGCircleElement>(null),
  };

  const flags: HoleFlags = {
    lensing: state.lensing,
    doppler: state.doppler,
    redshift: state.redshift,
    guides: state.guides,
    skyGrid: state.skyGrid,
    diskOuter: preset.diskOuter,
  };

  const nf2 = useMemo(() => new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), [locale]);
  const nf0 = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }), [locale]);
  const statusText = useMemo<Record<OrbitKind, string>>(
    () => ({
      bound: t("status.bound"),
      plunge: t("status.plunge"),
      escape: t("status.escape"),
      captured: t("status.captured"),
    }),
    [t],
  );
  const clockText = useMemo(() => t("live.clockValue", { percent: "{percent}" }), [t]);

  const frame = useRef(0);
  function onTelemetry(p: Particle | null) {
    if (!p) return;
    frame.current += 1;
    if (p.alive && frame.current % 3 !== 0) return;
    const r = radius(p);
    if (live.radius.current) live.radius.current.textContent = nf2.format(r);
    if (live.speed.current) live.speed.current.textContent = nf2.format(localSpeed(p));
    if (live.clock.current) {
      live.clock.current.textContent = clockText.replace("{percent}", nf0.format(clockRate(p) * 100));
    }
    if (live.status.current) live.status.current.textContent = statusText[classify(p)];
    if (live.marker.current) {
      if (p.alive) setPotentialMarker(live.marker.current, r);
      else live.marker.current.setAttribute("cx", "-20");
    }
  }

  function follow(p: Particle) {
    addParticle(store.current, p);
    setFollowed({ id: p.id, E: p.E, L: p.L });
  }

  function dropCircular(at: Vec3) {
    follow(circularParticle(store.current.nextId++, at));
  }

  function clearParticles() {
    const s = store.current;
    s.list = [];
    s.trails.clear();
    s.ghost = null;
    s.selected = null;
    setFollowed(null);
  }

  function update(next: Partial<BlackHoleState>) {
    setState({ ...state, ...next });
  }

  function ndc(event: { clientX: number; clientY: number }) {
    const rect = host.current!.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
      y: -(((event.clientY - rect.top) / rect.height) * 2 - 1),
    };
  }

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      let multiplier = 1;
      if (event.deltaMode === 1) multiplier = 16;
      else if (event.deltaMode === 2) multiplier = element.clientHeight;
      const delta = clamp(event.deltaY * multiplier, -600, 600);
      // The rig clamps zoom to what the current view allows.
      input.current.zoom *= Math.exp(-delta * 0.0025);
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, []);

  function pointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = Math.hypot(a.x - b.x, a.y - b.y);
      press.current = null;
      store.current.ghost = null;
      return;
    }
    const at = ndc(event);
    const throwFrom = dragMode === "throw" ? pickDisk(view.current, at.x, at.y, state.lensing) : null;
    press.current = { x: event.clientX, y: event.clientY, dragging: false, throwFrom, throwBeta: null };
    event.currentTarget.style.cursor = throwFrom ? "crosshair" : "grabbing";
  }

  function pointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!pointers.current.has(event.pointerId)) return;
    const previous = pointers.current.get(event.pointerId)!;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const m = input.current;
    if (pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch.current > 0) m.zoom *= distance / pinch.current;
      pinch.current = distance;
      return;
    }
    const p = press.current;
    if (!p) return;
    if (!p.dragging && Math.hypot(event.clientX - p.x, event.clientY - p.y) > TAP_SLOP) p.dragging = true;
    if (!p.dragging) return;
    if (p.throwFrom) {
      const at = ndc(event);
      const end = pickDisk(view.current, at.x, at.y, state.lensing) ?? planePoint(view.current, at.x, at.y);
      if (!end) return;
      p.throwBeta = throwVelocity(p.throwFrom, end);
      store.current.ghost = predictPath(0, p.throwFrom, p.throwBeta);
      return;
    }
    const sensitivity = 0.005 / Math.sqrt(Math.max(1, m.zoom));
    m.yaw -= (event.clientX - previous.x) * sensitivity;
    m.elevation = clamp(m.elevation + (event.clientY - previous.y) * sensitivity, -MAX_ELEVATION, MAX_ELEVATION);
  }

  function pointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    const wasPinching = pointers.current.size >= 2;
    pointers.current.delete(event.pointerId);
    pinch.current = 0;
    const p = press.current;
    if (pointers.current.size) return;
    press.current = null;
    event.currentTarget.style.cursor = "";
    store.current.ghost = null;
    if (!p || wasPinching || event.type === "pointercancel") return;
    if (!p.dragging) {
      const at = ndc(event);
      const point = pickDisk(view.current, at.x, at.y, state.lensing);
      if (point) dropCircular(point);
      return;
    }
    if (p.throwFrom && p.throwBeta) {
      follow(launchParticle(store.current.nextId++, p.throwFrom, p.throwBeta));
    }
  }

  function resetView() {
    input.current.yaw = DEFAULT_VIEW.yaw;
    input.current.elevation = DEFAULT_VIEW.elevation;
    input.current.zoom = DEFAULT_VIEW.zoom;
  }

  return (
    <div className="absolute inset-0">
      {/* A rounded well inset like the page shell, in the scene's own colours. */}
      <div
        className="absolute inset-2 overflow-hidden rounded-[var(--radius-tray)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] md:inset-3"
        style={{ background: HOLE_THEME[theme].background }}
      >
        <div
          ref={host}
          role="application"
          aria-label={t("canvasLabel")}
          tabIndex={0}
          className="absolute inset-0 cursor-grab touch-none focus-visible:outline-none"
          style={dragMode === "throw" ? { cursor: "crosshair" } : undefined}
          onPointerDown={pointerDown}
          onPointerMove={pointerMove}
          onPointerUp={pointerUp}
          onPointerCancel={pointerUp}
          onKeyDown={(event) => {
            const m = input.current;
            const step = 0.12 / Math.sqrt(Math.max(1, m.zoom));
            switch (event.key) {
              case "ArrowLeft":
                m.yaw += step;
                break;
              case "ArrowRight":
                m.yaw -= step;
                break;
              case "ArrowUp":
                m.elevation = clamp(m.elevation + step, -MAX_ELEVATION, MAX_ELEVATION);
                break;
              case "ArrowDown":
                m.elevation = clamp(m.elevation - step, -MAX_ELEVATION, MAX_ELEVATION);
                break;
              case "+":
              case "=":
                m.zoom *= 1.3;
                break;
              case "-":
                m.zoom /= 1.3;
                break;
              case "Home":
                resetView();
                break;
              case "Enter": {
                // Drop a particle somewhere on the disk, for keyboard users.
                const r = 4 + Math.random() * (preset.diskOuter - 5);
                const angle = Math.random() * Math.PI * 2;
                dropCircular([r * Math.cos(angle), 0, r * Math.sin(angle)]);
                break;
              }
              default:
                return;
            }
            event.preventDefault();
          }}
        >
          <Canvas
            dpr={[0.75, 1.5]}
            camera={{ fov: FOV, near: 0.01, far: 500, position: [0, 5, 30] }}
            gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
          >
            <CameraRig clock={clock} input={input} view={view} diskOuter={preset.diskOuter} />
            <LensQuad theme={theme} flags={flags} clock={clock} view={view} />
            <ParticleLayer
              store={store}
              clock={clock}
              theme={theme}
              lensing={state.lensing}
              redshift={state.redshift}
              onTelemetry={onTelemetry}
            />
            <AdaptiveResolution max={1.5} />
            <FirstFrame onDrawn={() => setDrawn(true)} />
          </Canvas>
        </div>
        {/* Carries on from the page's loader, so it shows at once, no fade-in. */}
        <div
          aria-hidden={drawn}
          className="pointer-events-none absolute inset-0 transition-[opacity,visibility] duration-500 motion-reduce:transition-none [&_[role=status]]:animate-none [&_[role=status]]:opacity-100"
          style={{
            background: HOLE_THEME[theme].background,
            opacity: drawn ? 0 : 1,
            visibility: drawn ? "hidden" : "visible",
          }}
        >
          <PlaygroundLoading />
        </div>
      </div>

      <PanelHint items={[t(dragMode === "throw" ? "hintThrow" : "hintTurn"), t("hintZoom"), t("hintTap")]} />

      <SidePanel
        preset={state.preset}
        open={infoOpen}
        flags={{
          lensing: state.lensing,
          doppler: state.doppler,
          redshift: state.redshift,
          guides: state.guides,
          skyGrid: state.skyGrid,
        }}
        dragMode={dragMode}
        followed={followed}
        live={live}
        onOpenChange={changeInfoOpen}
        onChangePreset={(next: PresetId) => update({ preset: next })}
        onChangeFlags={update}
        onChangeDragMode={setDragMode}
        onEarthView={() => {
          input.current.elevation = degToRad(90 - preset.inclinationDeg);
        }}
      />

      <Controls
        state={state}
        isPlaying={isPlaying}
        hasParticles={followed !== null}
        onTogglePlay={() => setIsPlaying((playing) => !playing)}
        onReset={() => {
          clock.current.sim = 0;
          clearParticles();
          resetView();
          resetUrlState();
        }}
        onClear={clearParticles}
        onChange={update}
      />
    </div>
  );
}
