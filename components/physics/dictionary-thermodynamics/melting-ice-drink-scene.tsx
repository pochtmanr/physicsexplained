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
import { C_WATER, L_FUSION } from "@/lib/physics/thermodynamics/phase-change";
import { coldWaterInDrink, iceInDrink, iceSideTemperature } from "@/lib/physics/thermodynamics/water-saturation";

/** The drink: a 250 g glass of water. */
const DRINK_KG = 0.25;
const T_AXIS_C = 32;
/** Heat axis: a little more than the drink can give up from 30 °C, J. */
const Q_AXIS_J = 34_000;

/**
 * Dictionary figure (latent heat of fusion): ice at 0 °C in a 250 g drink,
 * drawn as a heat balance. One line is the drink cooling as it gives up heat;
 * the other is the ice side, flat at 0 °C while the ice melts and rising once
 * it is meltwater. Where they cross is the final temperature. A dashed line
 * shows the same mass of water at 0 °C in place of the ice.
 */
export function MeltingIceDrinkScene() {
  const t = useTranslations("scenes.meltingIceDrink");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 270,
    initialWidth: 600,
    fullView: "fill",
  });
  const [iceG, setIceG] = useState(20);
  const [startC, setStartC] = useState(20);

  const iceKg = iceG / 1000;
  const result = iceInDrink(iceKg, DRINK_KG, startC);
  const coldC = coldWaterInDrink(iceKg, DRINK_KG, startC);
  const qMelt = iceKg * L_FUSION;
  const drinkAt = (q: number) => startC - q / (DRINK_KG * C_WATER);
  const qCold = DRINK_KG * C_WATER * (startC - coldC);

  const u = (n: number) => n * tokens.scale;
  const gx = u(40);
  const gy = u(22);
  const gw = width - gx - u(14);
  const gh = height - gy - u(44);
  const xOf = (q: number) => gx + (q / Q_AXIS_J) * gw;
  const yOf = (T: number) => gy + gh - (T / T_AXIS_C) * gh;
  const inPlot = (x: number, y: number) => x >= gx && x <= gx + gw && y >= gy && y <= gy + gh;
  const finalPx = { x: xOf(result.heatJ), y: yOf(result.finalC) };
  const coldPx = { x: xOf(qCold), y: yOf(coldC) };

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (!inPlot(px, py)) return null;
    if (Math.hypot(px - finalPx.x, py - finalPx.y) < u(12)) return "final";
    if (iceKg > 0 && Math.hypot(px - coldPx.x, py - coldPx.y) < u(10)) return "coldWater";
    const q = ((px - gx) / gw) * Q_AXIS_J;
    if (iceKg > 0 && Math.abs(py - yOf(iceSideTemperature(iceKg, q))) < u(9)) return q <= qMelt ? "byMelting" : "byMeltwater";
    if (Math.abs(py - yOf(drinkAt(q))) < u(9) && drinkAt(q) >= 0) return "heat";
    return null;
  });
  const key = hover.activeKey;
  const pointer = hover.pointer;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // The stretch of the heat axis that goes into melting.
    const meltEnd = Math.min(qMelt, Q_AXIS_J);
    if (iceKg > 0) {
      ctx.fillStyle = hexToRgba(tokens.cyan, key === "byMelting" || key === "melted" ? 0.22 : 0.09);
      ctx.fillRect(xOf(0), gy, xOf(meltEnd) - xOf(0), gh);
    }

    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const q of [10, 20, 30]) {
      ctx.moveTo(xOf(q * 1000), gy);
      ctx.lineTo(xOf(q * 1000), gy + gh);
    }
    for (const T of [10, 20, 30]) {
      ctx.moveTo(gx, yOf(T));
      ctx.lineTo(gx + gw, yOf(T));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.rect(gx, gy - u(2), gw, gh + u(4));
    ctx.clip();
    const anyLine = key === "heat" || key === "byMelting" || key === "byMeltwater" || key === "coldWater";
    const line = (pts: [number, number][], color: string, focus: boolean, dashed = false) => {
      ctx.globalAlpha = anyLine && !focus ? 0.35 : 1;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(focus ? 3 : 2);
      ctx.lineJoin = "round";
      ctx.setLineDash(dashed ? [u(5), u(4)] : []);
      ctx.beginPath();
      pts.forEach(([q, T], i) => (i === 0 ? ctx.moveTo(xOf(q), yOf(T)) : ctx.lineTo(xOf(q), yOf(T))));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    };
    // The drink, cooling as it gives up heat.
    const qDrinkEnd = DRINK_KG * C_WATER * startC;
    line(
      [
        [0, startC],
        [qDrinkEnd, 0],
      ],
      tokens.amber,
      key === "heat",
    );
    if (iceKg > 0) {
      // The same mass of water at 0 °C in place of the ice.
      line(
        [
          [0, 0],
          [Q_AXIS_J, Q_AXIS_J / (iceKg * C_WATER)],
        ],
        tokens.textDim,
        key === "coldWater",
        true,
      );
      // The ice side: flat while it melts, then meltwater warming.
      line(
        [
          [0, 0],
          [meltEnd, 0],
        ],
        tokens.cyan,
        key === "byMelting",
      );
      if (qMelt < Q_AXIS_J) {
        line(
          [
            [qMelt, 0],
            [Q_AXIS_J, iceSideTemperature(iceKg, Q_AXIS_J)],
          ],
          tokens.cyan,
          key === "byMeltwater",
        );
      }
    }
    ctx.restore();

    // Where the two sides meet.
    if (iceKg > 0) {
      ctx.fillStyle = tokens.bg;
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(coldPx.x, coldPx.y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (key === "coldWater") drawFocusRing(ctx, coldPx.x, coldPx.y, u(10), tokens.textDim, tokens.scale);
    }
    ctx.setLineDash([u(2), u(3)]);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gx, finalPx.y);
    ctx.lineTo(finalPx.x, finalPx.y);
    ctx.lineTo(finalPx.x, gy + gh);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.arc(finalPx.x, finalPx.y, u(5.5), 0, Math.PI * 2);
    ctx.fill();
    if (key === "final" || key === "ice" || key === "start") {
      drawFocusRing(ctx, finalPx.x, finalPx.y, u(11), tokens.magenta, tokens.scale);
    }

    // Labels after the lines.
    for (const T of [0, 10, 20, 30]) {
      drawLabel(ctx, String(T), gx - u(6), yOf(T), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    }
    for (const q of [0, 10, 20, 30]) {
      drawLabel(ctx, String(q), xOf(q * 1000), gy + gh + u(12), { bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall });
    }
    drawLabel(ctx, "T (°C)", gx, gy - u(11), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall });
    drawLabel(ctx, "Q (kJ)", gx + gw, gy + gh + u(30), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    const tag = (text: string, x: number, y: number, color: string, align: "left" | "right" = "left") =>
      drawLabel(ctx, text, x, y, { bounds, color, align, font: tokens.fontHudSmall, plate: tokens.bg, scale: tokens.scale, direction: "inherit" });
    // The drink's name sits on the half of its line that the crossing is not on.
    const qName = qDrinkEnd * (result.heatJ / qDrinkEnd > 0.5 ? 0.22 : 0.72);
    tag(t("drinkLine"), xOf(qName) + u(8), yOf(drinkAt(qName)) - u(10), tokens.amber);
    if (iceKg > 0) {
      tag(t("iceLine"), xOf(meltEnd / 2), yOf(0) - u(11), tokens.cyan);
      // Where the dashed line leaves the top of the plot.
      tag(t("coldLine"), xOf(Math.min(Q_AXIS_J, iceKg * C_WATER * T_AXIS_C)) + u(8), gy + u(10), tokens.textLabel);
    }

    // Read the drink's line under the pointer.
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const q = ((pointer.x - gx) / gw) * Q_AXIS_J;
      const T = drinkAt(q);
      if (T >= 0) {
        const at = { x: xOf(q), y: yOf(T) };
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(gx, at.y);
        ctx.lineTo(at.x, at.y);
        ctx.lineTo(at.x, gy + gh);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(at.x, at.y, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(2);
        ctx.stroke();
        drawLabel(ctx, `${T.toFixed(1)} °C`, gx + u(4), at.y - u(10), { bounds, color: tokens.amber, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale });
        drawLabel(ctx, `${(q / 1000).toFixed(1)} kJ`, at.x, gy + gh - u(10), {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        });
      }
    }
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
              { label: t("final"), value: `${result.finalC.toFixed(1)} °C`, color: "var(--color-magenta)", guideKey: "final" },
              { label: t("melted"), value: `${(result.meltedKg * 1000).toFixed(0)} g / ${iceG} g`, guideKey: "melted" },
              { label: t("byMelting"), value: `${result.dropByMeltingK.toFixed(1)} K`, color: "var(--color-cyan)", guideKey: "byMelting" },
              { label: t("byMeltwater"), value: `${result.dropByMeltwaterK.toFixed(1)} K`, color: "var(--color-cyan)", guideKey: "byMeltwater" },
              { label: "Q", value: `${(result.heatJ / 1000).toFixed(1)} kJ`, color: "var(--color-amber)", guideKey: "heat" },
              { label: t("coldWater"), value: `${coldC.toFixed(1)} °C`, guideKey: "coldWater" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("ice")}
            guideKey="ice"
            value={iceG}
            min={0}
            max={100}
            step={5}
            onChange={setIceG}
            display={`${iceG} g`}
          />
          <SceneSlider
            label={t("start")}
            guideKey="start"
            value={startC}
            min={5}
            max={30}
            step={1}
            onChange={setStartC}
            display={`${startC} °C`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
