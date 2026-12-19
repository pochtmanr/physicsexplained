"use client";

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { syncCanvas, useSceneTokens } from "@/components/physics/_shared/scene-tokens";
import {
  drawBlackbody,
  drawPhotocell,
  drawSpectrum,
  hydrogenArrowXs,
  linesInRange,
  spectrumLayout,
  xOfNmOn,
  type BlackbodyLabels,
  type Photon,
  type PhotocellLabels,
  type SpectrumLabels,
} from "./draw";
import { LAMPS } from "./lines";
import {
  labMetal,
  launchSpeed,
  photocellReadings,
  reachOf,
  stepElectron,
  type GapElectron,
} from "./physics";
import type { QuantumLightLabState } from "./schema";

export interface CanvasLabels {
  blackbody: BlackbodyLabels;
  photocell: PhotocellLabels;
  spectrum: SpectrumLabels;
}

/** Photons a second at full intensity for 3 eV light; fewer, more energetic photons for bluer light. */
const PHOTONS_PER_SECOND_AT_3EV = 26;
/** Seconds a photon takes from the lamp to the cathode, as drawn. */
const PHOTON_FLIGHT_S = 0.7;
const MAX_ELECTRONS = 240;
/** Distance (px) within which a tap picks a line. */
const PICK_SLOP = 14;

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

/** Same pseudo-random sequence every time, so a still frame does not jump about. */
function seeded(seed: number) {
  let x = seed;
  return () => {
    x = (x * 16807) % 2147483647;
    return (x - 1) / 2147483646;
  };
}

