"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  PATH_GASES, PATH_RANGE, lengthText, pathState, pressureText, scientific, tenPower,
} from "@/lib/physics/thermodynamics/dictionary-m5-2";
import { hollowDot, strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate, fromX } from "./m43-kit";

type Gas = (typeof PATH_GASES)[number];
const SYMBOL: Record<Gas, string> = { hydrogen: "H₂", helium: "He", nitrogen: "N₂", carbonDioxide: "CO₂" };
const VESSELS = { "1 µm": 1e-6, "1 cm": 1e-2, "1 m": 1 } as const;
type Vessel = keyof typeof VESSELS;
const Y_TICKS: readonly (readonly [number, string])[] = [[-9, "1 nm"], [-6, "1 µm"], [-3, "1 mm"], [0, "1 m"], [3, "1 km"]];

/**
 * Mean free path, dictionary figure: its length against the pressure, from a
 * good vacuum to 100 bar, beside the distance between neighbours and the size
 * of the vessel. Both axes are logarithmic.
 */
export function FreePathScaleScene() {
  const t = useTranslations("scenes.freePathScale");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.64, maxHeight: 430, minHeight: 330, initialWidth: 640, fullView: "fill",
  });
  const [gas, setGas] = useState<Gas>("nitrogen");
  const [log, setLog] = useState(5);
  const [vesselKey, setVesselKey] = useState<Vessel>("1 cm");
  const vessel = VESSELS[vesselKey];
  const pressure = 10 ** log;
  const now = pathState(gas, pressure);
  const ratio = now.path / vessel;

  const u = (n: number) => n * tokens.scale;
  const [from, to] = PATH_RANGE.map(Math.log10) as [number, number];
  const plot: Plot = { left: u(42), right: width - u(16), top: u(32), bottom: height - u(40), x: [from, to], y: [-10, 5] };
  const curves = [
    { key: "path", color: tokens.mint, f: (x: number) => Math.log10(pathState(gas, 10 ** x).path) },
    { key: "spacing", color: tokens.cyan, f: (x: number) => Math.log10(pathState(gas, 10 ** x).spacing) },
    { key: "vessel", color: tokens.amber, f: () => Math.log10(vessel) },
  ] as const;
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const near = curves
      .map((c) => ({ key: c.key, d: Math.abs(y - toY(plot, c.f(fromX(plot, x)))) }))
      .reduce((a, b) => (b.d < a.d ? b : a));
    if (near.d <= u(9)) return near.key;
    return Math.abs(x - toX(plot, log)) <= u(7) ? "pressure" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- Pressures at which molecules cross the vessel without meeting ----
    const meet = Math.min(to, Math.max(from, Math.log10(pathState(gas, 1).path / vessel)));
    ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "ratio" || activeKey === "vessel" ? 0.24 : 0.12);
    ctx.fillRect(plot.left, plot.top, toX(plot, meet) - plot.left, plot.bottom - plot.top);
    drawAxes(ctx, tokens, plot, {
      bounds,
      xTicks: [-6, -3, 0, 3, 6].map((at) => ({ at, text: tenPower(at) })),
      yTicks: Y_TICKS.map(([at, text]) => ({ at, text })),
      title: t("lengthAxis"),
      xTitle: t("pressureAxis"),
    });

    const picked = curves.some((c) => c.key === activeKey);
    for (const { key, color, f } of curves) {
      ctx.strokeStyle = hexToRgba(color, picked && activeKey !== key ? 0.4 : 1);
      ctx.lineWidth = u(activeKey === key ? 3.4 : key === "path" ? 2.4 : 1.6);
      ctx.setLineDash(key === "vessel" ? [u(6), u(4)] : key === "spacing" ? [u(2), u(3)] : []);
      strokeLine(ctx, plot.left, toY(plot, f(from)), plot.right, toY(plot, f(to)));
      ctx.setLineDash([]);
    }

    const X = toX(plot, log);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "pressure" ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    strokeLine(ctx, X, plot.bottom, X, Math.max(plot.top, toY(plot, Math.max(Math.log10(now.path), Math.log10(vessel)))));
    ctx.setLineDash([]);
    hollowDot(ctx, X, toY(plot, Math.log10(now.spacing)), u(4), tokens.cyan, tokens.bg1, u(2));
    hollowDot(ctx, X, toY(plot, Math.log10(now.path)), u(5.5), tokens.mint, tokens.bg1, u(2.5));

    // ---- Names, in the corner of high pressure and long paths, which stays empty ----
    const font = tokens.fontHudSmall;
    ctx.font = font;
    const names = curves.map((c) => t(`names.${c.key}`));
    const x = plot.right - u(6) - Math.max(...names.map((n) => ctx.measureText(n).width));
    curves.forEach(({ key, color }, i) => {
      const y = plot.top + u(10 + 15 * i);
      drawLabel(ctx, names[i]!, x, y, { bounds, font, color, plate: tokens.bg1, scale: tokens.scale, direction: "inherit" });
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2);
      ctx.setLineDash(key === "vessel" ? [u(6), u(4)] : key === "spacing" ? [u(2), u(3)] : []);
      strokeLine(ctx, x - u(24), y, x - u(7), y);
      ctx.setLineDash([]);
    });
    if (pointer && (activeKey === "path" || activeKey === "spacing")) {
      const at = fromX(plot, pointer.x);
      const c = curves.find((k) => k.key === activeKey)!;
      drawPlate(ctx, tokens, plot, at, c.f(at), `${pressureText(10 ** at)} · ${lengthText(10 ** c.f(at))}`, c.color, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("path"), value: lengthText(now.path), color: "var(--color-mint)", guideKey: "path" },
            { label: t("spacing"), value: lengthText(now.spacing), color: "var(--color-cyan)", guideKey: "spacing" },
            { label: t("hits"), value: `${scientific(now.hits)} /s`, guideKey: "hits" },
            { label: t("ratio"), value: scientific(ratio), color: "var(--color-amber)", guideKey: "ratio" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("pressure")} guideKey="pressure" value={log} min={from} max={to} step={0.1} onChange={setLog} display={pressureText(pressure)} />
        <ChoiceRow guideKey="vessel" label={t("vessel")} options={(Object.keys(VESSELS) as Vessel[]).map((key) => ({ key, label: key }))} value={vesselKey} onChange={setVesselKey} />
        <ChoiceRow guideKey="gas" label={t("gas")} options={PATH_GASES.map((key) => ({ key, label: SYMBOL[key] }))} value={gas} onChange={setGas} />
      </SceneControlGroup>
    </SceneShell>
  );
}
