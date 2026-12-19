"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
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
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  HG_RESONANCE_AIR_NM,
  HG_RESONANCE_EV,
  collectedFraction,
  collisionZones,
  electronTrajectory,
  makeEnsemble,
  positionAt,
  seededRandom,
  type ModelElectron,
  type Trajectory,
} from "@/lib/physics/quantum/franck-hertz";

/**
 * Mean free path over the gap, λ/L. Exaggerated (a real tube at 170 °C has
 * about 0.003) so the collision zones are wide enough to see.
 */
const MFP_RATIO = 0.04;
/** Grid-to-collector distance as a fraction of the cathode–grid gap. */
const RETARD_LENGTH = 0.18;
/** Seconds on screen per model time unit (real transits take nanoseconds). */
const TIME_SCALE = 3.2;
/** The stream repeats with this period (s), so the tube is always full. */
const PERIOD = 8;
/** Electrons emitted per period. */
const STREAM = 110;
/** Horizontal lanes the electrons travel in. */
const LANES = 9;
/** How long a collision flash lasts on screen, s. */
const FLASH = 0.45;
const MAX_V = 30;

interface StreamElectron extends ModelElectron {
  lane: number;
  emitAt: number;
}

/** A fixed stream of electrons: each one's start energy, free paths, lane and emission time. */
function makeStream(): StreamElectron[] {
  const rnd = seededRandom(1925);
  return Array.from({ length: STREAM }, (_, k) => ({
    // A little starting energy (a few tenths of an eV) so electrons leave the
    // cathode even at zero voltage, as they do from a hot cathode.
    startEv: 0.3 + 0.2 * rnd(),
    paths: Array.from({ length: 12 }, () => -Math.log(Math.max(rnd(), 1e-9))),
    lane: Math.floor(rnd() * LANES),
    emitAt: (k / STREAM) * PERIOD,
  }));
}

/** Mercury atoms drawn in the gap: fixed positions (fractions of the tube). */
function makeAtoms(): { x: number; y: number }[] {
  const rnd = seededRandom(1914);
  return Array.from({ length: 70 }, () => ({ x: rnd(), y: rnd() }));
}

