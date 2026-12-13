"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { Canvas } from "@react-three/fiber";
import { useLocale, useTranslations } from "next-intl";
import { usePlaygroundState } from "@/app/[locale]/play/_components/use-playground-state";
import { usePanelOpen } from "@/components/playgrounds/_panel";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { GLOBE, GlobeScene, type GlobeClock, type GlobeInput } from "./globe-scene";
import { MIN_ZOOM, wheelZoom } from "./globe-navigation";
import { OrbitLayer, type Telemetry } from "./orbit-layer";
import { spacecraftSchema } from "./schema";
import { Controls } from "./controls";
import { SidePanel } from "./side-panel";

const INFO_OPEN_KEY = "play.spacecraft.infoOpen";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function SpacecraftGlobePlayground() {
  const [state, setState, resetUrlState] = usePlaygroundState(spacecraftSchema, "blob");
  const t = useTranslations("play.spacecraft");
  const locale = useLocale();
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

  const [infoOpen, changeInfoOpen] = usePanelOpen(INFO_OPEN_KEY);

  const altitudeFormat = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }), [locale]);
  const speedFormat = useMemo(
    () => new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    [locale],
  );
  // Live figures change every frame, so they are written straight to the DOM.
  const onTelemetry = (telemetry: Telemetry) => {
    if (altitudeRef.current) altitudeRef.current.textContent = altitudeFormat.format(telemetry.altitudeKm);
    if (speedRef.current) speedRef.current.textContent = speedFormat.format(telemetry.speedKmS);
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

  return (
    <div className="absolute inset-0">
      {/* The globe is a dark space viewport in both themes: a rounded well
          inset like the page shell, so in light theme it reads as a window. */}
      <div
        className="absolute inset-2 overflow-hidden rounded-[var(--radius-tray)] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] md:inset-3"
        style={{ background: GLOBE.background }}
      >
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
      </div>

      <SidePanel
        craft={state.craft}
        trueScale={state.trueScale}
        open={infoOpen}
        onOpenChange={changeInfoOpen}
        onChangeCraft={(craft) => setState({ ...state, craft })}
        altitudeRef={altitudeRef}
        speedRef={speedRef}
      />

      <Controls
        state={state}
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying((playing) => !playing)}
        onReset={() => {
          clock.current.sim = 0;
          input.current.yaw = 0;
          input.current.pitch = 0;
          input.current.zoom = 1;
          resetUrlState();
        }}
        onChangeRate={(rate) => setState({ ...state, rate })}
        onChangeTrueScale={(trueScale) => setState({ ...state, trueScale })}
      />
    </div>
  );
}
