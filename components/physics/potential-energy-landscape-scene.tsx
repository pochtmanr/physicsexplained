"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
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
  WIRE_LENGTH,
  beadAt,
  beadForce,
  beadPath,
  beadPotential,
  turningPoints,
  wireHeight,
} from "@/lib/physics/potential-energy";

/** Length of one run, s. */
const DURATION = 10;
/** Top of the energy axis, J, and of the wire, m. */
const E_MAX = 32;
const H_MAX = 3;
const RELEASE_MIN = 0.5;
const RELEASE_MAX = 19.5;
const MAX_HEIGHT = 480;
/** Length of the arrow for a force of 1 N, at object scale 1. */
const ARROW_PER_NEWTON = 7;

/** Fixed decimals without a "-0.0". */
const fixed = (n: number, digits: number) =>
  (Math.abs(n) < 0.5 * 10 ** -digits ? 0 : n).toFixed(digits);

/**
 * A bead on a frictionless wire with two valleys, above the graph of its
 * potential energy. The total energy is a level line: the gap down to the
 * curve is motion, the crossings are turning points, and the steepness of the
 * curve is the force.
 */
export function PotentialEnergyLandscapeScene() {
  const t = useTranslations("scenes.potentialEnergyLandscape");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const reducedMotion = useReducedMotion();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.75,
    maxHeight: MAX_HEIGHT,
    minHeight: 400,
    initialWidth: 640,
    fullView: "fill",
  });
  const [release, setRelease] = useState(3);
  /** True from the first move of the slider until the reader lets go. */
  const draggedRef = useRef(false);
  const path = useMemo(() => beadPath(release, DURATION), [release]);
  const ends = useMemo(() => turningPoints(release), [release]);
  const total = beadPotential(release);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;

  // ---- Layout: the wire above, the graph below, on one horizontal axis ----
  const titleRow = u(26);
  const tickRow = u(24);
  const beadR = o(7);
  const left = u(36);
  const right = width - u(24);
  const plotW = right - left;
  const stripH = Math.max(u(104), height * 0.27);
  const wireTop = beadR + u(8);
  const wireBottom = stripH - beadR - u(4);
  const plot = { top: stripH + titleRow, bottom: height - tickRow };
  const plotH = plot.bottom - plot.top;
  const toX = (s: number) => left + (s / WIRE_LENGTH) * plotW;
  const toS = (px: number) => ((px - left) / plotW) * WIRE_LENGTH;
  const toWireY = (s: number) =>
    wireBottom - (wireHeight(s) / H_MAX) * (wireBottom - wireTop);
  const toY = (joules: number) => plot.bottom - (joules / E_MAX) * plotH;
  const inPlot = (x: number, y: number) =>
    x >= left && x <= right && y >= plot.top && y <= plot.bottom;

  const getTimeRef = useRef<() => number>(() => 0);

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    const { s } = beadAt(path, getTimeRef.current());
    if (inPlot(px, py)) {
      if (ends.some((e) => Math.hypot(px - toX(e), py - toY(total)) <= reach)) return "turning";
      if (Math.abs(px - toX(s)) <= u(7)) {
        if (Math.abs(py - toY(beadPotential(s))) <= u(6)) return "force";
        if (py >= toY(total) && py < toY(beadPotential(s))) return "kinetic";
        if (py >= toY(beadPotential(s))) return "potential";
      }
      if (Math.abs(py - toY(total)) <= u(6)) return "total";
      if (Math.abs(py - toY(beadPotential(toS(px)))) <= reach) return "potential";
      return null;
    }
    if (py < stripH) {
      if (Math.hypot(px - toX(s), py - toWireY(s)) <= beadR + reach) return "force";
      if (Math.hypot(px - toX(release), py - toWireY(release)) <= beadR + reach) return "release";
    }
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
      const { s } = beadAt(path, time);
      const potential = beadPotential(s);
      const force = beadForce(s);
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };
      const samples = 200;
      const trace = (y: (at: number) => number) => {
        ctx.beginPath();
        for (let i = 0; i <= samples; i++) {
          const at = (i / samples) * WIRE_LENGTH;
          if (i === 0) ctx.moveTo(toX(at), y(at));
          else ctx.lineTo(toX(at), y(at));
        }
      };
      const focus = (key: string) => activeKey === key;

      // ---- The wire and the bead ----
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(2);
      trace(toWireY);
      ctx.stroke();

      // Where it was let go
      ctx.strokeStyle = tokens.textLabel;
      ctx.lineWidth = u(1.25);
      ctx.beginPath();
      ctx.arc(toX(release), toWireY(release), beadR, 0, Math.PI * 2);
      ctx.stroke();
      if (focus("release")) {
        drawFocusRing(ctx, toX(release), toWireY(release), beadR + u(5), tokens.cyan, scale);
      }

      // The bead stands right above its point on the graph.
      const bead = { x: toX(s), y: toWireY(s) };
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.6);
      ctx.lineWidth = 1;
      ctx.setLineDash([u(2), u(4)]);
      line(bead.x, bead.y, bead.x, toY(total));
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(bead.x, bead.y, beadR, 0, Math.PI * 2);
      ctx.fill();

      // The force points along the wire, as it is drawn here.
      const reach = Math.abs(force) * o(ARROW_PER_NEWTON);
      if (reach > u(3)) {
        const ds = 0.05 * Math.sign(force);
        const dx = toX(s + ds) - toX(s);
        const dy = toWireY(s + ds) - toWireY(s);
        const len = Math.hypot(dx, dy);
        drawArrow(
          ctx,
          bead.x,
          bead.y,
          bead.x + (dx / len) * (reach + beadR),
          bead.y + (dy / len) * (reach + beadR),
          tokens.magenta,
          u(focus("force") ? 3.5 : 2.5),
          Math.min(u(8), reach),
        );
      }

      // ---- Axes ----
      const { ticks, step } = niceTicks(0, E_MAX, plotH > u(260) ? 6 : 3);
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      ctx.lineWidth = 1;
      for (const tick of ticks) if (tick > 0) line(left, toY(tick), right, toY(tick));
      ctx.strokeStyle = tokens.axes;
      line(left, plot.top, left, plot.bottom);
      line(left, plot.bottom, right, plot.bottom);
      for (const tick of ticks) {
        drawLabel(ctx, formatTick(tick, step), left - u(6), toY(tick), { ...small, align: "right" });
      }
      for (let at = 0; at <= WIRE_LENGTH; at += 5) {
        drawLabel(
          ctx,
          at === WIRE_LENGTH ? `${at} m` : String(at),
          toX(at),
          plot.bottom + tickRow * 0.55,
          { ...small, align: "center" },
        );
      }
      drawLabel(ctx, t("energyAxis"), u(4), stripH + titleRow / 2, {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        // The line down from the bead can pass behind the title.
        plate: tokens.bg1,
        scale,
        direction: "inherit",
      });

      // ---- Out of reach: where the curve is above the total ----
      ctx.save();
      ctx.beginPath();
      ctx.rect(left, plot.top, plotW, toY(total) - plot.top);
      ctx.clip();
      trace((at) => toY(beadPotential(at)));
      ctx.lineTo(right, plot.bottom);
      ctx.lineTo(left, plot.bottom);
      ctx.closePath();
      ctx.fillStyle = hexToRgba(tokens.red, focus("turning") ? 0.3 : 0.16);
      ctx.fill();
      ctx.restore();

      // ---- The two shares at the bead ----
      const dot = { x: toX(s), y: toY(potential) };
      ctx.lineWidth = u(focus("potential") ? 8 : 5);
      ctx.strokeStyle = hexToRgba(tokens.amber, 0.75);
      line(dot.x, plot.bottom, dot.x, dot.y);
      ctx.lineWidth = u(focus("kinetic") ? 8 : 5);
      ctx.strokeStyle = hexToRgba(tokens.cyan, 0.85);
      if (total > potential) line(dot.x, dot.y, dot.x, toY(total));

      // ---- Curve, total and turning points ----
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(focus("potential") ? 3 : 2);
      trace((at) => toY(beadPotential(at)));
      ctx.stroke();
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(focus("total") || focus("release") ? 3 : 1.5);
      line(left, toY(total), right, toY(total));
      drawLabel(ctx, "E", right + u(6), toY(total), {
        bounds,
        color: tokens.textBright,
        font: tokens.fontHud,
      });
      ctx.fillStyle = tokens.bg1;
      ctx.lineWidth = u(1.75);
      for (const end of ends) {
        ctx.beginPath();
        ctx.arc(toX(end), toY(total), u(4.5), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (focus("turning")) drawFocusRing(ctx, toX(end), toY(total), u(9), tokens.red, scale);
      }

      // The slope at the bead: its steepness is the force.
      const perMetre = (force / E_MAX) * plotH; // px down per metre along the wire
      const run = u(focus("force") ? 42 : 30) / Math.hypot(plotW / WIRE_LENGTH, perMetre);
      const tx = run * (plotW / WIRE_LENGTH);
      const ty = run * perMetre;
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(focus("force") ? 3.5 : 2.25);
      line(dot.x - tx, dot.y - ty, dot.x + tx, dot.y + ty);
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, u(5), 0, Math.PI * 2);
      ctx.fill();
      if (focus("scrub")) drawFocusRing(ctx, dot.x, dot.y, u(10), tokens.cyan, scale);

      // Measurement at the pointer: the height of the curve.
      if (pointer && inPlot(pointer.x, pointer.y)) {
        const at = toS(pointer.x);
        const joules = beadPotential(at);
        const y = toY(joules);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(left, y, pointer.x, y);
        line(pointer.x, y, pointer.x, plot.bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawLabel(ctx, `${joules.toFixed(1)} J`, left + u(3), y, { ...plate, color: tokens.amber });
        drawLabel(ctx, `${at.toFixed(1)} m`, pointer.x, plot.bottom + tickRow * 0.55, {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    },
  });
  getTimeRef.current = playback.getTime;

  // Dragging holds the bead at its new start; letting go releases it.
  const drag = (next: number) => {
    draggedRef.current = true;
    setRelease(Number(next.toFixed(1)));
    playback.pause();
    playback.seek(0);
  };
  const letGo = () => {
    if (!draggedRef.current) return;
    draggedRef.current = false;
    if (!reducedMotion) playback.replay();
  };

  const now = beadAt(path, playback.getTime());
  const potential = beadPotential(now.s);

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
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              {
                label: t("potential"),
                value: `${potential.toFixed(1)} J`,
                color: "var(--color-amber)",
                guideKey: "potential",
              },
              {
                label: t("kinetic"),
                value: `${fixed(Math.max(0, total - potential), 1)} J`,
                color: "var(--color-cyan)",
                guideKey: "kinetic",
              },
              { label: t("total"), value: `${total.toFixed(1)} J`, guideKey: "total" },
              {
                label: t("force"),
                value: `${fixed(beadForce(now.s), 1)} N`,
                color: "var(--color-magenta)",
                guideKey: "force",
              },
              {
                label: t("turning"),
                value: `${ends[0].toFixed(1)} m, ${ends[1].toFixed(1)} m`,
                guideKey: "turning",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("release")}
            guideKey="release"
            value={release}
            min={RELEASE_MIN}
            max={RELEASE_MAX}
            step={0.1}
            onChange={drag}
            onCommit={letGo}
            display={`${release.toFixed(1)} m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
