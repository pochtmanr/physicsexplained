"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, mixHex, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { balloonState, warmedCubicMetre } from "@/lib/physics/thermodynamics/dictionary-m5-1";
import { strokeLine } from "./heat-kit";
import { SceneShell, drawGuides, drawPlotFrame, inPlot, toX, toY, type Plot } from "./m33-kit";
import { traceIn } from "./m44-kit";
import { gasDots } from "./m51-kit";

const OUTSIDE = ["0", "15", "30"] as const;
type Outside = (typeof OUTSIDE)[number];
const HOTTEST = 120;
const DOTS = gasDots(90);

/**
 * Charles's law, dictionary figure: a balloon open at the mouth. Air heated at
 * constant pressure takes more room, the surplus leaves, and what is missing
 * inside is what the balloon can lift.
 */
export function HotAirLiftScene() {
  const t = useTranslations("scenes.hotAirLift");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58, maxHeight: 400, minHeight: 300, initialWidth: 640, fullView: "fill",
  });
  const [inside, setInside] = useState(100);
  const [outsideKey, setOutside] = useState<Outside>("15");
  const outside = Number(outsideKey);
  const state = balloonState(outside, inside);

  const u = (n: number) => n * tokens.scale;
  const side = Math.min(u(330), Math.max(u(92), width * 0.36));
  const plot: Plot = {
    left: side + u(40), right: width - u(14), top: u(30), bottom: height - u(40), x: [0, 125], y: [0, 1200],
  };
  // Balloon: a round top that narrows to an open mouth, and a basket.
  const R = Math.min((side - u(16)) / 2, (height - u(50)) / 2.9);
  const bx = u(8) + (side - u(16)) / 2;
  const by = height / 2 - R * 0.42;
  const mouth = by + R * 1.35;
  const liftAt = (c: number) => (c < outside ? 0 : balloonState(outside, c).lift);
  const celsiusAt = (x: number) => ((x - plot.left) / (plot.right - plot.left)) * plot.x[1];

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - bx, y - by) < R) return "spilled";
    if (!inPlot(plot, x, y)) return null;
    const c = celsiusAt(x);
    if (c >= outside && c <= HOTTEST && Math.abs(y - toY(plot, liftAt(c))) < u(10)) return "lift";
    return Math.abs(x - toX(plot, inside)) < u(6) ? "inside" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    drawPlotFrame(ctx, tokens, plot, {
      bounds, xTicks: [0, 50, 100], yTicks: [0, 400, 800, 1200], title: "", xTitle: t("insideAxis"),
    });
    drawLabel(ctx, t("liftAxis"), plot.right, plot.top - u(14), {
      bounds, font: tokens.fontHudSmall, color: tokens.textDim, align: "right", direction: "inherit",
    });
    ctx.strokeStyle = activeKey === "inside" ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(activeKey === "inside" ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    strokeLine(ctx, toX(plot, inside), plot.top, toX(plot, inside), plot.bottom);
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "lift" ? 3.4 : 2.2);
    traceIn(ctx, plot, Array.from({ length: 61 }, (_, i) => {
      const c = outside + (i / 60) * (HOTTEST - outside);
      return [c, liftAt(c)] as const;
    }));
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(toX(plot, inside), toY(plot, state.lift), u(5), 0, Math.PI * 2);
    ctx.fill();

    const shape = () => {
      ctx.beginPath();
      ctx.arc(bx, by, R, Math.PI * 0.86, Math.PI * 0.14);
      ctx.lineTo(bx + R * 0.24, mouth);
      ctx.lineTo(bx - R * 0.24, mouth);
      ctx.closePath();
    };
    shape();
    ctx.fillStyle = mixHex(tokens.blue, tokens.red, Math.min(1, inside / HOTTEST), 0.25);
    ctx.fill();
    // One dot for each ninetieth of the air that filled the balloon while cool.
    ctx.save();
    shape();
    ctx.clip();
    ctx.fillStyle = tokens.textBright;
    for (const d of DOTS.slice(0, Math.round(DOTS.length * (1 - state.spilled)))) {
      ctx.beginPath();
      ctx.arc(bx + (d.x * 2 - 1) * R * Math.min(1, 1.9 - 1.6 * d.y), by - R + d.y * 2.3 * R, u(1.3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    shape();
    ctx.strokeStyle = activeKey === "spilled" ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(activeKey === "spilled" ? 2.6 : 1.6);
    ctx.stroke();
    const basket = R * 0.3;
    const top = mouth + R * 0.24;
    ctx.lineWidth = u(1);
    strokeLine(ctx, bx - R * 0.24, mouth, bx - basket / 2, top);
    strokeLine(ctx, bx + R * 0.24, mouth, bx + basket / 2, top);
    ctx.fillStyle = tokens.textDim;
    ctx.fillRect(bx - basket / 2, top, basket, basket * 0.75);

    if (pointer && activeKey === "lift") {
      const c = celsiusAt(pointer.x);
      drawGuides(ctx, tokens, plot, { x: c, y: liftAt(c), xText: `${c.toFixed(0)} °C`, yText: `${liftAt(c).toFixed(0)} kg` }, tokens.amber, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("cubic"), value: `${warmedCubicMetre(outside, inside).toFixed(3)} m³`, guideKey: "cubic" },
            { label: t("spilled"), value: `${(state.spilled * 100).toFixed(0)}%`, guideKey: "spilled" },
            { label: t("lift"), value: `${state.lift.toFixed(0)} kg`, color: "var(--color-amber)", guideKey: "lift" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("inside")} guideKey="inside" value={inside} min={30} max={HOTTEST} step={1} onChange={setInside} display={`${inside} °C`} />
        <OptionRow guideKey="outside" label={t("outside")} options={OUTSIDE.map((key) => ({ key, label: `${key} °C` }))} value={outsideKey} onChange={setOutside} />
      </SceneControlGroup>
    </SceneShell>
  );
}
