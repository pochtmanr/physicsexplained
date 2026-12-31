"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { dot, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { HORIZON_TEMPERATURE, logBackground, logGrowth } from "@/lib/physics/thermodynamics/dictionary-m8b-2";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPlate, fromX, tenTo } from "./m43-kit";
import { drawCurve, ticks } from "./m53-kit";

const END = 2000;
const FLOOR = Math.log10(HORIZON_TEMPERATURE);

/** A number given by its power of ten: "2.7", "0.16", "3.4 × 10⁻⁹". */
function fromLog(log: number): string {
  if (log > -2 && log < 4) return Number((10 ** log).toPrecision(2)).toLocaleString("en-US");
  let exponent = Math.floor(log);
  let lead = (10 ** (log - exponent)).toFixed(1);
  if (lead === "10.0") {
    lead = "1.0";
    exponent += 1;
  }
  return `${lead} × ${tenTo(exponent)}`;
}

/**
 * Heat death, dictionary figure: the temperature of the background radiation
 * from today on, in a universe with constant dark energy and in one without.
 * With it the sky does not get colder than its horizon.
 */
export function CoolingSkyScene() {
  const t = useTranslations("scenes.coolingSky");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.56, maxHeight: 400, minHeight: 300, initialWidth: 620, fullView: "fill" });
  const [billions, setBillions] = useState(200);
  const [energy, setEnergy] = useState<"constant" | "none">("constant");
  const dark = energy === "constant";

  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(50), right: width - u(20), top: u(30), bottom: height - u(40), x: [0, END], y: [-42, 3] };
  const at = (x: number, withDark = dark) => logBackground(x * 1e9, withDark);
  const background = at(billions);
  const sky = dark ? Math.max(background, FLOOR) : background;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    if (Math.abs(toY(plot, at(fromX(plot, x))) - y) < u(9)) return "background";
    return dark && Math.abs(toY(plot, FLOOR) - y) < u(8) ? "horizon" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, {
      bounds, xTicks: ticks(0, END, 500), yTicks: [0, -10, -20, -30, -40].map((n) => ({ at: n, text: n === 0 ? "1" : tenTo(n) })),
      title: t("temperatureAxis"), xTitle: t("timeAxis"),
    });
    const strong = activeKey === "background";
    drawCurve(ctx, plot, (x) => at(x, false), { stroke: dark ? hexToRgba(tokens.amber, 0.5) : tokens.amber, width: u(dark ? 1.6 : strong ? 3.2 : 2.4), dash: [u(7), u(4)] });
    drawCurve(ctx, plot, (x) => at(x, true), { stroke: dark ? tokens.cyan : hexToRgba(tokens.cyan, 0.45), width: u(dark ? (strong ? 3.2 : 2.4) : 1.6) });
    if (dark) {
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(activeKey === "horizon" ? 3 : 1.6);
      ctx.setLineDash([u(3), u(3)]);
      strokeLine(ctx, plot.left, toY(plot, FLOOR), plot.right, toY(plot, FLOOR));
      ctx.setLineDash([]);
    }
    ctx.strokeStyle = tokens.textLabel;
    ctx.lineWidth = u(activeKey === "time" ? 2 : 1);
    strokeLine(ctx, toX(plot, billions), plot.top, toX(plot, billions), plot.bottom);
    dot(ctx, toX(plot, billions), toY(plot, sky), u(activeKey === "sky" ? 7 : 5), tokens.textBright);

    const taken = [{ x: toX(plot, billions) - u(7), y: toY(plot, sky) - u(7), width: u(14), height: u(14) }];
    const opts = { bounds, font: tokens.fontHudSmall, scale: tokens.scale, direction: "inherit" as const, plate: tokens.bg };
    const right = { x: plot.right, align: "right" as const };
    placeLabel(ctx, t("without"), [-5, -8].map((y) => ({ ...right, y: toY(plot, y) })), { ...opts, color: tokens.amber }, taken);
    if (dark) placeLabel(ctx, t("horizonLine"), [-26.5, -23.5].map((y) => ({ ...right, y: toY(plot, y) })), { ...opts, color: tokens.magenta }, taken);
    placeLabel(ctx, t("with"), [-33.5, -37, -20].map((y) => ({ x: plot.left + u(6), y: toY(plot, y) })), { ...opts, color: tokens.cyan }, taken);
    if (pointer && activeKey === "background") {
      const x = fromX(plot, pointer.x);
      drawPlate(ctx, tokens, plot, x, at(x), `${x.toFixed(0)}, ${fromLog(at(x))} K`, dark ? tokens.cyan : tokens.amber, bounds);
    }
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("background"), value: `${fromLog(background)} K`, color: dark ? "var(--color-cyan)" : "var(--color-amber)", guideKey: "background" },
            { label: t("horizon"), value: dark ? `${fromLog(FLOOR)} K` : t("none"), color: "var(--color-magenta)", guideKey: "horizon" },
            { label: t("sky"), value: `${fromLog(sky)} K`, guideKey: "sky" },
            { label: t("growth"), value: `× ${fromLog(logGrowth(billions * 1e9, dark) / Math.LN10)}`, guideKey: "growth" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("time")} guideKey="time" value={billions} min={0} max={END} step={10} onChange={setBillions} display={t("years", { value: billions.toLocaleString("en-US") })} />
        <ChoiceRow
          guideKey="dark" label={t("dark")} value={energy} onChange={setEnergy}
          options={[{ key: "constant", label: t("constant") }, { key: "none", label: t("noDark") }]}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
