"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { wavelengthToRGB } from "@/lib/physics/electromagnetism/visible-color";
import {
  PHOTO_METALS,
  getPhotoMetal,
  collectedFractionUniform,
  isAboveThreshold,
  maxKineticEnergyEv,
  photonEnergyEvFromFrequency,
  stoppingVoltage,
  thresholdFrequency,
  wavelengthFromFrequency,
  type PhotoMetal,
} from "@/lib/physics/quantum/photoelectric";
import { LinkRow } from "./link-row";

/** Frequency range of the lamp, in units of 10¹⁴ Hz: 1000 nm (IR) to 200 nm (UV). */
const NU_MIN = 3;
const NU_MAX = 15;
/** Visible band edges, 10¹⁴ Hz (780 nm and 380 nm). */
const NU_VISIBLE_LO = 2.99792458e17 / 780 / 1e14;
const NU_VISIBLE_HI = 2.99792458e17 / 380 / 1e14;
/** Photons per scene second at full intensity. Drawing rate, not a physical flux. */
const MAX_PHOTON_RATE = 14;
/** Scene seconds a photon takes from lamp to cathode. */
const PHOTON_FLIGHT = 0.55;
/** Gap widths per second of an electron with 1 eV of kinetic energy (drawing scale). */
const SPEED_PER_SQRT_EV = 0.9;
/** An electron that has neither arrived nor returned after this long is dropped. */
const ELECTRON_LIFETIME = 8;
/** Length of one run, scene seconds. */
const RUN_SECONDS = 40;

interface Photon {
  /** Scene time it left the lamp. */
  born: number;
  /** Where it lands on the cathode, 0 (top) to 1 (bottom). */
  yFrac: number;
  /** Frequency it was emitted with, 10¹⁴ Hz. */
  nu: number;
}

interface Electron {
  /** Position across the gap: 0 at the cathode face, 1 at the collector. */
  x: number;
  yFrac: number;
  /** Velocity across the gap, gap widths per second. */
  v: number;
  age: number;
}

interface BenchState {
  photons: Photon[];
  electrons: Electron[];
  /** Fractional photon owed to the next step. */
  owed: number;
  /** Collector arrivals in the last couple of seconds, as their times. */
  arrivals: number[];
  time: number;
}

const freshState = (): BenchState => ({
  photons: [],
  electrons: [],
  owed: 0,
  arrivals: [],
  time: 0,
});

/**
 * FIG.02a — the phototube. Light of one frequency falls on a metal cathode;
 * electrons leave only above the threshold, with energies up to hν − φ, and
 * reach the collector against a retarding voltage only if they have the
 * energy to climb it. Parameters can change mid-run (`simulation`), so a new
 * frequency or voltage acts on the photons and electrons already in flight.
 */
