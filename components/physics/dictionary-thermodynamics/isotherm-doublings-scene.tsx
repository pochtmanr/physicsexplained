"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  dot,
  drawHead,
  drawPvAxes,
  drawStateGuides,
  hatch,
  placeLabel,
  pvFrame,
  signedJoules,
  strokePath,
  traceUnder,
} from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { doublingStrips, workPerDoubling } from "@/lib/physics/thermodynamics/named-processes";
import { isothermalWork } from "@/lib/physics/thermodynamics/processes";
import { gasState } from "@/lib/physics/thermodynamics/pv-paths";
import { isothermalCurve } from "@/lib/physics/thermodynamics/pv-plot";

const V_MAX = 0.045;
const P_MAX = 500_000;
const VOLUME = { min: 8, max: 40 };
const FAMILY = [150, 300, 450];

/** The isotherm of one mole at T between two volumes. */
const arc = (T: number, Va: number, Vb: number) => isothermalCurve(gasState(T, Va), Vb, 60);

/**
 * Dictionary figure (isothermal process): one mole of ideal gas changes its
 * volume at constant temperature. The area under the hyperbola is cut at every
 * doubling of the volume, and all complete strips have the same area, nRT ln 2.
 */
export function IsothermDoublingsScene() {
  const t = useTranslations("scenes.isothermDoublings");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 290,
    initialWidth: 600,
    fullView: "fill",
  });
  const [temp, setTemp] = useState(300);
  const [from, setFrom] = useState(10);
  const [to, setTo] = useState(40);
  const Va = from / 1000;
  const Vb = to / 1000;
  const a = gasState(temp, Va);
  const b = gasState(temp, Vb);
  const W = Va === Vb ? 0 : isothermalWork(1, temp, Va, Vb);
  const strips = doublingStrips(temp, Va, Vb);

  const u = (n: number) => n * tokens.scale;
  const frame = pvFrame(
    { left: u(40), top: u(28), width: width - u(40) - u(14), height: height - u(28) - u(28) },
    V_MAX,
    P_MAX,
  );
  const lo = Math.min(Va, Vb);
  const hi = Math.max(Va, Vb);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - frame.x(Va), y - frame.y(a.P)) < u(12)) return "from";
    if (Math.hypot(x - frame.x(Vb), y - frame.y(b.P)) < u(12)) return "to";
    if (!frame.inside(x, y)) return null;
    const V = frame.V(x);
    if (V < 0.002) return null;
    const curve = frame.y(gasState(temp, V).P);
    if (Math.abs(y - curve) < u(8)) return "temperature";
    return V > lo && V < hi && y > curve ? "work" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    drawPvAxes(ctx, tokens, frame, bounds);
    const color = W < 0 ? tokens.magenta : tokens.cyan;

    strips.forEach((s, i) => {
      traceUnder(ctx, frame, arc(temp, s.from, s.to));
      ctx.fillStyle = hexToRgba(color, (i % 2 ? 0.14 : 0.28) + (on("work") || on("doubling") ? 0.14 : 0));
      ctx.fill();
      if (W < 0) hatch(ctx, frame, color, tokens.scale);
    });
    ctx.strokeStyle = hexToRgba(color, 0.8);
    ctx.lineWidth = 1;
    for (const s of strips) {
      ctx.beginPath();
      for (const V of [s.from, s.to]) {
        ctx.moveTo(frame.x(V), frame.y(0));
        ctx.lineTo(frame.x(V), frame.y(gasState(temp, V).P));
      }
      ctx.stroke();
    }

    // Isotherms of three round temperatures, for comparison.
    ctx.strokeStyle = hexToRgba(tokens.amber, 0.6);
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(3), u(4)]);
    for (const T of FAMILY) if (T !== temp) strokePath(ctx, frame, arc(T, gasState(T, 1).P / P_MAX, V_MAX));
    ctx.setLineDash([]);

    // The isotherm of the gas: thin along its whole length, thick where it goes.
    ctx.strokeStyle = hexToRgba(color, 0.6);
    ctx.lineWidth = u(on("temperature") ? 2.5 : 1.25);
    strokePath(ctx, frame, arc(temp, gasState(temp, 1).P / P_MAX, V_MAX));
    ctx.strokeStyle = color;
    ctx.lineWidth = u(on("temperature") ? 4 : 2.75);
    if (W !== 0) {
      const path = arc(temp, Va, Vb);
      strokePath(ctx, frame, path);
      const m = path[Math.floor(path.length * 0.55)];
      const n = path[Math.floor(path.length * 0.55) + 1];
      if (Math.abs(frame.x(Vb) - frame.x(Va)) > u(40)) {
        drawHead(ctx, frame.x(m.V), frame.y(m.P), Math.atan2(frame.y(n.P) - frame.y(m.P), frame.x(n.V) - frame.x(m.V)), u(11), color);
      }
    }
    dot(ctx, frame.x(Va), frame.y(a.P), u(5), tokens.textBright);
    dot(ctx, frame.x(Vb), frame.y(b.P), u(6.5), color);
    dot(ctx, frame.x(Vb), frame.y(b.P), u(2.75), tokens.bg);
    if (on("from")) drawFocusRing(ctx, frame.x(Va), frame.y(a.P), u(12), tokens.textBright, tokens.scale);
    if (on("to") || on("pressure")) drawFocusRing(ctx, frame.x(Vb), frame.y(b.P), u(13), tokens.textBright, tokens.scale);

    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale };
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    for (const s of strips) {
      const text = `${Math.round(s.work)} J`;
      ctx.font = tokens.fontHudSmall;
      if (frame.x(s.to) - frame.x(s.from) < ctx.measureText(text).width + u(12)) continue;
      const low = gasState(temp, s.to).P;
      placeLabel(
        ctx,
        text,
        [{ x: (frame.x(s.from) + frame.x(s.to)) / 2, y: Math.min(frame.y(low / 2), frame.y(0) - u(9)), align: "center" }],
        { ...plate, color: tokens.textBright },
        taken,
      );
    }
    placeLabel(
      ctx,
      `${temp} K`,
      [
        { x: frame.x(lo) + u(9), y: frame.y(gasState(temp, lo).P) - u(10) },
        { x: frame.x(lo) + u(9), y: frame.y(gasState(temp, lo).P) - u(24) },
      ],
      { ...plate, color },
      taken,
    );
    for (const T of FAMILY) {
      if (T === temp) continue;
      placeLabel(
        ctx,
        `${T} K`,
        [130_000, 210_000, 300_000, 400_000].map((P) => ({ x: frame.x(gasState(T, 1).P / P), y: frame.y(P), align: "center" as const })),
        { ...plate, color: tokens.amber },
        taken,
      );
    }
    drawStateGuides(ctx, tokens, frame, pointer, bounds);
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "W = Q", value: signedJoules(W), color: "var(--color-cyan)", guideKey: "work" },
              { label: "ΔU", value: "0 J", guideKey: "energy" },
              { label: t("doubling"), value: `${Math.round(workPerDoubling(temp))} J`, guideKey: "doubling" },
              { label: t("pressure"), value: `${(b.P / 1000).toFixed(0)} kPa`, guideKey: "pressure" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={temp}
            min={150}
            max={450}
            step={10}
            onChange={setTemp}
            display={`${temp} K`}
          />
          <SceneSlider label={t("from")} guideKey="from" value={from} min={VOLUME.min} max={VOLUME.max} step={1} onChange={setFrom} display={`${from} L`} />
          <SceneSlider label={t("to")} guideKey="to" value={to} min={VOLUME.min} max={VOLUME.max} step={1} onChange={setTo} display={`${to} L`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
