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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, pvFrame, strokePath } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { fillingLoop, type Filling } from "@/lib/physics/thermodynamics/dictionary-m3-1";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";

const FILLINGS: readonly Filling[] = ["helium", "air", "water"];
const V_MAX = 0.00108;
const P_MAX = 1_050_000;

/**
 * Dictionary figure (working substance, Carnot's theorem): the same cylinder
 * of one litre goes round a Carnot cycle filled with helium, air or water.
 * The loops and the work differ greatly, the efficiency not at all.
 */
export function ThreeFillingsScene() {
  const t = useTranslations("scenes.threeFillings");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.6, maxHeight: 400, minHeight: 300, initialWidth: 600, fullView: "fill" });
  const [filling, setFilling] = useState<Filling>("water");
  const [tHot, setTHot] = useState(450);
  const loops = { helium: fillingLoop("helium", tHot), air: fillingLoop("air", tHot), water: fillingLoop("water", tHot) };
  const now = loops[filling];
  const color = { helium: tokens.magenta, air: tokens.amber, water: tokens.cyan } as const;

  const u = (n: number) => n * tokens.scale;
  const frame = pvFrame({ left: u(42), top: u(28), width: width - u(42) - u(14), height: height - u(28) - u(30) }, V_MAX, P_MAX);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    let inside = false;
    const o = now.outline;
    for (let i = 0, j = o.length - 1; i < o.length; j = i++) {
      const [ax, ay, bx, by] = [frame.x(o[i].V), frame.y(o[i].P), frame.x(o[j].V), frame.y(o[j].P)];
      if (Math.hypot(x - ax, y - ay) < u(6)) return "top";
      if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
    }
    return inside ? "work" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const small = { bounds: { width, height }, color: tokens.textLabel, font: tokens.fontHudSmall, scale: tokens.scale } as const;
    const bottom = frame.y(0);
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (const V of [0.25, 0.5, 0.75, 1]) strokeLine(ctx, frame.x(V / 1000), frame.top, frame.x(V / 1000), bottom);
    for (const bar of [2, 4, 6, 8, 10]) strokeLine(ctx, frame.left, frame.y(bar * 1e5), frame.left + frame.width, frame.y(bar * 1e5));
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, frame.left, frame.top, frame.left, bottom);
    strokeLine(ctx, frame.left, bottom, frame.left + frame.width, bottom);

    ctx.lineJoin = "round";
    for (const key of [...FILLINGS.filter((f) => f !== filling), filling]) {
      const chosen = key === filling;
      const { outline } = loops[key];
      if (chosen) {
        ctx.beginPath();
        outline.forEach((p, i) => (i === 0 ? ctx.moveTo(frame.x(p.V), frame.y(p.P)) : ctx.lineTo(frame.x(p.V), frame.y(p.P))));
        ctx.closePath();
        ctx.fillStyle = hexToRgba(color[key], activeKey === "work" ? 0.45 : 0.25);
        ctx.fill();
      }
      ctx.strokeStyle = chosen ? color[key] : hexToRgba(color[key], 0.45);
      ctx.lineWidth = u(chosen ? 2.5 : 1.25);
      ctx.setLineDash(chosen ? [] : [u(4), u(3)]);
      strokePath(ctx, frame, [...outline, outline[0]]);
      ctx.setLineDash([]);
    }
    now.corners.forEach((c) => dot(ctx, frame.x(c.V), frame.y(c.P), u(3.5), color[filling]));
    const peak = now.corners[0];
    if (activeKey === "top") dot(ctx, frame.x(peak.V), frame.y(peak.P), u(6), tokens.textBright);

    for (const bar of [0, 2, 4, 6, 8, 10]) drawLabel(ctx, String(bar), frame.left - u(6), frame.y(bar * 1e5), { ...small, align: "right" });
    const name = drawLabel(ctx, "V (L)", frame.left + frame.width, bottom + u(14), { ...small, align: "right" });
    for (const V of [0, 0.25, 0.5, 0.75, 1]) {
      const x = frame.x(V / 1000);
      if (x + u(16) < name.x) drawLabel(ctx, String(V), x, bottom + u(14), { ...small, align: "center" });
    }
    drawLabel(ctx, "P (bar)", u(6), frame.top - u(14), small);
    // The chosen filling, in the empty corner of the graph
    drawLabel(ctx, `${t(filling)}: ${now.work.toFixed(1)} J`, frame.left + frame.width - u(4), frame.y(8e5), {
      ...small, font: tokens.fontLabel, color: color[filling], align: "right", direction: "inherit", plate: tokens.bg,
    });
    if (pointer && frame.inside(pointer.x, pointer.y)) {
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      strokeLine(ctx, frame.left, pointer.y, pointer.x, pointer.y);
      strokeLine(ctx, pointer.x, pointer.y, pointer.x, bottom);
      ctx.setLineDash([]);
      const plate = { ...small, color: tokens.textBright, plate: tokens.bg1 };
      drawLabel(ctx, `${(frame.P(pointer.y) / 1e5).toFixed(1)} bar`, frame.left + u(4), pointer.y - u(10), plate);
      drawLabel(ctx, `${(frame.V(pointer.x) * 1000).toFixed(2)} L`, pointer.x, bottom - u(10), { ...plate, align: "center" });
    }
  });

  const J = (v: number) => `${v < 100 ? v.toFixed(1) : v.toFixed(0)} J`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("heatIn"), value: J(now.heatIn), color: "var(--color-red)", guideKey: "heatIn" },
              { label: t("work"), value: J(now.work), color: "var(--color-mint)", guideKey: "work" },
              { label: t("heatOut"), value: J(now.heatOut), color: "var(--color-blue)", guideKey: "heatOut" },
              { label: t("top"), value: `${(now.top / 1e5).toFixed(1)} bar`, guideKey: "top" },
              { label: t("efficiency"), value: `${(now.efficiency * 100).toFixed(1)} %`, guideKey: "efficiency" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow guideKey="filling" label={t("filling")} value={filling} onChange={setFilling} options={FILLINGS.map((key) => ({ key, label: t(key) }))} />
          <SceneSlider label={t("hot")} guideKey="hot" value={tHot} min={385} max={450} step={5} onChange={setTHot} display={`${tHot} K`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
