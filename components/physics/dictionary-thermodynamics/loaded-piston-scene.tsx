"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { STANDARD_ATMOSPHERE, liftPiston } from "@/lib/physics/thermodynamics/loaded-piston";
import { createRng } from "@/lib/physics/thermodynamics/random";

const AREA = 0.01;
const LOAD = { min: 0, max: 200 };
const RISE = { min: 0, max: 30 };
/** Height of the gas before it is heated, m (drawing only). */
const REST = 0.12;
const DV_MAX = 0.0033;
const P_MAX = 320_000;

/**
 * Dictionary, thermodynamic work — warmed gas raises a loaded piston of
 * 100 cm². On the graph its work is a rectangle, which divides into the part
 * that raises the load and the part that pushes the outside air back.
 */
export function LoadedPistonScene() {
  const t = useTranslations("scenes.loadedPiston");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 380,
    minHeight: 300,
    initialWidth: 600,
    fullView: "fill",
  });
  const [mass, setMass] = useState(50);
  const [rise, setRise] = useState(20);
  const lift = liftPiston(mass, AREA, rise / 100);
  const dots = useMemo(() => {
    const rng = createRng(311);
    return Array.from({ length: 60 }, () => ({ x: rng(), y: rng() }));
  }, []);

  const u = (n: number) => n * tokens.scale;
  const cylW = Math.min(width * 0.28, u(260));
  const cyl = { left: u(12), width: cylW, top: u(30), base: height - u(16) };
  const blockMax = u(46);
  const perMetre = (cyl.base - cyl.top - blockMax - u(10)) / (REST + RISE.max / 100);
  const pistonY = cyl.base - (REST + rise / 100) * perMetre;
  const plot = { left: cyl.left + cylW + u(52), right: width - u(14), top: u(30), bottom: height - u(30) };
  const x = (V: number) => plot.left + (V / DV_MAX) * (plot.right - plot.left);
  const y = (P: number) => plot.bottom - (P / P_MAX) * (plot.bottom - plot.top);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    if (px < cyl.left + cylW) {
      if (py < pistonY - u(6) && py > pistonY - u(6) - (mass / LOAD.max) * blockMax) return "load";
      return py > pistonY ? "pressure" : null;
    }
    if (Math.abs(py - y(lift.pressure)) < u(7) && px > plot.left && px < plot.right) return "pressure";
    if (px < plot.left || px > x(lift.dV) || py > plot.bottom) return null;
    if (py > y(STANDARD_ATMOSPHERE)) return "air";
    return py > y(lift.pressure) ? "load" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall };

    // ── Cylinder ──
    ctx.fillStyle = hexToRgba(tokens.textBright, activeKey === "pressure" ? 0.16 : 0.07);
    ctx.fillRect(cyl.left, pistonY, cylW, cyl.base - pistonY);
    ctx.fillStyle = tokens.textDim;
    for (const d of dots) {
      ctx.beginPath();
      ctx.arc(cyl.left + u(5) + d.x * (cylW - u(10)), pistonY + u(5) + d.y * (cyl.base - pistonY - u(10)), u(1.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillRect(cyl.left, pistonY - u(6), cylW, u(6));
    const block = (mass / LOAD.max) * blockMax;
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "load" ? 0.9 : 0.6);
    ctx.fillRect(cyl.left + cylW * 0.25, pistonY - u(6) - block, cylW * 0.5, block);
    // Where the piston stood before.
    const restY = cyl.base - REST * perMetre;
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    ctx.moveTo(cyl.left, restY);
    ctx.lineTo(cyl.left + cylW, restY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.moveTo(cyl.left, cyl.top);
    ctx.lineTo(cyl.left, cyl.base);
    ctx.lineTo(cyl.left + cylW, cyl.base);
    ctx.lineTo(cyl.left + cylW, cyl.top);
    ctx.stroke();
    drawLabel(ctx, "100 cm²", cyl.left + cylW / 2, cyl.top - u(14), { ...small, align: "center" });

    // ── Graph ──
    const pTicks = niceTicks(0, P_MAX / 1000, 4).ticks;
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const p of pTicks) {
      ctx.moveTo(plot.left, y(p * 1000));
      ctx.lineTo(plot.right, y(p * 1000));
    }
    for (const v of [1, 2, 3]) {
      ctx.moveTo(x(v / 1000), plot.top);
      ctx.lineTo(x(v / 1000), plot.bottom);
    }
    ctx.stroke();
    const xEnd = x(lift.dV);
    const yAir = y(STANDARD_ATMOSPHERE);
    const yGas = y(lift.pressure);
    ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "air" ? 0.45 : 0.24);
    ctx.fillRect(plot.left, yAir, xEnd - plot.left, plot.bottom - yAir);
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "load" ? 0.5 : 0.28);
    ctx.fillRect(plot.left, yGas, xEnd - plot.left, yAir - yGas);
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, plot.bottom);
    ctx.lineTo(plot.right, plot.bottom);
    ctx.stroke();
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(activeKey === "pressure" ? 4 : 2.5);
    ctx.beginPath();
    ctx.moveTo(plot.left, yGas);
    ctx.lineTo(xEnd, yGas);
    ctx.stroke();
    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(xEnd, yGas, u(4.5), 0, Math.PI * 2);
    ctx.fill();

    for (const p of pTicks) drawLabel(ctx, String(p), plot.left - u(6), y(p * 1000), { ...small, align: "right" });
    const name = drawLabel(ctx, "ΔV (L)", plot.right, plot.bottom + u(14), { ...small, align: "right" });
    for (const v of [0, 1, 2, 3]) {
      if (x(v / 1000) + u(8) < name.x) drawLabel(ctx, String(v), x(v / 1000), plot.bottom + u(14), { ...small, align: "center" });
    }
    drawLabel(ctx, "P (kPa)", plot.left, plot.top - u(14), small);
    // Names inside the two parts, where they fit.
    const inside = (text: string, top: number, bottom: number, color: string) => {
      ctx.save();
      ctx.font = tokens.fontHudSmall;
      const w = ctx.measureText(text).width;
      ctx.restore();
      if (xEnd - plot.left < w + u(16) || bottom - top < u(18)) return;
      drawLabel(ctx, text, (plot.left + xEnd) / 2, (top + bottom) / 2, { ...small, color, align: "center", direction: "inherit" });
    };
    inside(t("loadName"), yGas, yAir, tokens.textBright);
    inside(t("airName"), yAir, plot.bottom, tokens.textBright);
  });

  const J = (v: number) => `${v.toFixed(0)} J`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("pressure"), value: `${(lift.pressure / 1000).toFixed(0)} kPa`, guideKey: "pressure" },
              { label: t("load"), value: J(lift.onLoad), color: "var(--color-cyan)", guideKey: "load" },
              { label: t("air"), value: J(lift.onAir), color: "var(--color-amber)", guideKey: "air" },
              { label: t("work"), value: J(lift.work), guideKey: "work" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("mass")} guideKey="mass" value={mass} min={LOAD.min} max={LOAD.max} step={5} onChange={setMass} display={`${mass} kg`} />
          <SceneSlider label={t("rise")} guideKey="rise" value={rise} min={RISE.min} max={RISE.max} step={1} onChange={setRise} display={`${rise} cm`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