export function LabCanvas({
  state,
  peakNm,
  playing,
  reduced,
  labels,
  ariaLabel,
  onSelectLine,
}: {
  state: QuantumLightLabState;
  peakNm: number;
  playing: boolean;
  reduced: boolean;
  labels: CanvasLabels;
  ariaLabel: string;
  onSelectLine: (index: number) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useBoxSize(host);

  const photons = useRef<Photon[]>([]);
  const electrons = useRef<GapElectron[]>([]);
  const clock = useRef({ phase: 0, spawn: 0, flash: 0, rand: seeded(7) });

  // Everything a frame needs, read through a ref so the loop never restarts on a change.
  const latest = useRef({ state, peakNm, tokens, width, height, labels });
  latest.current = { state, peakNm, tokens, width, height, labels };

  const animate = state.mode === "photocell" && playing && !reduced;

  function paint() {
    const { state: st, tokens: tk, width: W, height: H, labels: lb, peakNm: pk } = latest.current;
    const el = canvas.current;
    if (!el || W < 10 || H < 10) return;
    const ctx = syncCanvas(el, W, H);
    if (!ctx) return;
    ctx.fillStyle = tk.bg;
    ctx.fillRect(0, 0, W, H);
    if (st.mode === "blackbody") {
      drawBlackbody(ctx, tk, W, H, { T: st.temperature, rayleighJeans: st.rayleighJeans, peakNm: pk, labels: lb.blackbody });
    } else if (st.mode === "photocell") {
      const metal = labMetal(st.metal);
      const r = photocellReadings(st.wavelength, st.intensity, metal, st.voltage);
      let ph = photons.current;
      let el2 = electrons.current;
      if (!animate && ph.length === 0 && el2.length === 0) {
        // A still picture: photons along the beam and electrons spread over their reach.
        const still = stillScene(st, r.kMaxEv, r.aboveThreshold);
        ph = still.photons;
        el2 = still.electrons;
      }
      drawPhotocell(ctx, tk, W, H, {
        lambdaNm: st.wavelength,
        intensity: st.intensity,
        metalSymbol: metal.symbol,
        voltage: st.voltage,
        r,
        photons: ph,
        electrons: el2,
        phase: clock.current.phase,
        flash: clock.current.flash,
        labels: lb.photocell,
      });
    } else {
      drawSpectrum(ctx, tk, W, H, { lamp: st.lamp, wide: st.wide, selected: st.line, labels: lb.spectrum });
    }
  }

  // Redraw on every change while still.
  useEffect(() => {
    if (!animate) paint();
  });

  // Leaving the photocell or changing its light clears the particles in flight.
  useEffect(() => {
    photons.current = [];
    electrons.current = [];
  }, [state.mode, state.metal, state.wavelength]);

  useEffect(() => {
    if (!animate) return;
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
    // paint and step read everything through refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animate]);

  function step(dt: number) {
    const { state: st } = latest.current;
    const c = clock.current;
    const metal = labMetal(st.metal);
    const r = photocellReadings(st.wavelength, st.intensity, metal, st.voltage);
    c.phase += dt;
    c.flash = Math.max(0, c.flash - dt * 3);

    // New photons: the rate is proportional to power / (photon energy).
    const rate = (PHOTONS_PER_SECOND_AT_3EV * (st.intensity / 100) * 3) / r.photonEv;
    c.spawn += rate * dt;
    while (c.spawn >= 1) {
      c.spawn -= 1;
      photons.current.push({ t: 0, y: 0.08 + 0.84 * c.rand() });
    }

    // Photons arrive; each one above threshold frees one electron, with
    // kinetic energy anywhere from 0 to K_max.
    const arrived: Photon[] = [];
    photons.current = photons.current.filter((ph) => {
      ph.t += dt / PHOTON_FLIGHT_S;
      if (ph.t >= 1) {
        arrived.push(ph);
        return false;
      }
      return true;
    });
    if (r.aboveThreshold) {
      for (const ph of arrived) {
        if (electrons.current.length >= MAX_ELECTRONS) break;
        const k = r.kMaxEv * c.rand();
        electrons.current.push({ x: 0, v: launchSpeed(k), y: ph.y });
      }
    }

    electrons.current = electrons.current.filter((e) => {
      const fate = stepElectron(e, st.voltage, dt);
      if (fate === "collector") c.flash = Math.min(1, c.flash + 0.25);
      return fate === null;
    });
  }

  function pickLine(clientX: number, clientY: number) {
    const st = latest.current.state;
    if (st.mode !== "spectrometer" || !host.current) return;
    const rect = host.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const s = tokens.scale;
    const L = spectrumLayout(width, height, s, st.wide);
    let candidates: { index: number; x: number }[];
    if (st.lamp === "h" && y > L.lower.y) {
      const xs = hydrogenArrowXs(L, "h", s);
      candidates = LAMPS.h.lines.map((_, i) => ({ index: i, x: xs[i] }));
    } else {
      const xOf = xOfNmOn(L);
      candidates = linesInRange(st.lamp, L.range).map((i) => ({ index: i, x: xOf(LAMPS[st.lamp].lines[i].nm) }));
    }
    let best: { index: number; d: number } | null = null;
    for (const c of candidates) {
      const d = Math.abs(c.x - x);
      if (d <= PICK_SLOP * s && (!best || d < best.d)) best = { index: c.index, d };
    }
    if (best) onSelectLine(best.index);
  }

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    if (state.mode !== "spectrometer") return;
    const range = state.wide ? ([200, 1000] as const) : ([380, 750] as const);
    const shown = linesInRange(state.lamp, range).sort(
      (a, b) => LAMPS[state.lamp].lines[a].nm - LAMPS[state.lamp].lines[b].nm,
    );
    if (shown.length === 0) return;
    const at = shown.indexOf(state.line);
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") next = shown[Math.min(shown.length - 1, at + 1)];
    else if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = shown[Math.max(0, at < 0 ? 0 : at - 1)];
    else if (event.key === "Home") next = shown[0];
    else if (event.key === "End") next = shown[shown.length - 1];
    if (next === null) return;
    event.preventDefault();
    onSelectLine(next);
  }

  const interactive = state.mode === "spectrometer";
  return (
    <div
      ref={host}
      dir="ltr"
      className="absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-cyan)]"
      role={interactive ? "application" : "img"}
      aria-label={ariaLabel}
      tabIndex={interactive ? 0 : -1}
      onKeyDown={onKey}
      onPointerUp={(event: PointerEvent<HTMLDivElement>) => pickLine(event.clientX, event.clientY)}
      style={interactive ? { cursor: "pointer" } : undefined}
    >
      <canvas ref={canvas} className="block" aria-hidden="true" />
    </div>
  );
}

/** Photons evenly along the beam and electrons spread over their reach, for a frame that does not move. */
function stillScene(st: QuantumLightLabState, kMaxEv: number, above: boolean) {
  const rand = seeded(11);
  const count = Math.round(2 + (st.intensity / 100) * 6);
  const photons: Photon[] = st.intensity > 0
    ? Array.from({ length: count }, (_, i) => ({ t: (i + 0.5) / count, y: 0.1 + 0.8 * rand() }))
    : [];
  const electrons: GapElectron[] = [];
  if (above && st.intensity > 0) {
    const n = Math.round(3 + (st.intensity / 100) * 9);
    for (let i = 0; i < n; i++) {
      const k = kMaxEv * rand();
      const reach = reachOf(k, st.voltage);
      electrons.push({ x: reach * rand() * 0.95, v: 0, y: 0.1 + 0.8 * rand() });
    }
  }
  return { photons, electrons };
}
