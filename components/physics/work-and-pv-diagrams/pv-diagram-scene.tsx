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
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { MONATOMIC } from "@/lib/physics/thermodynamics/calorimetry";
import { START, processOutcome } from "@/lib/physics/thermodynamics/pv-paths";
import { isothermalCurve, processCurve, type ProcessKind } from "@/lib/physics/thermodynamics/pv-plot";
import {
  clamp,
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
  useCanvasDrag,
} from "./pv-kit";

const KINDS: readonly ProcessKind[] = ["isobaric", "isothermal", "adiabatic", "isochoric"];
const V_MAX = 0.03;
const P_MAX = 500_000;
/** Range of the end volume, L, and of the end pressure of an isochore, kPa. */
const VOLUME = { min: 7, max: 28 };
const PRESSURE = { min: 50, max: 450 };

/**
 * FIG.07a — one mole of a monatomic ideal gas on the pressure–volume plane.
 * From 10 L and 300 K it follows one of the four named processes to an end
 * point the reader sets. The area under the path is the work of the gas.
 */
export function PvDiagramScene() {
  const t = useTranslations("scenes.pvDiagram");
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
  const [kind, setKind] = useState<ProcessKind>("isothermal");
  const [volume, setVolume] = useState(25);
  const [pressure, setPressure] = useState(100);
  const isochoric = kind === "isochoric";
  const target = isochoric ? pressure * 1000 : volume / 1000;
  const out = processOutcome(kind, START, target);

  const u = (n: number) => n * tokens.scale;
  const frame = pvFrame(
    { left: u(40), top: u(28), width: width - u(40) - u(14), height: height - u(28) - u(28) },
    V_MAX,
    P_MAX,
  );
  const ex = frame.x(out.end.V);
  const ey = frame.y(out.end.P);

  const drag = useCanvasDrag(
    (x, y) => Math.hypot(x - ex, y - ey) < u(22),
    (x, y) => {
      if (isochoric) setPressure(Math.round(clamp(frame.P(y) / 1000, PRESSURE.min, PRESSURE.max) / 5) * 5);
      else setVolume(Math.round(clamp(frame.V(x) * 1000, VOLUME.min, VOLUME.max) * 2) / 2);
    },
  );

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - ex, y - ey) < u(14)) return "end";
    if (!frame.inside(x, y)) return null;
    const curve = processCurve(kind, START, target, { gamma: MONATOMIC.gamma });
    if (curve.some((p) => Math.hypot(frame.x(p.V) - x, frame.y(p.P) - y) < u(9))) return "process";
    const V = frame.V(x);
    if (isochoric || V < Math.min(START.V, out.end.V) || V > Math.max(START.V, out.end.V)) return null;
    return frame.P(y) < processOutcome(kind, START, V).end.P ? "work" : null;
  });
  const { activeKey, pointer } = hover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawPvAxes(ctx, tokens, frame, bounds);

    const curve = processCurve(kind, START, target, { gamma: MONATOMIC.gamma, steps: 80 });
    const compressing = out.W < 0;
    const color = compressing ? tokens.magenta : tokens.cyan;

    // The work: plain for an expansion, hatched for a compression.
    if (!isochoric) {
      traceUnder(ctx, frame, curve);
      ctx.fillStyle = hexToRgba(color, activeKey === "work" ? 0.38 : 0.2);
      ctx.fill();
      if (compressing) hatch(ctx, frame, color, tokens.scale);
    }

    // The 300 K isotherm, for comparison.
    ctx.strokeStyle = hexToRgba(tokens.amber, 0.75);
    ctx.lineWidth = u(1.25);
    ctx.setLineDash([u(4), u(4)]);
    strokePath(ctx, frame, isothermalCurve({ V: 0.0055, P: (START.P * START.V) / 0.0055 }, V_MAX, 80));
    ctx.setLineDash([]);

    ctx.strokeStyle = color;
    ctx.lineWidth = u(activeKey === "process" ? 4 : 2.5);
    ctx.lineJoin = "round";
    strokePath(ctx, frame, curve);
    const m = curve[44];
    const n = curve[45];
    if (Math.hypot(ex - frame.x(START.V), ey - frame.y(START.P)) > u(30)) {
      drawHead(ctx, frame.x(m.V), frame.y(m.P), Math.atan2(frame.y(n.P) - frame.y(m.P), frame.x(n.V) - frame.x(m.V)), u(11), color);
    }

    const sx = frame.x(START.V);
    const sy = frame.y(START.P);
    dot(ctx, sx, sy, u(5), tokens.textBright);
    dot(ctx, ex, ey, u(7), color);
    dot(ctx, ex, ey, u(3), tokens.bg);
    if (activeKey === "end" || activeKey === "temperature") drawFocusRing(ctx, ex, ey, u(13), tokens.textBright, tokens.scale);

    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale, direction: "inherit" as const };
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    placeLabel(ctx, t("start"), [{ x: sx - u(9), y: sy + u(14), align: "right" }], { ...plate, color: tokens.textBright }, taken);
    placeLabel(
      ctx,
      t("end"),
      [
        { x: ex + u(10), y: ey - u(13) },
        { x: ex - u(10), y: ey - u(13), align: "right" },
        { x: ex + u(12), y: ey + u(13) },
      ],
      { ...plate, color },
      taken,
    );
    if (!isochoric) {
      const mid = curve[40];
      if (Math.abs(ex - sx) > u(80)) {
        placeLabel(
          ctx,
          `W = ${signedJoules(out.W)}`,
          [{ x: frame.x((START.V + out.end.V) / 2), y: frame.y(mid.P * 0.4), align: "center" }],
          { ...plate, direction: "ltr", color: tokens.textBright },
          taken,
        );
      }
    }
    placeLabel(
      ctx,
      "300 K",
      [0.018, 0.0235, 0.0135, 0.0065].map((V) => ({ x: frame.x(V) + u(2), y: frame.y((START.P * START.V) / V) - u(12) })),
      { ...plate, direction: "ltr", color: tokens.amber },
      taken,
    );
    drawStateGuides(ctx, tokens, frame, pointer, bounds);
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
            style={{ width, height, ...drag.style }}
            {...drag.handlers}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "W", value: signedJoules(out.W), color: "var(--color-cyan)", guideKey: "work" },
              { label: "Q", value: signedJoules(out.Q), guideKey: "heat" },
              { label: "ΔU", value: signedJoules(out.dU), guideKey: "energy" },
              { label: t("temperature"), value: `${out.T.toFixed(0)} K`, color: "var(--color-amber)", guideKey: "temperature" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <OptionRow
            guideKey="process"
            label={t("process")}
            options={KINDS.map((key) => ({ key, label: t(`kinds.${key}`) }))}
            value={kind}
            onChange={setKind}
          />
          {isochoric ? (
            <SceneSlider
              label={t("endPressure")}
              guideKey="end"
              value={pressure}
              min={PRESSURE.min}
              max={PRESSURE.max}
              step={5}
              onChange={setPressure}
              display={`${pressure} kPa`}
            />
          ) : (
            <SceneSlider
              label={t("endVolume")}
              guideKey="end"
              value={volume}
              min={VOLUME.min}
              max={VOLUME.max}
              step={0.5}
              onChange={setVolume}
              display={`${volume.toFixed(1)} L`}
            />
          )}
        </SceneControlGroup>
      </div>
    </div>
  );
}
