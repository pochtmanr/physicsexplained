"use client";

import { useRef, useState } from "react";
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
import { impactTimes, ledgerAt, releaseEnergy, type LedgerState } from "@/lib/physics/energy-ledger";

const MASS = 0.5; // kg
/** Length of the run and of the time axis, s. */
const T_MAX = 6;
/** Top of the height ruler: the highest drop the slider allows, m. */
const H_MAX = 3;
const MAX_HEIGHT = 400;
/** Below this width the drop sits above the graph instead of beside it. */
const STACK_BELOW = 520;
/** Points drawn along one arc of the bounce. */
const ARC_POINTS = 24;

/** The bands of the stack, from the bottom up. */
const BANDS = ["heat", "potential", "kinetic"] as const;
type Band = (typeof BANDS)[number];

/** Lower and upper edge of a band, J. */
function edges(s: LedgerState, band: Band): [number, number] {
  if (band === "heat") return [0, s.heat];
  if (band === "potential") return [s.heat, s.heat + s.potential];
  return [s.heat + s.potential, s.heat + s.potential + s.kinetic];
}

/**
 * A ball is dropped and bounces, beside a stacked graph of where its energy
 * is. Every bounce turns some of it into heat; the top of the stack stays
 * level.
 */
export function EnergyLedgerScene() {
  const t = useTranslations("scenes.energyLedger");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: MAX_HEIGHT,
    minHeight: 380,
    initialWidth: 640,
    fullView: "fill",
  });
  const [dropHeight, setDropHeight] = useState(2);
  const [restitution, setRestitution] = useState(0.75);
  const setup = { dropHeight, restitution, mass: MASS };
  const total = releaseEnergy(setup);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;

  // ---- Layout ----
  const stacked = width < STACK_BELOW * scale;
  const titleRow = u(24);
  const tickRow = u(24);
  const ballR = o(stacked ? 8 : 11);
  const drop = stacked
    ? { left: u(44), right: width - u(18), top: u(16), floor: height * 0.36 }
    : { left: u(44), right: width * 0.27, top: titleRow + u(4), floor: height - tickRow };
  const ballX = (drop.left + drop.right) / 2;
  const pxPerMetre = (drop.floor - drop.top - 2 * ballR) / H_MAX;
  const plot = {
    left: stacked ? u(44) : drop.right + u(58),
    right: width - u(18),
    top: (stacked ? drop.floor + u(10) : 0) + titleRow,
    bottom: height - tickRow,
  };
  const plotW = plot.right - plot.left;
  const plotH = plot.bottom - plot.top;
  const eMax = total * 1.1;
  const toX = (time: number) => plot.left + (time / T_MAX) * plotW;
  const toY = (joules: number) => plot.bottom - (joules / eMax) * plotH;
  const toTime = (px: number) => ((px - plot.left) / plotW) * T_MAX;

  const getTimeRef = useRef<() => number>(() => 0);

  const hover = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    if (px >= plot.left && px <= plot.right && py >= plot.top - reach && py <= plot.bottom) {
      if (Math.abs(py - toY(total)) <= u(6)) return "total";
      const s = ledgerAt(toTime(px), setup);
      const joules = ((plot.bottom - py) / plotH) * eMax;
      return BANDS.find((b) => joules >= edges(s, b)[0] && joules <= edges(s, b)[1]) ?? null;
    }
    const s = ledgerAt(getTimeRef.current(), setup);
    const ballY = drop.floor - s.height * pxPerMetre - ballR;
    if (Math.hypot(px - ballX, py - ballY) <= ballR + reach) return "kinetic";
    if (px >= drop.left - u(30) && px <= drop.right && py >= drop.top && py <= drop.floor) {
      return Math.abs(py - (drop.floor - dropHeight * pxPerMetre)) <= reach ? "height" : "potential";
    }
    return null;
  });
  const { activeKey, pointer } = hover;
  const focusBand: Band | null =
    activeKey === "restitution" ? "heat" : (BANDS.find((b) => b === activeKey) ?? null);

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T_MAX,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const colors: Record<Band, string> = {
        heat: tokens.red,
        potential: tokens.amber,
        kinetic: tokens.cyan,
      };
      const s = ledgerAt(now, setup);
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;

      // ---- The drop ----
      const baseY = (h: number) => drop.floor - h * pxPerMetre;
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(drop.left, baseY(H_MAX));
      ctx.lineTo(drop.left, drop.floor);
      for (let h = 0; h <= H_MAX; h++) {
        ctx.moveTo(drop.left - u(5), baseY(h));
        ctx.lineTo(drop.left, baseY(h));
      }
      ctx.stroke();
      for (let h = 0; h <= H_MAX; h++) {
        drawLabel(ctx, h === H_MAX ? `${h} m` : String(h), drop.left - u(9), baseY(h), {
          ...small,
          align: "right",
        });
      }
      const floorW = o(2);
      ctx.strokeStyle = activeKey === "restitution" ? tokens.red : tokens.axes;
      ctx.lineWidth = floorW;
      ctx.beginPath();
      ctx.moveTo(drop.left, drop.floor + floorW / 2);
      ctx.lineTo(drop.right, drop.floor + floorW / 2);
      ctx.stroke();

      // Release height
      ctx.strokeStyle = activeKey === "height" ? tokens.cyan : tokens.axes;
      ctx.lineWidth = activeKey === "height" ? u(2) : 1;
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(drop.left, baseY(dropHeight));
      ctx.lineTo(drop.right, baseY(dropHeight));
      ctx.stroke();

      // Height of the ball, while its potential energy is pointed at.
      const ballY = baseY(s.height) - ballR;
      if (activeKey === "potential" && s.height > 0.02) {
        const x = ballX + ballR + u(6);
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.moveTo(x, baseY(s.height));
        ctx.lineTo(x, drop.floor);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      ctx.fillStyle = tokens.textDim;
      ctx.beginPath();
      ctx.arc(ballX, ballY, ballR, 0, Math.PI * 2);
      ctx.fill();
      if (activeKey === "kinetic") {
        drawFocusRing(ctx, ballX, ballY, ballR + u(5), tokens.cyan, scale);
      }
      if (activeKey === "potential" && s.height > 0.02) {
        drawLabel(ctx, `h = ${s.height.toFixed(2)} m`, ballX, ballY - ballR - u(10), {
          bounds,
          color: tokens.amber,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale,
        });
      }

      // ---- The stack ----
      // Sample every arc between its own two impacts, so that each step in
      // the heat is upright and no short bounce is skipped.
      const samples: { time: number; state: LedgerState }[] = [];
      const impacts = impactTimes(setup, T_MAX);
      const marks = [0, ...impacts, T_MAX];
      for (let i = 0; i + 1 < marks.length; i++) {
        const from = marks[i]!;
        const to = marks[i + 1]!;
        // Arcs narrower than a pixel only need their ends.
        const n = ((to - from) / T_MAX) * plotW < 1 ? 1 : ARC_POINTS;
        for (let k = 0; k <= n; k++) {
          const f = Math.min(k / n, 1 - 1e-7); // stay on this side of the impact
          const time = from + (to - from) * f;
          samples.push({ time, state: ledgerAt(time, setup) });
        }
      }
      const fillBand = (band: Band, alpha: number) => {
        ctx.fillStyle = hexToRgba(colors[band], alpha);
        ctx.beginPath();
        samples.forEach(({ time, state }, i) => {
          const y = toY(edges(state, band)[1]);
          if (i === 0) ctx.moveTo(toX(time), y);
          else ctx.lineTo(toX(time), y);
        });
        for (let i = samples.length - 1; i >= 0; i--) {
          const { time, state } = samples[i]!;
          ctx.lineTo(toX(time), toY(edges(state, band)[0]));
        }
        ctx.closePath();
        ctx.fill();
      };
      const cursorX = toX(now);
      for (const played of [false, true]) {
        ctx.save();
        ctx.beginPath();
        if (played) ctx.rect(plot.left, plot.top, cursorX - plot.left, plotH);
        else ctx.rect(cursorX, plot.top, plot.right - cursorX, plotH);
        ctx.clip();
        for (const band of BANDS) {
          const dim = focusBand !== null && focusBand !== band ? 0.35 : 1;
          fillBand(band, (played ? 0.75 : 0.22) * dim);
        }
        ctx.restore();
      }

      // Axes and ticks
      const { ticks, step } = niceTicks(0, eMax, plotH > u(200) ? 5 : 3);
      const timeStep = plotW < u(220) ? 2 : 1;
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const tick of ticks) {
        if (tick === 0) continue;
        ctx.moveTo(plot.left, toY(tick));
        ctx.lineTo(plot.right, toY(tick));
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.axes;
      ctx.beginPath();
      ctx.moveTo(plot.left, plot.top);
      ctx.lineTo(plot.left, plot.bottom);
      ctx.lineTo(plot.right, plot.bottom);
      ctx.stroke();
      for (const tick of ticks) {
        drawLabel(ctx, formatTick(tick, step), plot.left - u(6), toY(tick), {
          ...small,
          align: "right",
        });
      }
      const tickY = plot.bottom + tickRow / 2 + u(1);
      for (let i = 0; i <= T_MAX; i += timeStep) {
        drawLabel(ctx, i === T_MAX ? `${i} s` : String(i), toX(i), tickY, {
          ...small,
          align: "center",
        });
      }
      drawLabel(ctx, t("energyAxis"), plot.left, plot.top - titleRow / 2, {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      });

      // The total: level, whatever happens below it.
      const totalFocused = activeKey === "total" || activeKey === "height";
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(totalFocused ? 3 : 2);
      ctx.beginPath();
      ctx.moveTo(plot.left, toY(total));
      ctx.lineTo(plot.right, toY(total));
      ctx.stroke();

      // Cursor
      const scrubFocused = activeKey === "scrub";
      ctx.strokeStyle = scrubFocused ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(scrubFocused ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(cursorX, plot.top);
      ctx.lineTo(cursorX, plot.bottom);
      ctx.stroke();
      ctx.setLineDash([]);

      // Measurement: how thick the band under the pointer is at that time.
      if (
        pointer &&
        pointer.x >= plot.left &&
        pointer.x <= plot.right &&
        pointer.y >= plot.top &&
        pointer.y <= plot.bottom
      ) {
        const time = toTime(pointer.x);
        const at = ledgerAt(time, setup);
        const joules = ((plot.bottom - pointer.y) / plotH) * eMax;
        const band =
          activeKey === "total"
            ? null
            : BANDS.find((b) => joules >= edges(at, b)[0] && joules <= edges(at, b)[1]);
        const [lo, hi] = band ? edges(at, band) : [0, total];
        const color = band ? colors[band] : tokens.textBright;
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        for (const edge of [lo, hi]) {
          ctx.moveTo(plot.left, toY(edge));
          ctx.lineTo(pointer.x, toY(edge));
        }
        ctx.moveTo(pointer.x, toY(lo));
        ctx.lineTo(pointer.x, plot.bottom);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.lineWidth = u(2.5);
        ctx.beginPath();
        ctx.moveTo(pointer.x, toY(lo));
        ctx.lineTo(pointer.x, toY(hi));
        ctx.stroke();
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(pointer.x, toY(hi), u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const right = pointer.x < (plot.left + plot.right) / 2;
        drawLabel(
          ctx,
          `${(hi - lo).toFixed(2)} J`,
          pointer.x + (right ? u(9) : -u(9)),
          Math.min((toY(lo) + toY(hi)) / 2, plot.bottom - u(30)),
          {
            bounds,
            color,
            align: right ? "left" : "right",
            font: tokens.fontHudSmall,
            plate: tokens.bg1,
            scale,
          },
        );
        drawLabel(ctx, `${time.toFixed(2)} s`, pointer.x, plot.bottom - u(3), {
          bounds,
          color: tokens.textBright,
          align: "center",
          baseline: "bottom",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale,
        });
      }
    },
  });
  getTimeRef.current = playback.getTime;

  const now = ledgerAt(playback.getTime(), setup);
  const joules = (v: number) => `${v.toFixed(2)} J`;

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
                label: t("kinetic"),
                value: joules(now.kinetic),
                color: "var(--color-cyan)",
                guideKey: "kinetic",
              },
              {
                label: t("potential"),
                value: joules(now.potential),
                color: "var(--color-amber)",
                guideKey: "potential",
              },
              {
                label: t("heat"),
                value: joules(now.heat),
                color: "var(--color-red)",
                guideKey: "heat",
              },
              {
                label: t("total"),
                value: joules(now.kinetic + now.potential + now.heat),
                guideKey: "total",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("height")}
            guideKey="height"
            value={dropHeight}
            min={0.5}
            max={H_MAX}
            step={0.1}
            onChange={setDropHeight}
            display={`${dropHeight.toFixed(1)} m`}
          />
          <SceneSlider
            label={t("restitution")}
            guideKey="restitution"
            value={restitution}
            min={0}
            max={1}
            step={0.05}
            onChange={setRestitution}
            display={`e = ${restitution.toFixed(2)}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
