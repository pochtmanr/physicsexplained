"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { Canvas } from "@react-three/fiber";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePlaygroundState } from "@/app/[locale]/play/_components/use-playground-state";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { GLOBE, GlobeScene, type GlobeClock, type GlobeInput } from "./globe-scene";
import { MIN_ZOOM, wheelZoom } from "./globe-navigation";
import { OrbitLayer, type Telemetry } from "./orbit-layer";
import { MAX_RATE, MIN_RATE, spacecraftSchema } from "./schema";
import {
  SPACECRAFT,
  SPACECRAFT_IDS,
  periodSeconds,
  type SpacecraftId,
} from "./spacecraft";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function SpacecraftGlobePlayground() {
  const [state, setState, resetUrlState] = usePlaygroundState(spacecraftSchema, "blob");
  const t = useTranslations("play.spacecraft");
  const tControls = useTranslations("play.controls");
  const reduced = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  // With reduced motion the scene starts still; pressing play is an explicit choice.
  useEffect(() => {
    if (reduced) setIsPlaying(false);
  }, [reduced]);

  const clock = useRef<GlobeClock>({ time: 0, age: 0, sim: 0, rate: 600, playing: true, reduced: false, zoom: 1 });
  const input = useRef<GlobeInput>({ yaw: 0, pitch: 0, down: false, x: 0, y: 0, zoom: 1 });
  clock.current.rate = state.rate;
  clock.current.playing = isPlaying;
  clock.current.reduced = reduced;

  const host = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef(0);
  const altitudeRef = useRef<HTMLSpanElement>(null);
  const speedRef = useRef<HTMLSpanElement>(null);

  // Live figures change every frame, so they are written straight to the DOM.
  const onTelemetry = (telemetry: Telemetry) => {
    if (altitudeRef.current) altitudeRef.current.textContent = Math.round(telemetry.altitudeKm).toLocaleString("en-US");
    if (speedRef.current) speedRef.current.textContent = telemetry.speedKmS.toFixed(2);
  };

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const wheel = (event: WheelEvent) => {
      event.preventDefault();
      const multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1;
      input.current.zoom = wheelZoom(input.current.zoom, event.deltaY * multiplier, GLOBE.maxZoom);
    };
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, []);

  function pointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const m = input.current;
    m.down = true;
    m.x = event.clientX;
    m.y = event.clientY;
    if (pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = Math.hypot(a.x - b.x, a.y - b.y);
    }
    event.currentTarget.style.cursor = "grabbing";
  }
  function pointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const m = input.current;
    if (!m.down || !pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch.current > 0) m.zoom = clamp((m.zoom * distance) / pinch.current, MIN_ZOOM, GLOBE.maxZoom);
      pinch.current = distance;
      return;
    }
    const sensitivity = 0.005 / Math.pow(Math.max(1, clock.current.zoom), 0.75);
    m.yaw += (event.clientX - m.x) * sensitivity;
    m.pitch = clamp(m.pitch + (event.clientY - m.y) * sensitivity, -1.4, 1.4);
    m.x = event.clientX;
    m.y = event.clientY;
  }
  function pointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId);
    pinch.current = 0;
    const m = input.current;
    if (pointers.current.size) {
      const [remaining] = [...pointers.current.values()];
      m.x = remaining.x;
      m.y = remaining.y;
      return;
    }
    m.down = false;
    event.currentTarget.style.cursor = "grab";
  }

  const craft = SPACECRAFT[state.craft];
  const periodMin = periodSeconds(craft) / 60;
  const number = (value: number) => value.toLocaleString("en-US");

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: GLOBE.background }}>
      <div
        ref={host}
        role="application"
        aria-label={t("canvasLabel")}
        tabIndex={0}
        className="absolute inset-0 cursor-grab touch-none focus-visible:outline-none"
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerUp}
        onKeyDown={(event) => {
          const m = input.current;
          const step = 0.15 / Math.pow(Math.max(1, clock.current.zoom), 0.65);
          if (event.key === "ArrowLeft") m.yaw -= step;
          else if (event.key === "ArrowRight") m.yaw += step;
          else if (event.key === "ArrowUp") m.pitch = Math.max(-1.4, m.pitch - step);
          else if (event.key === "ArrowDown") m.pitch = Math.min(1.4, m.pitch + step);
          else if (event.key === "+" || event.key === "=") m.zoom = Math.min(GLOBE.maxZoom, m.zoom * 1.4);
          else if (event.key === "-") m.zoom = Math.max(MIN_ZOOM, m.zoom / 1.4);
          else if (event.key === "Home") {
            m.yaw = 0;
            m.pitch = 0;
            m.zoom = 1;
          } else return;
          event.preventDefault();
        }}
      >
        <Canvas
          dpr={[1, 2]}
          camera={{ fov: 30, near: 0.001, far: 60, position: [0, 0, 5.5] }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <GlobeScene clock={clock} input={input}>
            <OrbitLayer
              selected={state.craft}
              trueScale={state.trueScale}
              clock={clock}
              onTelemetry={onTelemetry}
            />
          </GlobeScene>
        </Canvas>
      </div>

      {/* Craft picker and facts */}
      <aside className="absolute top-16 start-3 z-40 flex max-h-[calc(100%-9.5rem)] w-[min(19rem,calc(100vw-1.5rem))] flex-col overflow-y-auto border border-[var(--color-fg-4)]/40 bg-[var(--color-bg-0)]/85 backdrop-blur-md">
        <div role="radiogroup" aria-label={t("pickCraft")} className="grid grid-cols-2 gap-px bg-[var(--color-fg-4)]/40">
          {SPACECRAFT_IDS.map((id: SpacecraftId) => {
            const active = id === state.craft;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setState({ ...state, craft: id })}
                className={`flex items-center gap-2 px-3 py-2.5 text-start font-mono text-xs uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-cyan)] ${
                  active
                    ? "bg-[var(--color-bg-0)] text-[var(--color-fg-0)]"
                    : "bg-[var(--color-bg-0)]/80 text-[var(--color-fg-2)] hover:text-[var(--color-fg-0)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full"
                  style={{ background: SPACECRAFT[id].color, opacity: active ? 1 : 0.55 }}
                />
                <span className="min-w-0">
                  <span className="block truncate">{t(`crafts.${id}.name`)}</span>
                  <span className="block text-[var(--color-fg-3)]">{SPACECRAFT[id].year}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="space-y-3 px-3 py-3">
          <p className="text-sm leading-relaxed text-[var(--color-fg-1)]">{t(`crafts.${state.craft}.story`)}</p>
          <dl className="grid grid-cols-2 gap-x-3 gap-y-2 font-mono text-xs">
            <div>
              <dt className="uppercase tracking-wider text-[var(--color-fg-3)]">{t("facts.orbit")}</dt>
              <dd className="text-[var(--color-fg-0)]" dir="ltr">
                {number(craft.perigeeKm)} × {number(craft.apogeeKm)} {t("units.km")}
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-wider text-[var(--color-fg-3)]">{t("facts.inclination")}</dt>
              <dd className="text-[var(--color-fg-0)]" dir="ltr">{craft.inclinationDeg.toFixed(1)}°</dd>
            </div>
            <div>
              <dt className="uppercase tracking-wider text-[var(--color-fg-3)]">{t("facts.period")}</dt>
              <dd className="text-[var(--color-fg-0)]" dir="ltr">
                {periodMin.toFixed(1)} {t("units.min")}
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-wider text-[var(--color-fg-3)]">{t("facts.altitude")}</dt>
              <dd className="text-[var(--color-fg-0)]" dir="ltr">
                <span ref={altitudeRef}>{number(craft.perigeeKm)}</span> {t("units.km")}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="uppercase tracking-wider text-[var(--color-fg-3)]">{t("facts.speed")}</dt>
              <dd className="text-[var(--color-fg-0)]" dir="ltr">
                <span ref={speedRef}>–</span> {t("units.kmPerS")}
              </dd>
            </div>
          </dl>
          <p className="text-xs leading-relaxed text-[var(--color-fg-2)]">
            {state.trueScale ? t("scaleNoteTrue") : t("scaleNoteExaggerated")}
          </p>
        </div>
      </aside>

      {/* Transport */}
      <div className="absolute bottom-4 left-1/2 z-40 flex max-w-[96vw] -translate-x-1/2 flex-wrap items-center justify-center gap-3 border border-[var(--color-fg-4)]/40 bg-[var(--color-bg-0)]/85 px-3 py-2 font-mono text-xs uppercase tracking-wider text-[var(--color-fg-1)] backdrop-blur-md">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsPlaying((playing) => !playing)}
          aria-label={isPlaying ? tControls("pause") : tControls("play")}
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            clock.current.sim = 0;
            input.current.yaw = 0;
            input.current.pitch = 0;
            input.current.zoom = 1;
            resetUrlState();
          }}
          aria-label={tControls("reset")}
        >
          <RotateCcw size={14} />
        </Button>
        <label className="flex items-center gap-2 border-s border-[var(--color-fg-4)]/40 ps-3">
          <span>{t("timeRate")}</span>
          <input
            type="range"
            className="scene-range w-28"
            min={MIN_RATE}
            max={MAX_RATE}
            step={60}
            value={state.rate}
            onChange={(event) => setState({ ...state, rate: Number(event.target.value) })}
          />
          <span className="w-14 text-[var(--color-fg-0)]" dir="ltr">×{number(state.rate)}</span>
        </label>
        <label className="flex cursor-pointer items-center gap-2 border-s border-[var(--color-fg-4)]/40 ps-3">
          <input
            type="checkbox"
            className="accent-[var(--color-cyan)]"
            checked={state.trueScale}
            onChange={(event) => setState({ ...state, trueScale: event.target.checked })}
          />
          <span>{t("trueScale")}</span>
        </label>
      </div>
    </div>
  );
}
