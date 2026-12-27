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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { isothermalWork } from "@/lib/physics/thermodynamics/processes";
import {
  GAS_N,
  GAS_T,
  START,
  gasState,
  stepClock,
  stepVolumes,
  steppedWork,
} from "@/lib/physics/thermodynamics/pv-paths";
import { isothermalCurve, type PvPoint } from "@/lib/physics/thermodynamics/pv-plot";
import { createRng } from "@/lib/physics/thermodynamics/random";
import {
  dot,
  drawPvAxes,
  drawStateGuides,
  hatch,
  pvFrame,
  signedJoules,
  strokePath,
  traceUnder,
} from "./pv-kit";

const DURATION = 8;
const V_MAX = 0.042;
const P_MAX = 300_000;
const VOLUME = { min: 15, max: 40 };
const MAX_STEPS = 20;
const DOTS = 34;

type Direction = "expand" | "compress";
interface Rect {
  x: number;
  w: number;
  top: number;
  base: number;
}

/**
 * FIG.07d — one mole of ideal gas at 300 K goes between 10 L and a chosen
 * volume twice: slowly, with the outside pressure following the gas, and in N
 * steps, each against a constant outside pressure. The areas are the works.
 */
export function ReversibleVsIrreversibleScene() {
  const t = useTranslations("scenes.reversibleVsIrreversible");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 420,
    minHeight: 400,
    initialWidth: 600,
    fullView: "fill",
  });
  const [volume, setVolume] = useState(25);
  const [steps, setSteps] = useState(1);
  const [direction, setDirection] = useState<Direction>("expand");
  const expand = direction === "expand";
  const Va = expand ? START.V : volume / 1000;
  const Vb = expand ? volume / 1000 : START.V;
  const pressureAt = (V: number) => gasState(GAS_T, V).P;

  const dots = useMemo(() => {
    const rng = createRng(7071);
    return Array.from({ length: DOTS }, () => ({ x: rng(), y: rng() }));
  }, []);

  const u = (n: number) => n * tokens.scale;
  // Narrow: cylinders above the diagram. Wide: beside it.
  const narrow = width < u(520);
  const gap = u(14);
  const side = narrow ? width : Math.min(width * 0.38, u(420));
  const cylW = (side - 3 * gap) / 2;
  const cylTop = u(26);
  const cylBase = narrow ? height * 0.42 : height - u(16);
  const cylinders: [Rect, Rect] = [
    { x: gap, w: cylW, top: cylTop, base: cylBase },
    { x: gap * 2 + cylW, w: cylW, top: cylTop, base: cylBase },
  ];
  const plotTop = narrow ? cylBase + u(34) : u(28);
  const plotLeft = (narrow ? 0 : side) + u(40);
  const frame = pvFrame(
    { left: plotLeft, top: plotTop, width: width - plotLeft - u(14), height: height - u(28) - plotTop },
    V_MAX,
    P_MAX,
  );

  /** Volumes, outside pressure and work so far in both cylinders. */
  const at = (time: number) => {
    const V = Va + ((Vb - Va) * time) / DURATION;
    const slow = { V, P: pressureAt(V), W: isothermalWork(GAS_N, GAS_T, Va, V) };
    const { done, part } = stepClock(time, steps, DURATION);
    const levels = stepVolumes(Va, Vb, steps);
    // The outside pressure is changed at once; the piston then moves to the next volume.
    const moving = part > 0;
    const Vs = moving ? levels[done] + (levels[done + 1] - levels[done]) * part : levels[done];
    const Ps = moving ? pressureAt(levels[done + 1]) : pressureAt(levels[done]);
    let W = 0;
    const stairs: PvPoint[] = [];
    for (let i = 1; i <= done; i++) {
      const P = pressureAt(levels[i]);
      W += P * (levels[i] - levels[i - 1]);
      stairs.push({ V: levels[i - 1], P }, { V: levels[i], P });
    }
    if (moving) {
      W += Ps * (Vs - levels[done]);
      stairs.push({ V: levels[done], P: Ps }, { V: Vs, P: Ps });
    }
    return { slow, stepped: { V: Vs, P: Ps, W, stairs, done, levels } };
  };

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (x >= cylinders[0].x && x <= cylinders[0].x + cylW && y <= cylBase) return "slow";
    if (x >= cylinders[1].x && x <= cylinders[1].x + cylW && y <= cylBase) return "stepped";
    if (!frame.inside(x, y)) return null;
    const V = frame.V(x);
    if (V < Math.min(Va, Vb) || V > Math.max(Va, Vb)) return null;
    const P = frame.P(y);
    const levels = stepVolumes(Va, Vb, steps);
    const i = levels.findIndex((_, k) => k > 0 && (V - levels[k - 1]) * (V - levels[k]) <= 0);
    const outside = pressureAt(levels[Math.max(1, i)]);
    const gas = pressureAt(V);
    if (P > Math.min(outside, gas) && P < Math.max(outside, gas)) return "gap";
    if (Math.abs(frame.y(outside) - y) < u(9)) return "stepped";
    return P < gas ? "slow" : null;
  });
  const { activeKey, pointer } = hover;

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const { slow, stepped } = at(time);

    // ── Cylinders ──
    const cylinder = (r: Rect, V: number, P: number, color: string, strong: boolean, title: string) => {
      const loadMax = u(34);
      const unit = (r.base - r.top - loadMax - u(8)) / (VOLUME.max / 1000);
      const pistonY = r.base - V * unit;
      ctx.fillStyle = hexToRgba(color, strong ? 0.32 : 0.18);
      ctx.fillRect(r.x, pistonY, r.w, r.base - pistonY);
      ctx.fillStyle = tokens.textDim;
      for (const d of dots) {
        ctx.beginPath();
        ctx.arc(r.x + u(4) + d.x * (r.w - u(8)), pistonY + u(5) + d.y * (r.base - pistonY - u(9)), u(1.6), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = color;
      ctx.fillRect(r.x, pistonY - u(5), r.w, u(5));
      // The block stands for the whole outside pressure.
      const load = (P / START.P) * loadMax;
      ctx.fillStyle = hexToRgba(tokens.textBright, 0.55);
      ctx.fillRect(r.x + r.w * 0.25, pistonY - u(5) - load, r.w * 0.5, load);
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(r.x, r.top);
      ctx.lineTo(r.x, r.base);
      ctx.lineTo(r.x + r.w, r.base);
      ctx.lineTo(r.x + r.w, r.top);
      ctx.stroke();
      drawLabel(ctx, title, r.x + r.w / 2, r.top - u(12), {
        bounds,
        color,
        align: "center",
        font: tokens.fontHudSmall,
        direction: "inherit",
      });
    };
    cylinder(cylinders[0], slow.V, slow.P, tokens.cyan, activeKey === "slow", t("slowTitle"));
    cylinder(cylinders[1], stepped.V, stepped.P, tokens.amber, activeKey === "stepped", `${t("stepsTitle")}: ${steps}`);

    // ── Diagram ──
    drawPvAxes(ctx, tokens, frame, bounds);
    const start = { V: Va, P: pressureAt(Va) };
    const end = { V: Vb, P: pressureAt(Vb) };
    const passed = isothermalCurve(start, slow.V, 80);
    if (time > 0) {
      traceUnder(ctx, frame, passed);
      ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "slow" ? 0.38 : 0.2);
      ctx.fill();
    }
    if (stepped.stairs.length > 0) {
      traceUnder(ctx, frame, stepped.stairs);
      hatch(ctx, frame, tokens.amber, tokens.scale);
    }
    if (activeKey === "gap" && time > 0) {
      // Between the isotherm and the staircase: the work lost.
      const levels = stepped.levels;
      ctx.fillStyle = hexToRgba(tokens.textBright, 0.35);
      for (let i = 1; i <= stepped.done; i++) {
        const P = pressureAt(levels[i]);
        ctx.beginPath();
        ctx.moveTo(frame.x(levels[i - 1]), frame.y(P));
        for (const p of isothermalCurve({ V: levels[i - 1], P: pressureAt(levels[i - 1]) }, levels[i], 24)) {
          ctx.lineTo(frame.x(p.V), frame.y(p.P));
        }
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.strokeStyle = hexToRgba(tokens.cyan, 0.45);
    ctx.lineWidth = u(1.25);
    ctx.setLineDash([u(4), u(4)]);
    strokePath(ctx, frame, isothermalCurve({ V: 0.0085, P: pressureAt(0.0085) }, V_MAX, 100));
    ctx.setLineDash([]);
    ctx.lineJoin = "round";
    if (time > 0) {
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(activeKey === "slow" ? 4 : 2.5);
      strokePath(ctx, frame, passed);
    }
    if (stepped.stairs.length > 0) {
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(activeKey === "stepped" ? 3.5 : 2);
      strokePath(ctx, frame, [start, ...stepped.stairs]);
    }
    dot(ctx, frame.x(start.V), frame.y(start.P), u(5), tokens.textBright);
    dot(ctx, frame.x(end.V), frame.y(end.P), u(5), tokens.textBright);
    if (time > 0 && time < DURATION) dot(ctx, frame.x(slow.V), frame.y(slow.P), u(5), tokens.cyan);
    drawLabel(ctx, "300 K", frame.x(0.0085) + u(10), frame.y(pressureAt(0.0085)) + u(2), {
      bounds,
      color: tokens.cyan,
      font: tokens.fontHudSmall,
    });
    drawStateGuides(ctx, tokens, frame, pointer, bounds);
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION });
  const now = at(playback.time);
  const fullSlow = isothermalWork(GAS_N, GAS_T, Va, Vb);
  const fullStepped = steppedWork(GAS_N, GAS_T, Va, Vb, steps);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("slow"), value: signedJoules(now.slow.W), color: "var(--color-cyan)", guideKey: "slow" },
              { label: t("stepped"), value: signedJoules(now.stepped.W), color: "var(--color-amber)", guideKey: "stepped" },
              { label: t("gap"), value: `${Math.round(fullSlow - fullStepped)} J`, guideKey: "gap" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("steps")}
            guideKey="steps"
            value={steps}
            min={1}
            max={MAX_STEPS}
            step={1}
            onChange={setSteps}
            display={String(steps)}
          />
          <SceneSlider
            label={t("volume")}
            guideKey="volume"
            value={volume}
            min={VOLUME.min}
            max={VOLUME.max}
            step={1}
            onChange={setVolume}
            display={`${volume} L`}
          />
          <OptionRow
            guideKey="direction"
            label={t("direction")}
            options={[
              { key: "expand", label: t("expand") },
              { key: "compress", label: t("compress") },
            ]}
            value={direction}
            onChange={setDirection}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