export function PhotoelectricBenchScene() {
  const t = useTranslations("scenes.photoelectricBench");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 440,
    minHeight: 300,
    initialWidth: 620,
    fullView: "fill",
  });
  const reducedMotion = useReducedMotion();

  const [nu, setNu] = useState(7.5); // 10¹⁴ Hz, 400 nm
  const [intensity, setIntensity] = useState(60); // %
  const [metalId, setMetalId] = useState<PhotoMetal["id"]>("na");
  const [voltage, setVoltage] = useState(0); // V, collector relative to cathode
  const stateRef = useRef<BenchState>(freshState());
  const staleRunRef = useRef(false);

  const metal = getPhotoMetal(metalId);
  const phi = metal.workFunctionEv;
  const photonEv = photonEnergyEvFromFrequency(nu * 1e14);
  const lambda = wavelengthFromFrequency(nu * 1e14);
  const above = isAboveThreshold(photonEv, phi);
  const kMax = maxKineticEnergyEv(photonEv, phi);
  const vStop = stoppingVoltage(photonEv, phi);
  const nu0 = thresholdFrequency(phi) / 1e14;
  // Same model as the animated electrons: energies spread evenly in [0, K_max].
  const currentPct = above ? intensity * collectedFractionUniform(voltage, kMax) : 0;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / 440));
  const o = (n: number) => n * objectScale;

  // ---- Layout, shared by draw and the hit test ----
  const padX = u(18);
  const stripTop = u(12);
  const stripH = u(10);
  const stripX0 = padX + u(22);
  const stripX1 = width - padX - u(22);
  const nuToX = (v: number) => stripX0 + ((v - NU_MIN) / (NU_MAX - NU_MIN)) * (stripX1 - stripX0);
  const tubeTop = stripTop + stripH + u(34);
  const circuitY = height - u(22);
  const tubeBottom = circuitY - u(26);
  const tubeLeft = width * 0.24;
  const tubeRight = width - padX;
  const plateTop = tubeTop + (tubeBottom - tubeTop) * 0.18;
  const plateBottom = tubeBottom - (tubeBottom - tubeTop) * 0.12;
  const plateW = o(7);
  const cathodeX = tubeLeft + (tubeRight - tubeLeft) * 0.14; // face of the cathode
  const collectorX = tubeRight - (tubeRight - tubeLeft) * 0.1; // face of the collector
  const gapW = collectorX - cathodeX;
  const lampX = padX + o(18);
  const lampY = tubeTop + o(8);
  const lampR = o(11);
  const meterX = (cathodeX + collectorX) / 2 + gapW * 0.22;
  const sourceX = (cathodeX + collectorX) / 2 - gapW * 0.22;
  const meterR = o(13);
  const plateYAt = (f: number) => plateTop + f * (plateBottom - plateTop);

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (py >= stripTop - u(4) && py <= stripTop + stripH + u(18) && px >= stripX0 - u(6) && px <= stripX1 + u(6)) {
      if (Math.abs(px - nuToX(nu0)) <= u(7)) return "workFunction";
      return "frequency";
    }
    if (Math.hypot(px - lampX, py - lampY) <= lampR + u(9)) return "intensity";
    if (Math.hypot(px - meterX, py - circuitY) <= meterR + u(6)) return "current";
    if (Math.hypot(px - sourceX, py - circuitY) <= meterR + u(6)) return "voltage";
    if (py >= plateTop - u(6) && py <= plateBottom + u(6)) {
      if (Math.abs(px - (cathodeX - plateW / 2)) <= plateW / 2 + u(8)) return "metal";
      if (Math.abs(px - (collectorX + plateW / 2)) <= plateW / 2 + u(8)) return "voltage";
      if (px > cathodeX && px < collectorX) return "kMax";
    }
    return null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    simulation: {
      step: (dt, elapsed) => {
        const s = stateRef.current;
        const now = elapsed + dt;
        s.time = now;
        // New photons, at a rate set by the intensity.
        s.owed += (intensity / 100) * MAX_PHOTON_RATE * dt;
        while (s.owed >= 1) {
          s.owed -= 1;
          s.photons.push({ born: now - Math.random() * dt, yFrac: 0.08 + 0.84 * Math.random(), nu });
        }
        // Photons that reach the cathode: each one above threshold frees one
        // electron with an energy between 0 and hν − φ.
        const flying: Photon[] = [];
        for (const p of s.photons) {
          if (now - p.born < PHOTON_FLIGHT) {
            flying.push(p);
            continue;
          }
          const e = photonEnergyEvFromFrequency(p.nu * 1e14);
          if (e > phi) {
            const k = (e - phi) * Math.random();
            s.electrons.push({ x: 0, yFrac: p.yFrac, v: SPEED_PER_SQRT_EV * Math.sqrt(k), age: 0 });
          }
        }
        s.photons = flying;
        // Electrons in the uniform field between the plates: a constant
        // acceleration chosen so that crossing the whole gap changes the
        // kinetic energy by e·V, exactly as in the tube.
        const accel = (SPEED_PER_SQRT_EV * SPEED_PER_SQRT_EV * voltage) / 2;
        const moving: Electron[] = [];
        for (const el of s.electrons) {
          const x = el.x + el.v * dt + 0.5 * accel * dt * dt;
          const v = el.v + accel * dt;
          const age = el.age + dt;
          if (x >= 1) {
            s.arrivals.push(now);
            continue;
          }
          if (x <= 0 && v <= 0) continue; // turned back into the cathode
          if (age > ELECTRON_LIFETIME) continue;
          moving.push({ x, yFrac: el.yFrac, v, age });
        }
        s.electrons = moving;
        s.arrivals = s.arrivals.filter((a) => now - a < 1.5);
      },
      reset: () => {
        stateRef.current = freshState();
      },
      isDone: () => stateRef.current.time >= RUN_SECONDS,
    },
    draw: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const s = stateRef.current;
      const now = s.time;
      const photonColor = (v: number) => {
        const nm = wavelengthFromFrequency(v * 1e14);
        if (nm < 380 || nm > 780) return tokens.magenta; // invisible: the quantum accent
        const c = wavelengthToRGB(nm);
        return `rgb(${c.r}, ${c.g}, ${c.b})`;
      };

      // ---- Frequency strip: IR band, visible spectrum, UV band ----
      const visX0 = nuToX(NU_VISIBLE_LO);
      const visX1 = nuToX(NU_VISIBLE_HI);
      ctx.fillStyle = hexToRgba(tokens.axes, 0.18);
      ctx.fillRect(stripX0, stripTop, visX0 - stripX0, stripH);
      ctx.fillStyle = hexToRgba(tokens.magenta, 0.22);
      ctx.fillRect(visX1, stripTop, stripX1 - visX1, stripH);
      const steps = Math.max(1, Math.round(visX1 - visX0));
      for (let i = 0; i < steps; i++) {
        const x = visX0 + i;
        const v = NU_VISIBLE_LO + ((NU_VISIBLE_HI - NU_VISIBLE_LO) * i) / steps;
        const c = wavelengthToRGB(wavelengthFromFrequency(v * 1e14));
        ctx.fillStyle = `rgb(${c.r}, ${c.g}, ${c.b})`;
        ctx.fillRect(x, stripTop, 1.5, stripH);
      }
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.strokeRect(stripX0, stripTop, stripX1 - stripX0, stripH);
      drawLabel(ctx, "IR", (stripX0 + visX0) / 2, stripTop + stripH / 2, {
        bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall,
      });
      drawLabel(ctx, "UV", (visX1 + stripX1) / 2, stripTop + stripH / 2, {
        bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall,
      });
      drawLabel(ctx, "ν", stripX0 - u(8), stripTop + stripH / 2, {
        bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall,
      });
      // Threshold of the chosen metal.
      const thX = nuToX(nu0);
      const thFocused = activeKey === "workFunction" || activeKey === "metal";
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = thFocused ? u(2) : u(1.25);
      ctx.setLineDash([u(2), u(2)]);
      ctx.beginPath();
      ctx.moveTo(thX, stripTop - u(4));
      ctx.lineTo(thX, stripTop + stripH + u(4));
      ctx.stroke();
      ctx.setLineDash([]);
      drawLabel(ctx, `ν₀ (${metal.symbol})`, thX, stripTop + stripH + u(12), {
        bounds,
        color: thFocused ? tokens.textBright : tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
        plate: tokens.bg,
        scale,
      });
      // Lamp frequency cursor.
      const cx = nuToX(nu);
      const nuFocused = activeKey === "frequency" || activeKey === "photonEnergy";
      ctx.fillStyle = photonColor(nu);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = nuFocused ? u(2) : u(1);
      ctx.beginPath();
      ctx.moveTo(cx, stripTop + stripH + u(1));
      ctx.lineTo(cx - u(5), stripTop + stripH + u(9));
      ctx.lineTo(cx + u(5), stripTop + stripH + u(9));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, stripTop - u(3));
      ctx.lineTo(cx, stripTop + stripH);
      ctx.stroke();

      // ---- Glass envelope ----
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = u(1.25);
      ctx.beginPath();
      ctx.roundRect(tubeLeft, tubeTop, tubeRight - tubeLeft, tubeBottom - tubeTop, u(22));
      ctx.stroke();
      drawLabel(ctx, t("vacuum"), (tubeLeft + tubeRight) / 2, tubeTop + u(11), {
        bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall, direction: "inherit",
      });

      // Field direction hint: faint chevrons showing which way electrons are pushed.
      if (Math.abs(voltage) > 0.05) {
        const toward = voltage > 0 ? 1 : -1; // +1: toward the collector
        const alpha = Math.min(0.5, 0.12 + Math.abs(voltage) * 0.08);
        ctx.strokeStyle = hexToRgba(activeKey === "voltage" ? tokens.cyan : tokens.axes, activeKey === "voltage" ? 0.8 : alpha);
        ctx.lineWidth = u(1);
        for (let i = 1; i <= 4; i++) {
          const x = cathodeX + (gapW * i) / 5;
          const y = plateBottom + u(9);
          ctx.beginPath();
          ctx.moveTo(x - toward * u(4), y - u(4));
          ctx.lineTo(x + toward * u(2), y);
          ctx.lineTo(x - toward * u(4), y + u(4));
          ctx.stroke();
        }
      }

      // ---- Plates ----
      const metalFocused = activeKey === "metal" || activeKey === "workFunction";
      ctx.fillStyle = tokens.textDim;
      ctx.fillRect(cathodeX - plateW, plateTop, plateW, plateBottom - plateTop);
      ctx.fillStyle = tokens.axes;
      ctx.fillRect(collectorX, plateTop, plateW, plateBottom - plateTop);
      if (metalFocused) {
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(3), u(3)]);
        ctx.strokeRect(cathodeX - plateW - u(4), plateTop - u(4), plateW + u(8), plateBottom - plateTop + u(8));
        ctx.setLineDash([]);
      }
      if (activeKey === "voltage") {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(3), u(3)]);
        ctx.strokeRect(collectorX - u(4), plateTop - u(4), plateW + u(8), plateBottom - plateTop + u(8));
        ctx.setLineDash([]);
      }
      drawLabel(ctx, `${t("cathode")} · ${metal.symbol}`, cathodeX - plateW / 2, plateTop - u(10), {
        bounds, color: metalFocused ? tokens.textBright : tokens.textDim, align: "center", font: tokens.fontHudSmall, direction: "inherit",
      });
      drawLabel(ctx, t("collector"), collectorX + plateW / 2, plateTop - u(10), {
        bounds, color: tokens.textDim, align: "center", font: tokens.fontHudSmall, direction: "inherit",
      });

      // Reach of the fastest electron against a retarding voltage.
      if (above && voltage < 0 && (activeKey === "kMax" || activeKey === "stopping")) {
        const reach = Math.min(1, kMax / -voltage);
        const rx = cathodeX + reach * gapW;
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(rx, plateTop);
        ctx.lineTo(rx, plateBottom);
        ctx.stroke();
        ctx.setLineDash([]);
        drawLabel(ctx, t("reach"), rx, plateBottom + u(8), {
          bounds, color: tokens.cyan, align: "center", font: tokens.fontHudSmall, plate: tokens.bg, scale, direction: "inherit",
        });
      }

      // ---- Lamp ----
      const lampFocused = activeKey === "intensity";
      ctx.shadowColor = hexToRgba(photonColor(nu), 0.7);
      ctx.shadowBlur = u(4 + 14 * (intensity / 100));
      ctx.fillStyle = intensity > 0 ? photonColor(nu) : tokens.bg1;
      ctx.beginPath();
      ctx.arc(lampX, lampY, lampR, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.25);
      ctx.stroke();
      if (lampFocused) drawFocusRing(ctx, lampX, lampY, lampR + u(6), tokens.textBright, scale);
      drawLabel(ctx, t("lamp"), lampX, lampY + lampR + u(10), {
        bounds, color: lampFocused ? tokens.textBright : tokens.textDim, align: "center", font: tokens.fontHudSmall, direction: "inherit",
      });

      // ---- Photons: short wave packets travelling from lamp to cathode ----
      for (const p of s.photons) {
        const f = Math.min(1, Math.max(0, (now - p.born) / PHOTON_FLIGHT));
        const tx = cathodeX;
        const ty = plateYAt(p.yFrac);
        const x = lampX + (tx - lampX) * f;
        const y = lampY + (ty - lampY) * f;
        const ang = Math.atan2(ty - lampY, tx - lampX);
        const len = u(14);
        // Wiggle wavelength grows with λ; not to scale.
        const wl = u(2.5 + 4 * (wavelengthFromFrequency(p.nu * 1e14) / 1000));
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(ang);
        ctx.strokeStyle = photonColor(p.nu);
        ctx.lineWidth = u(1.6);
        ctx.beginPath();
        for (let i = 0; i <= 16; i++) {
          const sx = -len + (len * i) / 16;
          const env = Math.sin((Math.PI * i) / 16);
          const sy = u(3) * env * Math.sin((2 * Math.PI * sx) / wl);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
        ctx.restore();
      }

      // ---- Electrons ----
      const elFocused = activeKey === "kMax";
      for (const el of s.electrons) {
        const x = cathodeX + el.x * gapW;
        const y = plateYAt(el.yFrac);
        ctx.fillStyle = tokens.cyan;
        ctx.beginPath();
        ctx.arc(x, y, o(elFocused ? 3.6 : 3), 0, Math.PI * 2);
        ctx.fill();
      }
      if (!above && intensity > 0) {
        drawLabel(ctx, t("noEmission"), (cathodeX + collectorX) / 2, (plateTop + plateBottom) / 2, {
          bounds, color: tokens.textDim, align: "center", font: tokens.fontLabel, plate: tokens.bg, scale, direction: "inherit",
        });
      }

      // ---- Circuit: cathode → source → meter → collector ----
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = u(1.25);
      ctx.beginPath();
      ctx.moveTo(cathodeX - plateW / 2, plateBottom);
      ctx.lineTo(cathodeX - plateW / 2, circuitY);
      ctx.lineTo(collectorX + plateW / 2, circuitY);
      ctx.lineTo(collectorX + plateW / 2, plateBottom);
      ctx.stroke();
      // Voltage source.
      const srcFocused = activeKey === "voltage";
      ctx.fillStyle = tokens.bg;
      ctx.strokeStyle = srcFocused ? tokens.cyan : tokens.textDim;
      ctx.lineWidth = u(srcFocused ? 2 : 1.25);
      ctx.beginPath();
      ctx.rect(sourceX - meterR, circuitY - meterR * 0.75, meterR * 2, meterR * 1.5);
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, "V", sourceX, circuitY, {
        bounds, color: srcFocused ? tokens.cyan : tokens.textDim, align: "center", font: tokens.fontHud,
      });
      // Ammeter with a needle that follows the current.
      const meterFocused = activeKey === "current";
      ctx.fillStyle = tokens.bg;
      ctx.strokeStyle = meterFocused ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(meterFocused ? 2 : 1.25);
      ctx.beginPath();
      ctx.arc(meterX, circuitY, meterR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const needle = -Math.PI * 0.85 + Math.PI * 0.7 * (currentPct / 100);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(meterX, circuitY + meterR * 0.45);
      ctx.lineTo(meterX + Math.cos(needle) * meterR * 0.85, circuitY + meterR * 0.45 + Math.sin(needle) * meterR * 0.85);
      ctx.stroke();
      drawLabel(ctx, "A", meterX + meterR + u(8), circuitY, {
        bounds, color: meterFocused ? tokens.textBright : tokens.textDim, font: tokens.fontHudSmall,
      });
    },
  });

  // A finished run has nothing left to show a change on: run again, once,
  // when the reader lets go of the slider.
  const change = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    if (playback.status === "ended") staleRunRef.current = true;
  };
  const commit = () => {
    if (!staleRunRef.current) return;
    staleRunRef.current = false;
    if (playback.status === "ended") {
      if (reducedMotion) playback.seek(0);
      else playback.replay();
    }
  };
  const pickMetal = (id: PhotoMetal["id"]) => {
    if (id === metalId) return;
    setMetalId(id);
    if (playback.status === "ended") {
      if (reducedMotion) playback.seek(0);
      else playback.replay();
    }
  };

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              { label: t("photonEnergy"), value: `${photonEv.toFixed(2)} eV`, color: "var(--color-magenta)", guideKey: "photonEnergy" },
              { label: "φ", value: `${phi.toFixed(2)} eV`, guideKey: "workFunction" },
              {
                label: <>K<sub>max</sub></>,
                value: above ? `${kMax.toFixed(2)} eV` : t("none"),
                color: "var(--color-cyan)",
                guideKey: "kMax",
              },
              { label: <>V<sub>s</sub></>, value: above ? `${vStop.toFixed(2)} V` : "—", guideKey: "stopping" },
              { label: t("current"), value: `${currentPct.toFixed(0)} %`, color: "var(--color-amber)", guideKey: "current" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="ν"
            ariaLabel={t("frequency")}
            guideKey="frequency"
            value={nu}
            min={NU_MIN}
            max={NU_MAX}
            step={0.05}
            onChange={change(setNu)}
            onCommit={commit}
            display={`${nu.toFixed(2)} × 10¹⁴ Hz · ${lambda.toFixed(0)} nm`}
          />
          <SceneSlider
            label={t("intensity")}
            guideKey="intensity"
            value={intensity}
            min={0}
            max={100}
            step={5}
            onChange={change(setIntensity)}
            onCommit={commit}
            display={`${intensity} %`}
          />
          <SceneSlider
            label="V"
            ariaLabel={t("voltage")}
            guideKey="voltage"
            value={voltage}
            min={-4}
            max={3}
            step={0.05}
            onChange={change(setVoltage)}
            onCommit={commit}
            display={`${voltage >= 0 ? "+" : "−"}${Math.abs(voltage).toFixed(2)} V`}
          />
          <LinkRow guideKey="metal">
            <span className="text-xs text-[var(--color-fg-3)]">{t("metal")}</span>
            {PHOTO_METALS.map((m) => (
              <Button key={m.id} active={metalId === m.id} onClick={() => pickMetal(m.id)}>
                {t(`metals.${m.id}`)}
              </Button>
            ))}
          </LinkRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
