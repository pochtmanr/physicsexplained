"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { LEVEL_TRAP, levelOccupation, levelSpacing, trapCriticalTemperature, type Counting } from "@/lib/physics/thermodynamics/dictionary-m8b-1";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, fromX } from "./m43-kit";
import { ticks } from "./m53-kit";

const { atoms: N, hertz } = LEVEL_TRAP;
const LEVELS = 61;
const FLOOR = -0.4;

/**
 * Bose–Einstein condensate, dictionary figure: 2,000 atoms on the levels of a
 * trap. Counted as bosons they pile up on the lowest level while kT is still
 * many levels high; counted as atoms with names they never do.
 */
export function TrapLevelsScene() {
  const t = useTranslations("scenes.trapLevels");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 400, minHeight: 300, initialWidth: 620, fullView: "fill",
  });
  const [nano, setNano] = useState(30);
  const [rule, setRule] = useState<Counting>("bosons");
  const thermal = (nano * 1e-9) / levelSpacing(hertz);
  const counts = useMemo(() => levelOccupation(rule, N, thermal, LEVELS), [rule, thermal]);
  const fullest = counts.reduce((best, c, k) => (k > 0 && c > counts[best] ? k : best), 1);

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(46), right: width - u(14), top: u(30), bottom: height - u(40), x: [-1.5, 61], y: [FLOOR, 3.5] };
  const color = rule === "bosons" ? tokens.cyan : tokens.amber;

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (!inPlot(plot, px, py)) return null;
    if (px < toX(plot, 0.5)) return "lowest";
    if (Math.abs(px - toX(plot, thermal)) < u(6)) return "thermal";
    return "fullest";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, {
      bounds, xTicks: ticks(0, 60, 10), yTicks: [0, 1, 2, 3].map((v) => ({ at: v, text: (10 ** v).toLocaleString("en-US") })),
      title: t("atomsAxis"), xTitle: t("levelAxis"),
    });

    const X = toX(plot, thermal);
    ctx.strokeStyle = activeKey === "thermal" ? tokens.magenta : hexToRgba(tokens.magenta, 0.7);
    ctx.lineWidth = u(activeKey === "thermal" ? 2.6 : 1.5);
    ctx.setLineDash([u(5), u(4)]);
    strokeLine(ctx, X, plot.top, X, plot.bottom);
    ctx.setLineDash([]);

    const bar = Math.max(1.5, ((plot.right - plot.left) / 62) * 0.55);
    counts.forEach((c, k) => {
      const v = Math.log10(Math.max(c, 1e-6));
      if (v <= FLOOR) return;
      const strong = (activeKey === "lowest" && k === 0) || (activeKey === "fullest" && k === fullest);
      ctx.fillStyle = strong ? tokens.textBright : k === 0 ? color : hexToRgba(color, 0.6);
      const w = k === 0 ? bar * 1.5 : bar;
      ctx.fillRect(toX(plot, k) - w / 2, toY(plot, v), w, plot.bottom - toY(plot, v));
    });

    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const opts = { bounds, font: tokens.fontHudSmall, scale: tokens.scale, direction: "inherit" as const };
    placeLabel(ctx, `${t("lowest")}: ${Math.round(counts[0]).toLocaleString("en-US")}`, [
      { x: toX(plot, 1.2), y: Math.max(plot.top + u(8), toY(plot, Math.max(2.1, Math.log10(Math.max(1, counts[0]))))) },
    ], { ...opts, color, plate: tokens.bg1 }, taken);
    placeLabel(ctx, t("kT"), [
      { x: X + u(6), y: plot.top + u(30) }, { x: X + u(6), y: plot.top + u(48) },
    ], { ...opts, color: tokens.magenta, plate: tokens.bg1 }, taken);

    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      const k = Math.min(LEVELS - 1, Math.max(0, Math.round(fromX(plot, pointer.x))));
      drawLabel(ctx, `${k}: ${Number(counts[k].toPrecision(3))}`, toX(plot, k), Math.max(plot.top + u(10), pointer.y - u(14)), {
        ...opts, color: tokens.textBright, plate: tokens.bg1, align: "center", direction: "ltr",
      });
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("lowest"), value: `${counts[0] < 10 ? counts[0].toFixed(1) : Math.round(counts[0]).toLocaleString("en-US")} (${((100 * counts[0]) / N).toFixed(counts[0] < 100 ? 1 : 0)}%)`, color: rule === "bosons" ? "var(--color-cyan)" : "var(--color-amber)", guideKey: "lowest" },
            { label: t("fullest"), value: `${Math.round(counts[fullest])}`, guideKey: "fullest" },
            { label: t("thermal"), value: t("levels", { n: thermal.toFixed(1) }), color: "var(--color-magenta)", guideKey: "thermal" },
            { label: t("critical"), value: `${(trapCriticalTemperature(N, hertz) * 1e9).toFixed(0)} nK`, guideKey: "critical" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={nano} min={5} max={80} step={1} onChange={setNano} display={`${nano} nK`} />
        <ChoiceRow guideKey="rule" label={t("rule")} value={rule} onChange={setRule} options={[{ key: "bosons", label: t("bosons") }, { key: "named", label: t("named") }]} />
      </SceneControlGroup>
    </SceneShell>
  );
}
