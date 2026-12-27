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
import { freezeRun, sampleIceFraction, sampleTemperature, type FreezeRun } from "@/lib/physics/thermodynamics/supercooling-curve";

const START_C = 20;
const T_MAX_MIN = 360;
const Y_MIN = -32;
const Y_MAX = 24;
const X_TICKS = [0, 60, 120, 180, 240, 300, 360];
const Y_TICKS = [-30, -20, -10, 0, 10, 20];
const STEPS = 720;

const celsius = (v: number, digits = 0) => `${v.toFixed(digits).replace("-", "−")} °C`;
const minutes = (v: number) => (Number.isFinite(v) ? `${v.toFixed(0)} min` : "∞");

/**
 * Supercooling, FIG.2 of the dictionary article — the cooling curve of a
 * glass of water in a freezer. The solid curve is water whose first ice
 * forms at the chosen temperature: it dips below 0 °C, jumps back when the
 * ice starts, waits at 0 °C until all is frozen, and then cools as ice. The
 * dashed curve is the same water freezing on time. The strip below shows how
 * much of the water is ice. A lumped model with an assumed time constant.
 */
export function SupercoolingCurveScene() {
  const t = useTranslations("scenes.supercoolingCurve");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 410,
    minHeight: 280,
    initialWidth: 600,
    fullView: "fill",
  });
  const [nucleationC, setNucleationC] = useState(-8);
  const [freezerC, setFreezerC] = useState(-18);

  const run = freezeRun({ startC: START_C, freezerC, nucleationC });
  const onTime = freezeRun({ startC: START_C, freezerC, nucleationC: 0 });
  const lowest = run.freezes ? Math.min(0, nucleationC) : freezerC;

  // Layout, shared by the drawing and the hit test.
  const u = (n: number) => n * tokens.scale;
  const gx = u(42);
  const gy = u(24);
  const gw = width - gx - u(14);
  const stripH = u(14);
  const stripY = height - u(37) - stripH;
  const gh = stripY - u(38) - gy;
  const xOf = (m: number) => gx + (Math.min(m, T_MAX_MIN) / T_MAX_MIN) * gw;
  const yOf = (c: number) => gy + gh - ((c - Y_MIN) / (Y_MAX - Y_MIN)) * gh;
  const reach = u(11);
  const dipAt = { x: xOf(run.nucleationMin), y: yOf(nucleationC) };
  const showDip = run.freezes && nucleationC < 0 && run.nucleationMin <= T_MAX_MIN;

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px < gx - reach || px > gx + gw + reach) return null;
    if (py >= stripY - u(5) && py <= stripY + stripH + u(5)) return "jump";
    if (py < gy || py > gy + gh) return null;
    if (showDip && Math.hypot(px - dipAt.x, py - dipAt.y) <= reach) return "lowest";
    if (Math.abs(py - yOf(freezerC)) <= u(6)) return "freezer";
    if (run.freezes && Math.abs(px - xOf(run.allIceMin)) <= u(7)) return "allIce";
    if (Math.abs(px - xOf(onTime.allIceMin)) <= u(7)) return "onTime";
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

    // Grid and axes.
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const c of Y_TICKS) {
      ctx.moveTo(gx, yOf(c));
      ctx.lineTo(gx + gw, yOf(c));
    }
    for (const m of X_TICKS.slice(1)) {
      ctx.moveTo(xOf(m), gy);
      ctx.lineTo(xOf(m), gy + gh);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // The freezing point and the freezer's temperature.
    ctx.setLineDash([u(4), u(4)]);
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.75);
    ctx.beginPath();
    ctx.moveTo(gx, yOf(0));
    ctx.lineTo(gx + gw, yOf(0));
    ctx.stroke();
    ctx.strokeStyle = tokens.blue;
    ctx.lineWidth = u(key === "freezer" ? 2 : 1);
    ctx.beginPath();
    ctx.moveTo(gx, yOf(freezerC));
    ctx.lineTo(gx + gw, yOf(freezerC));
    ctx.stroke();
    ctx.setLineDash([]);

    const curve = (r: FreezeRun) => {
      ctx.beginPath();
      for (let i = 0; i <= STEPS; i++) {
        const m = (T_MAX_MIN * i) / STEPS;
        const x = xOf(m);
        const y = yOf(sampleTemperature(r, m));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };
    ctx.lineJoin = "round";
    // Freezing on time, dashed.
    ctx.setLineDash([u(6), u(4)]);
    ctx.strokeStyle = hexToRgba(tokens.cyan, key && key !== "onTime" ? 0.45 : 0.9);
    ctx.lineWidth = u(key === "onTime" ? 3 : 1.8);
    curve(onTime);
    ctx.setLineDash([]);
    // This water.
    ctx.strokeStyle = hexToRgba(tokens.amber, key === "onTime" ? 0.4 : 1);
    ctx.lineWidth = u(key === "lowest" || key === "allIce" || key === "nucleation" ? 3.5 : 2.5);
    curve(run);

    // Ends of freezing.
    const endMark = (m: number, color: string, on: boolean) => {
      if (!Number.isFinite(m) || m > T_MAX_MIN) return;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on ? 2 : 1);
      ctx.beginPath();
      ctx.moveTo(xOf(m), yOf(0) - u(9));
      ctx.lineTo(xOf(m), yOf(0) + u(9));
      ctx.stroke();
    };
    endMark(onTime.allIceMin, tokens.cyan, key === "onTime");
    endMark(run.allIceMin, tokens.amber, key === "allIce");

    if (showDip) {
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(dipAt.x, dipAt.y, u(5), 0, Math.PI * 2);
      ctx.fill();
      if (key === "lowest" || key === "nucleation") drawFocusRing(ctx, dipAt.x, dipAt.y, u(9), tokens.amber, tokens.scale);
    }

    // The strip: how much of the water is ice.
    ctx.fillStyle = hexToRgba(tokens.blue, 0.2);
    ctx.fillRect(gx, stripY, gw, stripH);
    ctx.fillStyle = hexToRgba(tokens.cyan, key === "jump" ? 1 : 0.8);
    ctx.beginPath();
    ctx.moveTo(gx, stripY + stripH);
    for (let i = 0; i <= STEPS; i++) {
      const m = (T_MAX_MIN * i) / STEPS;
      ctx.lineTo(xOf(m), stripY + stripH - sampleIceFraction(run, m) * stripH);
    }
    ctx.lineTo(gx + gw, stripY + stripH);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = 1;
    ctx.strokeRect(gx, stripY, gw, stripH);

    // Labels.
    for (const c of Y_TICKS) {
      drawLabel(ctx, String(c).replace("-", "−"), gx - u(6), yOf(c), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    }
    for (const m of X_TICKS) {
      drawLabel(ctx, String(m), xOf(m), stripY + stripH + u(12), { bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall });
    }
    drawLabel(ctx, "T (°C)", gx, gy - u(11), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall });
    drawLabel(ctx, t("timeAxis"), gx + gw, stripY + stripH + u(27), {
      bounds,
      color: tokens.textLabel,
      align: "right",
      font: tokens.fontHudSmall,
      direction: "inherit",
    });
    drawLabel(ctx, t("iceStrip"), gx, stripY - u(10), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, direction: "inherit" });
    drawLabel(ctx, t("freezerTag"), gx + gw - u(4), yOf(freezerC) - u(9), {
      bounds,
      color: tokens.blue,
      align: "right",
      font: tokens.fontHudSmall,
      direction: "inherit",
      plate: tokens.bg1,
      scale: tokens.scale,
    });
    drawLabel(ctx, t("legendThis"), gx + gw - u(4), gy + u(8), {
      bounds,
      color: tokens.amber,
      align: "right",
      font: tokens.fontHudSmall,
      direction: "inherit",
    });
    drawLabel(ctx, t("legendOnTime"), gx + gw - u(4), gy + u(22), {
      bounds,
      color: tokens.cyan,
      align: "right",
      font: tokens.fontHudSmall,
      direction: "inherit",
    });

    // Measurement guidelines.
    if (pointer && pointer.x >= gx && pointer.x <= gx + gw && pointer.y >= gy && pointer.y <= gy + gh) {
      const m = ((pointer.x - gx) / gw) * T_MAX_MIN;
      const c = sampleTemperature(run, m);
      const at = { x: xOf(m), y: yOf(c) };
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
      ctx.arc(at.x, at.y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(2);
      ctx.stroke();
      drawLabel(ctx, celsius(c, 1), gx + u(4), at.y - u(10), { bounds, color: tokens.amber, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale });
      drawLabel(ctx, `${m.toFixed(0)} min`, at.x, gy + gh - u(10), {
        bounds,
        color: tokens.textBright,
        align: "center",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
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
              { label: t("lowest"), value: celsius(lowest), color: "var(--color-amber)", guideKey: "lowest" },
              {
                label: t("jump"),
                value: run.freezes ? `${(run.jumpFraction * 100).toFixed(1)} %` : t("staysLiquid"),
                color: "var(--color-cyan)",
                guideKey: "jump",
              },
              { label: t("allIce"), value: minutes(run.allIceMin), color: "var(--color-amber)", guideKey: "allIce" },
              { label: t("onTime"), value: minutes(onTime.allIceMin), color: "var(--color-cyan)", guideKey: "onTime" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("nucleationShort")}
            ariaLabel={t("nucleation")}
            guideKey="nucleation"
            value={nucleationC}
            min={-25}
            max={0}
            step={1}
            onChange={setNucleationC}
            display={celsius(nucleationC)}
          />
          <SceneSlider
            label={t("freezerShort")}
            ariaLabel={t("freezer")}
            guideKey="freezer"
            value={freezerC}
            min={-30}
            max={-12}
            step={1}
            onChange={setFreezerC}
            display={celsius(freezerC)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