export function FranckHertzTubeScene() {
  const t = useTranslations("scenes.franckHertzTube");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72,
    maxHeight: 460,
    minHeight: 320,
    initialWidth: 560,
    fullView: "fill",
  });
  const [voltage, setVoltage] = useState(12);
  const [retard, setRetard] = useState(1.5);
  const clockRef = useRef(0);

  const stream = useMemo(makeStream, []);
  const atoms = useMemo(makeAtoms, []);
  const ensemble = useMemo(() => makeEnsemble(1200, 0.25), []);

  const ea = HG_RESONANCE_EV;
  const trajectories = useMemo<Trajectory[]>(
    () => stream.map((e) => electronTrajectory(e, voltage, retard, ea, MFP_RATIO, RETARD_LENGTH)),
    [stream, voltage, retard, ea],
  );
  const zones = collisionZones(voltage, ea, MFP_RATIO);
  const fraction = collectedFraction(
    voltage,
    { excitationEv: ea, mfpRatio: MFP_RATIO, contactV: 0, retardingV: retard, spreadEv: 0.25 },
    ensemble,
  );

  const u = (n: number) => n * tokens.scale;
  const objectScale = Math.min(2.2, Math.max(tokens.scale, height / 460));
  const o = (n: number) => n * objectScale;

  // ── Layout (shared by draw and hit test) ──
  const padX = u(16);
  const labelRow = u(20);
  const tubeTop = labelRow + u(6);
  const stripGap = u(14);
  const tickRow = u(20);
  const tubeH = Math.max(u(110), (height - tubeTop - stripGap - tickRow) * 0.56);
  const tubeBottom = tubeTop + tubeH;
  const stripTop = tubeBottom + stripGap;
  const stripBottom = height - tickRow;
  const stripLeft = padX + u(40); // y-axis numbers of the energy strip
  const xCathode = stripLeft + o(6);
  const xCollector = width - padX - o(6);
  const gapPx = (xCollector - xCathode) / (1 + RETARD_LENGTH);
  const xGrid = xCathode + gapPx;
  const toPx = (x: number) => xCathode + x * gapPx;
  const laneY = (lane: number) => tubeTop + ((lane + 1) / (LANES + 1)) * tubeH;

  // Collision zones for an electron with free paths of exactly λ.
  const zoneSpans: { from: number; to: number }[] = [];
  if (voltage > 0) {
    const f = ea / voltage;
    let x = 0;
    for (let n = 0; n < 12; n++) {
      const from = x + f;
      if (from >= 1) break;
      const to = Math.min(1, from + MFP_RATIO);
      zoneSpans.push({ from, to });
      x = to;
      if (to >= 1) break;
    }
  }
  const energyMax = Math.max(ea + 1, Math.min(voltage, MAX_V) + 1);
  const toStripY = (e: number) =>
    stripBottom - (Math.max(0, e) / energyMax) * (stripBottom - stripTop - u(6));

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (py >= tubeTop && py <= tubeBottom) {
      if (Math.abs(px - xCollector) <= u(10)) return "current";
      for (const z of zoneSpans) {
        if (px >= toPx(z.from) - u(6) && px <= toPx(z.to) + u(6)) return "collisions";
      }
      if (px > xGrid + u(4) && px < xCollector - u(4)) return "retard";
      if (px >= xCathode && px <= xGrid) return "accelerate";
    }
    if (py < tubeTop && py >= 0) {
      if (Math.abs(px - xGrid) < u(30)) return "accelerate";
    }
    if (py >= stripTop && py <= stripBottom && px >= stripLeft) return "voltage";
    return null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    simulation: {
      step: (dt) => {
        clockRef.current += dt;
      },
      reset: () => {
        clockRef.current = 0;
      },
      // A steady stream: it runs until paused.
      isDone: () => false,
    },
    draw: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const now = clockRef.current % PERIOD;

      // ── Tube envelope ──
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(padX, tubeTop - u(4), width - 2 * padX, tubeH + u(8), u(14));
      ctx.stroke();

      // Accelerating region tint when its control is pointed at.
      if (activeKey === "accelerate") {
        ctx.fillStyle = hexToRgba(tokens.cyan, 0.08);
        ctx.fillRect(xCathode, tubeTop, xGrid - xCathode, tubeH);
      }
      if (activeKey === "retard") {
        ctx.fillStyle = hexToRgba(tokens.amber, 0.12);
        ctx.fillRect(xGrid, tubeTop, xCollector - xGrid, tubeH);
      }

      // Mercury atoms: faint dots across the tube.
      ctx.fillStyle = hexToRgba(tokens.textDim, 0.28);
      for (const a of atoms) {
        ctx.beginPath();
        ctx.arc(xCathode + a.x * (xCollector - xCathode), tubeTop + u(6) + a.y * (tubeH - u(12)), o(1.6), 0, Math.PI * 2);
        ctx.fill();
      }

      // Collision zones, where electrons first have 4.9 eV.
      for (const z of zoneSpans) {
        const x0 = toPx(z.from);
        const x1 = Math.max(toPx(z.to), x0 + u(2));
        ctx.fillStyle = hexToRgba(tokens.magenta, activeKey === "collisions" ? 0.26 : 0.13);
        ctx.fillRect(x0, tubeTop, x1 - x0, tubeH);
        if (activeKey === "collisions") {
          ctx.strokeStyle = tokens.magenta;
          ctx.lineWidth = u(1.5);
          ctx.strokeRect(x0, tubeTop, x1 - x0, tubeH);
        }
      }

      // Electrodes: cathode (solid), grid (dashed), collector (solid).
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = o(3);
      ctx.beginPath();
      ctx.moveTo(xCathode, tubeTop + u(6));
      ctx.lineTo(xCathode, tubeBottom - u(6));
      ctx.stroke();
      ctx.lineWidth = o(1.5);
      ctx.setLineDash([o(4), o(4)]);
      ctx.beginPath();
      ctx.moveTo(xGrid, tubeTop + u(2));
      ctx.lineTo(xGrid, tubeBottom - u(2));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineWidth = o(3);
      ctx.strokeStyle = activeKey === "current" ? tokens.cyan : tokens.textDim;
      ctx.beginPath();
      ctx.moveTo(xCollector, tubeTop + u(6));
      ctx.lineTo(xCollector, tubeBottom - u(6));
      ctx.stroke();
      if (activeKey === "current") {
        drawFocusRing(ctx, xCollector, (tubeTop + tubeBottom) / 2, o(14), tokens.cyan, tokens.scale);
      }

      // Electrode names above the tube.
      const names: [string, number, "left" | "center" | "right"][] = [
        [t("cathode"), xCathode, "left"],
        [t("grid"), xGrid, "center"],
        [t("collector"), xCollector, "right"],
      ];
      for (const [name, x, align] of names) {
        drawLabel(ctx, name, x, labelRow / 2 + u(2), {
          bounds,
          color: tokens.textDim,
          align,
          direction: "inherit",
          font: tokens.fontHudLarge,
        });
      }

      // Electrons and flashes.
      const flashes: { x: number; y: number; age: number }[] = [];
      ctx.fillStyle = tokens.cyan;
      for (let k = 0; k < stream.length; k++) {
        const e = stream[k];
        const traj = trajectories[k];
        const y = laneY(e.lane);
        // Two copies of the periodic stream: this period's and the last one's.
        for (const shift of [0, PERIOD]) {
          const age = (now - e.emitAt + shift) / TIME_SCALE;
          if (age < 0) continue;
          const x = positionAt(traj, age);
          if (x !== null) {
            ctx.beginPath();
            ctx.arc(toPx(x), y, o(2.6), 0, Math.PI * 2);
            ctx.fill();
          }
          for (const c of traj.collisions) {
            const since = age - c.t;
            if (since >= 0 && since * TIME_SCALE < FLASH) {
              flashes.push({ x: toPx(c.x), y, age: (since * TIME_SCALE) / FLASH });
            }
          }
        }
      }
      // Each flash marks an atom excited to 6³P₁ that re-emits an ultraviolet
      // photon. Ultraviolet has no colour, so the mark is the quantum accent.
      for (const f of flashes) {
        const r = o(3) + o(9) * f.age;
        ctx.strokeStyle = hexToRgba(tokens.magenta, 1 - f.age);
        ctx.lineWidth = u(activeKey === "photon" ? 2 : 1.4);
        ctx.beginPath();
        ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = hexToRgba(tokens.magenta, 0.8 * (1 - f.age));
        ctx.beginPath();
        ctx.arc(f.x, f.y, o(2.2), 0, Math.PI * 2);
        ctx.fill();
      }
      // Legend for the flash, under the tube's top edge at the collector end.
      drawLabel(ctx, t("uvFlash"), xGrid - u(6), tubeBottom - u(10), {
        bounds,
        color: activeKey === "photon" ? tokens.magenta : tokens.textLabel,
        align: "right",
        direction: "inherit",
        font: tokens.fontHudSmall,
        plate: tokens.bg,
        scale: tokens.scale,
      });

      // ── Energy strip: kinetic energy of a typical electron along the tube ──
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(stripLeft, stripTop);
      ctx.lineTo(stripLeft, stripBottom);
      ctx.lineTo(xCollector, stripBottom);
      ctx.stroke();
      const { ticks, step } = niceTicks(0, energyMax, stripBottom - stripTop > u(90) ? 4 : 2);
      for (const tick of ticks) {
        const y = toStripY(tick);
        if (tick > 0) {
          ctx.strokeStyle = tokens.grid;
          ctx.beginPath();
          ctx.moveTo(stripLeft, y);
          ctx.lineTo(xCollector, y);
          ctx.stroke();
        }
        drawLabel(ctx, formatTick(tick, step), stripLeft - u(5), y, {
          bounds,
          color: tokens.textLabel,
          align: "right",
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, t("energyAxis"), stripLeft + u(4), stripTop + u(2), {
        bounds,
        color: tokens.textLabel,
        direction: "inherit",
        font: tokens.fontHudSmall,
        plate: tokens.bg,
        scale: tokens.scale,
      });
      // Excitation energy line.
      const eaY = toStripY(ea);
      ctx.strokeStyle = hexToRgba(tokens.magenta, 0.8);
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(stripLeft, eaY);
      ctx.lineTo(xGrid, eaY);
      ctx.stroke();
      ctx.setLineDash([]);
      drawLabel(ctx, `E_a = ${ea.toFixed(2)} eV`, xGrid - u(4), eaY - u(8), {
        bounds,
        color: tokens.magenta,
        align: "right",
        font: tokens.fontHudSmall,
        plate: tokens.bg,
        scale: tokens.scale,
      });
      // Sawtooth: ramps up at e·U per gap, drops to ~0 at each collision.
      const focused = activeKey === "voltage" || activeKey === "accelerate";
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(focused ? 3 : 2);
      ctx.beginPath();
      let x = 0;
      let e = 0;
      ctx.moveTo(toPx(0), toStripY(0));
      for (const z of zoneSpans) {
        const hit = z.to;
        if (hit >= 1) break;
        ctx.lineTo(toPx(hit), toStripY(e + voltage * (hit - x)));
        ctx.lineTo(toPx(hit), toStripY(0));
        x = hit;
        e = 0;
      }
      const atGrid = e + voltage * (1 - x);
      ctx.lineTo(toPx(1), toStripY(atGrid));
      // Beyond the grid the retarding field takes U_r away.
      if (atGrid > retard) {
        ctx.lineTo(toPx(1 + RETARD_LENGTH), toStripY(atGrid - retard));
      } else {
        const turn = retard > 0 ? (atGrid / retard) * RETARD_LENGTH : 0;
        ctx.lineTo(toPx(1 + turn), toStripY(0));
      }
      ctx.stroke();
      if (activeKey === "retard") {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(2);
        const y = toStripY(retard);
        ctx.setLineDash([u(3), u(3)]);
        ctx.beginPath();
        ctx.moveTo(xGrid, y);
        ctx.lineTo(xCollector, y);
        ctx.stroke();
        ctx.setLineDash([]);
        drawLabel(ctx, `eU_r = ${retard.toFixed(1)} eV`, xCollector, y - u(8), {
          bounds,
          color: tokens.amber,
          align: "right",
          font: tokens.fontHudSmall,
          plate: tokens.bg,
          scale: tokens.scale,
        });
      }
      // Position axis: electrode marks only.
      const tickY = stripBottom + tickRow / 2 + u(1);
      for (const [label, px, align] of [
        ["K", xCathode, "center"],
        ["G", xGrid, "center"],
        ["A", xCollector, "center"],
      ] as const) {
        drawLabel(ctx, label, px, tickY, { bounds, color: tokens.textLabel, align, font: tokens.fontHudSmall });
      }
    },
  });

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
          <SceneControls playback={playback} note={t("notToScale")} noteKey="photon" />
          <SceneReadout
            items={[
              {
                label: t("voltage"),
                value: `${voltage.toFixed(1)} V`,
                color: "var(--color-cyan)",
                guideKey: "voltage",
              },
              {
                label: t("collisions"),
                value: String(zones),
                color: "var(--color-magenta)",
                guideKey: "collisions",
              },
              {
                label: t("current"),
                value: `${Math.round(fraction * 100)} %`,
                guideKey: "current",
              },
              {
                label: t("photon"),
                value: `${HG_RESONANCE_AIR_NM.toFixed(1)} nm`,
                color: "var(--color-magenta)",
                guideKey: "photon",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="U"
            ariaLabel={t("accelerate")}
            guideKey="accelerate"
            value={voltage}
            min={0}
            max={MAX_V}
            step={0.1}
            onChange={setVoltage}
            display={`${voltage.toFixed(1)} V`}
          />
          <SceneSlider
            label={<>U<sub>r</sub></>}
            ariaLabel={t("retard")}
            guideKey="retard"
            value={retard}
            min={0}
            max={3}
            step={0.1}
            onChange={setRetard}
            display={`${retard.toFixed(1)} V`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
