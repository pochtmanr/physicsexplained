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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ChoiceRow } from "@/components/physics/dictionary-thermodynamics/m14-choice-row";
import { drawGraph, drawReading, makeGraph, trace } from "@/components/physics/engine-cycles/graph-kit";
import { MAMMAL_METABOLISM } from "@/lib/physics/thermodynamics/mammal-metabolism";
import { FITTED_EXPONENT, NAMED_MAMMALS, metabolicPower, metabolicScatter } from "@/lib/physics/thermodynamics/life-figures";

const MASS = { min: 0.001, max: 10000, log: true } as const;
const POWER = { min: 0.01, max: 10000, log: true } as const;
const TICKS = [0.01, 1, 100, 10000];
/** The mass slider moves evenly on the logarithmic axis. */
const LOG_MIN = -2.7;
const LOG_MAX = 3.7;

const EXPONENTS = { surface: 2 / 3, fit: FITTED_EXPONENT, kleiber: 3 / 4, proportional: 1 } as const;
type ExponentId = keyof typeof EXPONENTS;

const three = (v: number) => (v >= 1000 ? Math.round(v).toLocaleString("en-US") : String(Number(v.toPrecision(v >= 1 ? 3 : 2))));
const massText = (kg: number) => (kg < 1 ? `${three(kg * 1000)} g` : `${three(kg)} kg`);

/**
 * FIG.33b — resting power against mass for 422 mammals, both axes by powers
 * of ten, and the best straight line with a chosen exponent.
 */
export function MetabolicScalingScene() {
  const t = useTranslations("scenes.metabolicScaling");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.62, maxHeight: 440, minHeight: 320, fullView: "fill" });
  const [id, setId] = useState<ExponentId>("fit");
  const [logMass, setLogMass] = useState(1.85);
  const exponent = EXPONENTS[id];
  const mass = 10 ** logMass;
  const power = metabolicPower(mass, exponent);

  const u = (n: number) => n * tokens.scale;
  const left = u(50);
  const top = u(28);
  const graph = makeGraph({ left, top, width: width - left - u(16), height: height - top - u(40) }, MASS, POWER);
  const named = Object.entries(NAMED_MAMMALS) as [keyof typeof NAMED_MAMMALS, number][];

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!graph.inside(x, y)) return null;
    if (Math.hypot(x - graph.x(mass), y - graph.y(power)) < u(10)) return "power";
    if (Math.abs(y - graph.y(metabolicPower(graph.X(x), exponent))) < u(7)) return "exponent";
    return "scatter";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (...keys: string[]) => activeKey !== null && keys.includes(activeKey);
    drawGraph(ctx, tokens, graph, { x: TICKS, y: TICKS }, { x: t("massAxis"), y: t("powerAxis") }, bounds);

    // ---- Every mammal of the data set ----
    ctx.fillStyle = hexToRgba(tokens.amber, on("scatter") ? 0.95 : on("exponent", "power") ? 0.3 : 0.55);
    const r = u(on("scatter") ? 2.6 : 2);
    for (const [m, p] of MAMMAL_METABOLISM) {
      ctx.beginPath();
      ctx.arc(graph.x(m), graph.y(p), r, 0, Math.PI * 2);
      ctx.fill();
    }

    // ---- The line, and the spread around it ----
    const ends = [MASS.min, MASS.max] as const;
    const spread = metabolicScatter(exponent);
    ctx.save();
    ctx.beginPath();
    ctx.rect(graph.left, graph.top, graph.width, graph.height);
    ctx.clip();
    if (on("scatter")) {
      ctx.strokeStyle = hexToRgba(tokens.cyan, 0.7);
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(5), u(4)]);
      for (const f of [spread, 1 / spread]) {
        trace(ctx, graph, ends.map((m) => [m, metabolicPower(m, exponent) * f] as const));
        ctx.stroke();
      }
      ctx.setLineDash([]);
    }
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("exponent") ? 3.5 : 2);
    trace(ctx, graph, ends.map((m) => [m, metabolicPower(m, exponent)] as const));
    ctx.stroke();
    ctx.restore();

    // ---- The chosen mass ----
    const px = graph.x(mass);
    const py = graph.y(power);
    if (graph.inside(px, py)) {
      ctx.strokeStyle = hexToRgba(tokens.textBright, 0.6);
      ctx.lineWidth = u(on("mass") ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(graph.left, py);
      ctx.lineTo(px, py);
      ctx.lineTo(px, graph.top + graph.height);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(px, py, u(5), 0, Math.PI * 2);
      ctx.fill();
      if (on("power", "perKilogram", "mass")) drawFocusRing(ctx, px, py, u(11), tokens.textBright, tokens.scale);
    }

    // ---- Three animals by name ----
    for (const [name, index] of named) {
      const [m, p] = MAMMAL_METABOLISM[index];
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(graph.x(m), graph.y(p), u(4.5), 0, Math.PI * 2);
      ctx.stroke();
      drawLabel(ctx, t(name), graph.x(m) - u(8), graph.y(p) - u(12), {
        bounds,
        align: "right",
        color: tokens.textBright,
        font: tokens.fontHudSmall,
        plate: tokens.bg,
        scale: tokens.scale,
        direction: "inherit",
      });
    }
    drawReading(ctx, tokens, graph, pointer, (m, p) => ({ x: massText(m), y: `${three(p)} W` }), bounds);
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
              { label: t("power"), value: `${three(power)} W`, color: "var(--color-cyan)", guideKey: "power" },
              { label: t("perKilogram"), value: `${three(power / mass)} W/kg`, guideKey: "perKilogram" },
              { label: t("scatter"), value: `× ${metabolicScatter(exponent).toFixed(2)}`, color: "var(--color-amber)", guideKey: "scatter" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="exponent"
            label={t("exponent")}
            options={(Object.keys(EXPONENTS) as ExponentId[]).map((key) => ({ key, label: t(key) }))}
            value={id}
            onChange={setId}
          />
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={logMass}
            min={LOG_MIN}
            max={LOG_MAX}
            step={0.05}
            onChange={setLogMass}
            display={massText(mass)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
