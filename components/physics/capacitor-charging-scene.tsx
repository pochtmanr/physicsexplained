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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { formatSi } from "@/lib/physics/format-si";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 340;
/** Battery voltage, V, and capacitance, F. */
const V0 = 9;
const C = 100e-6;
/** Seconds shown on the graph's time axis. */
const T_AXIS = 8;
/** History samples kept for the curves. */
const SAMPLE_DT = 0.02;

interface State {
  q: number;
  heat: number;
  work: number;
  history: { t: number; q: number; i: number }[];
}

const fresh = (): State => ({ q: 0, heat: 0, work: 0, history: [{ t: 0, q: 0, i: 0 }] });

/**
 * FIG.05b — a 100 µF capacitor charged from a 9 V battery through a resistor
 * R. Left: the battery's work, the energy stored and the heat in the
 * resistor, as bars. Right: q(t) and i(t). Changing R mid-run bends the
 * curves from where they are, since the state is stepped, not read off a
 * formula.
 */
export function CapacitorChargingScene() {
  const t = useTranslations("scenes.capacitorCharging");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5,
    maxHeight: MAX_HEIGHT,
    minHeight: 220,
    initialWidth: 640,
    fullView: "fill",
  });
  const [rKilo, setRKilo] = useState(10);
  const rRef = useRef(rKilo);
  rRef.current = rKilo;
  const state = useRef<State>(fresh());
  const [shown, setShown] = useState(() => ({ ...fresh(), t: 0 }));

  const qMax = C * V0;
  const uMax = 0.5 * C * V0 * V0;

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bars = { x: u(16), y: u(26), w: Math.min(width * 0.3, u(200)), h: height - u(56) };
  const graph = { x: bars.x + bars.w + u(52), y: u(18), w: 0, h: height - u(48) };
  graph.w = width - graph.x - u(14);
  const gx = (time: number) => graph.x + (Math.min(time, T_AXIS) / T_AXIS) * graph.w;
  const gy = (f: number) => graph.y + graph.h - f * graph.h;
  const barW = bars.w / 3 - u(8);
  const barX = (k: number) => bars.x + k * (bars.w / 3) + u(4);
  const barH = (e: number) => (e / (2 * uMax)) * bars.h;

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    if (px >= bars.x && px <= bars.x + bars.w && py >= bars.y - u(16) && py <= bars.y + bars.h + u(20)) {
      return (["work", "stored", "heat"] as const)[Math.min(2, Math.floor((px - bars.x) / (bars.w / 3)))];
    }
    if (px >= graph.x && py >= graph.y && py <= graph.y + graph.h) {
      const s = state.current.history;
      const last = s[s.length - 1];
      const f = 1 - (py - graph.y) / graph.h;
      return Math.abs(f - last.q / qMax) < Math.abs(f - (last.i * rRef.current * 1e3) / V0) ? "qcurve" : "icurve";
    }
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    simulation: {
      reset: () => {
        state.current = fresh();
      },
      isDone: () => state.current.history[state.current.history.length - 1].t >= T_AXIS,
      step: (dt, elapsed) => {
        const s = state.current;
        const R = rRef.current * 1e3;
        const n = Math.max(1, Math.ceil(dt / 0.002));
        const h = dt / n;
        for (let k = 0; k < n; k++) {
          const i = (V0 - s.q / C) / R;
          s.q += i * h;
          s.heat += i * i * R * h;
          s.work += V0 * i * h;
        }
        const now = elapsed + dt;
        if (now - s.history[s.history.length - 1].t >= SAMPLE_DT) {
          s.history.push({ t: now, q: s.q, i: (V0 - s.q / C) / R });
        }
      },
    },
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (k: string) => activeKey === k;
      const s = state.current;

      // ---- Energy bars ----
      const values = [s.work, 0.5 * (s.q * s.q) / C, s.heat];
      const colors = [tokens.textDim, tokens.amber, tokens.red];
      const keys = ["work", "stored", "heat"];
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(bars.x, bars.y + bars.h);
      ctx.lineTo(bars.x + bars.w, bars.y + bars.h);
      ctx.stroke();
      // Final values, dashed: QV for the battery, ½CV² for the other two
      ctx.setLineDash([u(3), u(3)]);
      for (const [k, e] of [[0, 2 * uMax], [1, uMax], [2, uMax]] as const) {
        ctx.strokeStyle = hexToRgba(tokens.textDim, 0.6);
        ctx.beginPath();
        ctx.moveTo(barX(k) - u(2), bars.y + bars.h - barH(e));
        ctx.lineTo(barX(k) + barW + u(2), bars.y + bars.h - barH(e));
        ctx.stroke();
      }
      ctx.setLineDash([]);
      values.forEach((e, k) => {
        const lit = on(keys[k]);
        ctx.fillStyle = hexToRgba(colors[k], lit ? 0.85 : 0.55);
        ctx.fillRect(barX(k), bars.y + bars.h - barH(e), barW, barH(e));
        drawLabel(ctx, t(`bars.${keys[k]}`), barX(k) + barW / 2, bars.y + bars.h + u(14), {
          bounds, color: lit ? tokens.textBright : tokens.textDim, font: tokens.fontLabel, align: "center", scale,
        });
      });

      // ---- Graph ----
      ctx.strokeStyle = tokens.grid;
      ctx.beginPath();
      ctx.moveTo(graph.x, graph.y);
      ctx.lineTo(graph.x, graph.y + graph.h);
      ctx.lineTo(graph.x + graph.w, graph.y + graph.h);
      ctx.stroke();
      for (let sec = 1; sec <= T_AXIS; sec++) {
        ctx.beginPath();
        ctx.moveTo(gx(sec), graph.y + graph.h);
        ctx.lineTo(gx(sec), graph.y + graph.h + u(4));
        ctx.stroke();
      }
      drawLabel(ctx, `${T_AXIS} s`, graph.x + graph.w, graph.y + graph.h + u(14), {
        bounds, color: tokens.textDim, font: tokens.fontLabel, align: "right", scale,
      });
      drawLabel(ctx, "1", graph.x - u(6), graph.y + u(4), {
        bounds, color: tokens.textDim, font: tokens.fontLabel, align: "right", scale,
      });
      // τ marker for the current R
      const tau = rRef.current * 1e3 * C;
      if (tau <= T_AXIS) {
        ctx.strokeStyle = hexToRgba(tokens.textDim, on("tau") ? 0.9 : 0.35);
        ctx.setLineDash([u(3), u(4)]);
        ctx.beginPath();
        ctx.moveTo(gx(tau), graph.y);
        ctx.lineTo(gx(tau), graph.y + graph.h);
        ctx.stroke();
        ctx.setLineDash([]);
        drawLabel(ctx, "τ", gx(tau) + u(6), graph.y + u(10), {
          bounds, color: tokens.textDim, font: tokens.fontLabel, align: "left", scale,
        });
      }
      const curve = (f: (p: State["history"][number]) => number, color: string, lit: boolean) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = lit ? u(2.6) : u(1.8);
        ctx.beginPath();
        s.history.forEach((p, k) => {
          if (k === 0) ctx.moveTo(gx(p.t), gy(f(p)));
          else ctx.lineTo(gx(p.t), gy(f(p)));
        });
        ctx.stroke();
      };
      curve((p) => p.q / qMax, tokens.amber, on("qcurve") || on("charge"));
      curve((p) => (p.t === 0 ? 1 : (p.i * rRef.current * 1e3) / V0), tokens.cyan, on("icurve") || on("current"));

      if (Math.abs(time - shown.t) > 0.05 || (time === 0 && shown.t !== 0)) {
        setShown({ ...s, history: [], t: time });
      }
    },
  });

  const R = rKilo * 1e3;
  const iNow = (V0 - shown.q / C) / R;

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
              { label: "q", value: formatSi(shown.q, "C"), color: "var(--color-amber)", guideKey: "charge" },
              { label: "i", value: formatSi(playback.status === "idle" ? 0 : iNow, "A"), color: "var(--color-cyan)", guideKey: "current" },
              { label: t("stored"), value: formatSi((0.5 * shown.q * shown.q) / C, "J"), guideKey: "stored" },
              { label: t("heat"), value: formatSi(shown.heat, "J"), color: "var(--color-red)", guideKey: "heat" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label="R" ariaLabel={t("resistance")} guideKey="resistance" value={rKilo} min={2} max={40} step={1}
            onChange={setRKilo} display={`${rKilo} kΩ · τ = ${(R * C).toFixed(1)} s`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
