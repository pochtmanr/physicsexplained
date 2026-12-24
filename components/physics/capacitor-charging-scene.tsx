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
import { ModeRow } from "@/components/physics/capacitor-mode-row";
import { energyStored } from "@/lib/physics/capacitance";
import { chargingLoss, stepCharging, steppedSource, type ChargingState } from "@/lib/physics/capacitor-charging";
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

const STEP_CHOICES = [1, 2, 4] as const;

interface Sample {
  t: number;
  q: number;
  i: number;
}
interface State extends ChargingState {
  history: Sample[];
}

const fresh = (): State => ({ q: 0, heat: 0, work: 0, history: [] });
/** Energy in the capacitor holding charge q. */
const stored = (q: number) => energyStored(C, q / C);

/**
 * FIG.05b — a 100 µF capacitor charged from a 9 V battery through a resistor
 * R, in one step or in several. Bars: the battery's work, the energy stored and
 * the heat in the resistor. Graph: q(t) and i(t). Changing R mid-run bends the
 * curves from where they are, since the state is stepped, not read off a
 * formula; choosing another number of steps starts a new run.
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
  const [steps, setSteps] = useState<number>(1);
  const stepsRef = useRef(steps);
  const state = useRef<State>(fresh());
  const [shown, setShown] = useState(() => ({ ...fresh(), t: 0 }));

  const qMax = C * V0;
  const uMax = energyStored(C, V0);
  const sourceAt = (time: number) => steppedSource(V0, stepsRef.current, T_AXIS, time);
  const current = (q: number, time: number) => (sourceAt(time) - q / C) / (rRef.current * 1e3);

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const bars = { x: u(16), y: u(26), w: Math.min(Math.max(width * 0.3, u(138)), u(200)), h: height - u(56) };
  const graph = { x: bars.x + bars.w + u(28), y: u(18), w: 0, h: height - u(48) };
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
      const { history } = state.current;
      if (history.length === 0) return null;
      const at = ((px - graph.x) / graph.w) * T_AXIS;
      if (stepsRef.current === 1 && Math.abs(at - rRef.current * 1e3 * C) * (graph.w / T_AXIS) < u(5)) return "tau";
      const near = history.reduce((best, p) => (Math.abs(p.t - at) < Math.abs(best.t - at) ? p : best));
      const f = 1 - (py - graph.y) / graph.h;
      const iTop = Math.max(...history.map((p) => p.i));
      return Math.abs(f - near.q / qMax) < Math.abs(f - near.i / iTop) ? "qcurve" : "icurve";
    }
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    simulation: {
      reset: () => {
        state.current = fresh();
      },
      isDone: () => (state.current.history.at(-1)?.t ?? 0) >= T_AXIS,
      step: (dt, elapsed) => {
        const s = state.current;
        if (s.history.length === 0) s.history.push({ t: 0, q: 0, i: current(0, 0) });
        const until = Math.min(elapsed + dt, T_AXIS);
        Object.assign(s, stepCharging(s, sourceAt(elapsed), rRef.current * 1e3, C, until - elapsed));
        const last = s.history[s.history.length - 1];
        if (until >= T_AXIS || until - last.t >= SAMPLE_DT) s.history.push({ t: until, q: s.q, i: current(s.q, until) });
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
      const values = [s.work, stored(s.q), s.heat];
      const colors = [tokens.textDim, tokens.amber, tokens.red];
      const keys = ["work", "stored", "heat"];
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(bars.x, bars.y + bars.h);
      ctx.lineTo(bars.x + bars.w, bars.y + bars.h);
      ctx.stroke();
      // Where the bars end when every step settles: ½CV² stored, a 1/N share of that lost
      const loss = chargingLoss(C, V0, steps);
      ctx.setLineDash([u(3), u(3)]);
      for (const [k, e] of [[0, uMax + loss], [1, uMax], [2, loss]] as const) {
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
          bounds, color: lit ? tokens.textBright : tokens.textDim, font: tokens.fontHudSmall, align: "center", scale,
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
      if (steps === 1 && tau <= T_AXIS) {
        ctx.strokeStyle = hexToRgba(tokens.textDim, on("tau") ? 0.9 : 0.35);
        ctx.setLineDash([u(3), u(4)]);
        ctx.beginPath();
        ctx.moveTo(gx(tau), graph.y);
        ctx.lineTo(gx(tau), graph.y + graph.h);
        ctx.stroke();
        ctx.setLineDash([]);
        drawLabel(ctx, "τ", gx(tau) + u(6), gy(0.5), {
          bounds, color: tokens.textDim, font: tokens.fontLabel, align: "left", scale,
        });
      }
      // The source, as a share of V₀, when it climbs in steps
      if (steps > 1) {
        ctx.strokeStyle = on("steps") ? tokens.textBright : hexToRgba(tokens.textDim, 0.6);
        ctx.lineWidth = on("steps") ? u(2) : u(1);
        ctx.beginPath();
        for (let k = 0; k < steps; k++) {
          const y = gy((k + 1) / steps);
          ctx.lineTo(gx((k * T_AXIS) / steps), y);
          ctx.lineTo(gx(((k + 1) * T_AXIS) / steps), y);
        }
        ctx.stroke();
      }
      const { history } = s;
      const last = history.at(-1);
      if (last) {
        const iTop = Math.max(...history.map((p) => p.i));
        const qHigher = last.q / qMax > last.i / iTop;
        const curve = (f: (p: Sample) => number, name: string, color: string, lit: boolean, above: boolean) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = lit ? u(2.6) : u(1.8);
          ctx.beginPath();
          history.forEach((p, k) => (k === 0 ? ctx.moveTo(gx(p.t), gy(f(p))) : ctx.lineTo(gx(p.t), gy(f(p)))));
          ctx.stroke();
          // The higher curve is named above itself and the lower one below, so the names never meet
          const y = Math.min(graph.y + graph.h - u(9), Math.max(graph.y + u(9), gy(f(last)) + (above ? -1 : 1) * u(12)));
          drawLabel(ctx, name, Math.max(gx(last.t), graph.x + u(20)) - u(4), y, {
            bounds, color, font: tokens.fontLabel, align: "right", scale,
          });
        };
        curve((p) => p.q / qMax, "q", tokens.amber, on("qcurve") || on("charge"), qHigher);
        curve((p) => p.i / iTop, "i", tokens.cyan, on("icurve") || on("current"), !qHigher);
      }

      if (Math.abs(time - shown.t) > 0.05 || (time === 0 && shown.t !== 0)) {
        setShown({ ...s, history: [], t: time });
      }
    },
  });

  const R = rKilo * 1e3;
  const chooseSteps = (n: number) => {
    stepsRef.current = n;
    setSteps(n);
    playback.replay();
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
              { label: "q", value: formatSi(shown.q, "C"), color: "var(--color-amber)", guideKey: "charge" },
              { label: "i", value: formatSi(playback.status === "idle" ? 0 : current(shown.q, shown.t), "A"), color: "var(--color-cyan)", guideKey: "current" },
              { label: t("bars.work"), value: formatSi(shown.work, "J"), guideKey: "work" },
              { label: t("stored"), value: formatSi(stored(shown.q), "J"), color: "var(--color-amber)", guideKey: "stored" },
              { label: t("heat"), value: formatSi(shown.heat, "J"), color: "var(--color-red)", guideKey: "heat" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ModeRow guideKey="steps" label={t("steps")} value={steps} onChange={chooseSteps}
            options={STEP_CHOICES.map((n) => ({ value: n, label: String(n) }))} />
          <SceneSlider label="R" ariaLabel={t("resistance")} guideKey="resistance" value={rKilo} min={2} max={40} step={1}
            onChange={setRKilo} display={`${rKilo} kΩ · τ = ${(R * C).toFixed(1)} s`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
