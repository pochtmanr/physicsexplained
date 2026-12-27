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
  drawArrow,
  drawFocusRing,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  SURFACE_RESISTANCE_INSIDE,
  SURFACE_RESISTANCE_OUTSIDE,
  THERMAL_MATERIALS,
  seriesProfile,
  slabResistance,
  type ThermalMaterialKey,
} from "@/lib/physics/thermodynamics/heat-transfer";
import { OptionRow } from "./option-row";

const MATERIALS: readonly ThermalMaterialKey[] = ["glass", "brick", "wood", "polystyrene", "copper"];
const INSIDE_C = 20;
const Y_MIN = -30;
const Y_MAX = 45;
type Films = "on" | "off";

/** Minus sign that reads as one, for temperatures below zero. */
const celsius = (v: number, digits = 1) => `${v.toFixed(digits).replace("-", "−")} °C`;

function formatFlux(q: number): string {
  const a = Math.abs(q);
  const sign = q < 0 ? "−" : "";
  if (a >= 1e5) return `${sign}${(a / 1000).toFixed(0)} kW/m²`;
  if (a >= 1e4) return `${sign}${(a / 1000).toFixed(1)} kW/m²`;
  return `${sign}${a.toFixed(a >= 100 ? 0 : 1)} W/m²`;
}

/**
 * FIG.04a — the temperature across a wall. One slab between room air at
 * 20 °C and outside air, with or without the still layers of air that cling
 * to its two faces. The profile is the steady one: the same flux crosses
 * every layer, so each layer's temperature drop is its share of the total
 * resistance. The widths of the layers are not to scale.
 */
export function HeatConductionBarScene() {
  const t = useTranslations("scenes.heatConductionBar");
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
  const [material, setMaterial] = useState<ThermalMaterialKey>("glass");
  const [thicknessMm, setThicknessMm] = useState(4);
  const [outsideC, setOutsideC] = useState(0);
  const [films, setFilms] = useState<Films>("on");

  const k = THERMAL_MATERIALS[material].k;
  const rSlab = slabResistance(thicknessMm / 1000, k);
  const rIn = films === "on" ? SURFACE_RESISTANCE_INSIDE : 0;
  const rOut = films === "on" ? SURFACE_RESISTANCE_OUTSIDE : 0;
  const profile = seriesProfile([rIn, rSlab, rOut], INSIDE_C, outsideC);
  const [, innerC, outerC] = profile.temperatures;
  const flux = profile.power;
  const slabShare = rSlab / profile.total;

  // Layout, shared by the drawing and the hit test.
  const u = (n: number) => n * tokens.scale;
  const gx = u(40);
  const gy = u(28);
  const gw = width - gx - u(12);
  const gh = height - gy - u(34);
  // Zones along x: room air, inner air layer, slab, outer air layer, outside air.
  const x0 = gx;
  const x1 = gx + gw * 0.2;
  const x2 = gx + gw * 0.31;
  const x3 = gx + gw * 0.69;
  const x4 = gx + gw * 0.8;
  const x5 = gx + gw;
  const yOf = (c: number) => gy + gh - ((c - Y_MIN) / (Y_MAX - Y_MIN)) * gh;
  const reach = u(12);

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px < x0 || px > x5 || py < gy || py > gy + gh) return null;
    if (Math.hypot(px - x2, py - yOf(innerC)) <= reach) return "innerSurface";
    if (px >= x2 && px <= x3 && py >= gy + gh - u(26)) return "flux";
    if (px >= x2 && px <= x3) return "material";
    if ((px >= x1 && px < x2) || (px > x3 && px <= x4)) return "airLayers";
    if (px > x4) return "outside";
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

    // The slab and the two air layers.
    const slabFocus = key === "material" || key === "thickness" || key === "slabShare" || key === "resistance";
    ctx.fillStyle = hexToRgba(tokens.cyan, slabFocus ? 0.16 : 0.09);
    ctx.fillRect(x2, gy, x3 - x2, gh);
    if (films === "on") {
      const filmFocus = key === "airLayers";
      ctx.fillStyle = hexToRgba(tokens.amber, filmFocus ? 0.16 : 0.07);
      ctx.fillRect(x1, gy, x2 - x1, gh);
      ctx.fillRect(x3, gy, x4 - x3, gh);
      if (filmFocus) {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(4), u(3)]);
        ctx.strokeRect(x1, gy, x2 - x1, gh);
        ctx.strokeRect(x3, gy, x4 - x3, gh);
        ctx.setLineDash([]);
      }
    }

    // Temperature grid.
    const { ticks, step } = niceTicks(Y_MIN, Y_MAX, gh > u(220) ? 7 : 4);
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const tick of ticks) {
      ctx.moveTo(gx, yOf(tick));
      ctx.lineTo(gx + gw, yOf(tick));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.stroke();

    // Slab faces.
    ctx.strokeStyle = slabFocus ? tokens.cyan : tokens.axes;
    ctx.lineWidth = u(slabFocus ? 2 : 1.5);
    ctx.beginPath();
    ctx.moveTo(x2, gy);
    ctx.lineTo(x2, gy + gh);
    ctx.moveTo(x3, gy);
    ctx.lineTo(x3, gy + gh);
    ctx.stroke();

    // The steady temperature profile.
    const profileFocus = key === "flux" || key === "outside";
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(profileFocus ? 3 : 2);
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x0, yOf(INSIDE_C));
    ctx.lineTo(x1, yOf(INSIDE_C));
    ctx.lineTo(x2, yOf(innerC));
    ctx.lineTo(x3, yOf(outerC));
    ctx.lineTo(x4, yOf(outsideC));
    ctx.lineTo(x5, yOf(outsideC));
    ctx.stroke();

    // Surface temperatures.
    ctx.fillStyle = tokens.magenta;
    for (const [x, c] of [
      [x2, innerC],
      [x3, outerC],
    ] as const) {
      ctx.beginPath();
      ctx.arc(x, yOf(c), u(4), 0, Math.PI * 2);
      ctx.fill();
    }
    if (key === "innerSurface") drawFocusRing(ctx, x2, yOf(innerC), u(10), tokens.magenta, tokens.scale);

    // Direction of the heat flow, across the foot of the slab.
    if (Math.abs(INSIDE_C - outsideC) > 0.05) {
      const ay = gy + gh - u(13);
      const outward = INSIDE_C > outsideC;
      const from = outward ? x2 + u(10) : x3 - u(10);
      const to = outward ? x3 - u(10) : x2 + u(10);
      const fluxFocus = key === "flux";
      drawArrow(ctx, from, ay, to, ay, fluxFocus ? tokens.textBright : tokens.amber, u(fluxFocus ? 3 : 2), u(9));
    }

    // Labels, after the lines.
    for (const tick of ticks) {
      drawLabel(ctx, formatTick(tick, step).replace("-", "−"), gx - u(6), yOf(tick), {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });
    }
    drawLabel(ctx, "°C", gx - u(6), gy - u(14), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    const below = gy + gh + u(16);
    const zoneLabel = (text: string, a: number, b: number, color: string) => {
      ctx.font = tokens.fontHudSmall;
      if (ctx.measureText(text).width > b - a - u(4)) return;
      drawLabel(ctx, text, (a + b) / 2, below, {
        bounds,
        color,
        align: "center",
        font: tokens.fontHudSmall,
        direction: "inherit",
      });
    };
    zoneLabel(t("inside"), x0, x1, tokens.textLabel);
    zoneLabel(t("outside"), x4, x5, key === "outside" ? tokens.textBright : tokens.textLabel);
    zoneLabel(`d = ${thicknessMm} mm`, x2, x3, key === "thickness" ? tokens.cyan : tokens.textLabel);
    if (films === "on") {
      zoneLabel(t("airLayer"), x1, x2, tokens.textLabel);
      zoneLabel(t("airLayer"), x3, x4, tokens.textLabel);
    }
    drawLabel(ctx, t(`materials.${material}`), (x2 + x3) / 2, gy - u(14), {
      bounds,
      color: tokens.textBright,
      align: "center",
      font: tokens.fontHudLarge,
      direction: "inherit",
    });
    // Each surface value sits on the side of its point that the profile leaves free.
    const side = INSIDE_C >= outsideC ? 1 : -1;
    drawLabel(ctx, celsius(innerC), x2 - u(8), yOf(innerC) + side * u(13), {
      bounds,
      color: tokens.magenta,
      align: "right",
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale: tokens.scale,
    });
    drawLabel(ctx, celsius(outerC), x3 + u(8), yOf(outerC) - side * u(13), {
      bounds,
      color: tokens.magenta,
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale: tokens.scale,
    });

    // Measurement guideline: the temperature of the profile under the pointer.
    if (pointer && pointer.x >= x0 && pointer.x <= x5 && pointer.y >= gy && pointer.y <= gy + gh) {
      const xs = [x0, x1, x2, x3, x4, x5];
      const cs = [INSIDE_C, INSIDE_C, innerC, outerC, outsideC, outsideC];
      let c = outsideC;
      for (let i = 0; i < 5; i++) {
        if (pointer.x <= xs[i + 1]) {
          c = cs[i] + ((cs[i + 1] - cs[i]) * (pointer.x - xs[i])) / (xs[i + 1] - xs[i]);
          break;
        }
      }
      const y = yOf(c);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(gx, y);
      ctx.lineTo(pointer.x, y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(2);
      ctx.stroke();
      drawLabel(ctx, celsius(c), gx + u(4), y - u(10), {
        bounds,
        color: tokens.magenta,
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
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "q", value: formatFlux(flux), color: "var(--color-amber)", guideKey: "flux" },
              { label: "R", value: `${profile.total.toPrecision(3)} m²·K/W`, guideKey: "resistance" },
              { label: t("innerSurface"), value: celsius(innerC), color: "var(--color-magenta)", guideKey: "innerSurface" },
              { label: t("slabShare"), value: `${(slabShare * 100).toFixed(slabShare < 0.1 ? 1 : 0)} %`, guideKey: "slabShare" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <OptionRow
            guideKey="material"
            label={t("material")}
            options={MATERIALS.map((m) => ({ key: m, label: t(`materials.${m}`) }))}
            value={material}
            onChange={setMaterial}
          />
          <SceneSlider
            label="d"
            ariaLabel={t("thickness")}
            guideKey="thickness"
            value={thicknessMm}
            min={2}
            max={300}
            step={1}
            onChange={setThicknessMm}
            display={`${thicknessMm} mm`}
          />
          <SceneSlider
            label={t("outsideShort")}
            ariaLabel={t("outsideTemperature")}
            guideKey="outside"
            value={outsideC}
            min={-20}
            max={40}
            step={1}
            onChange={setOutsideC}
            display={celsius(outsideC, 0)}
          />
          <OptionRow
            guideKey="airLayers"
            label={t("airLayers")}
            options={[
              { key: "on", label: t("on") },
              { key: "off", label: t("off") },
            ]}
            value={films}
            onChange={setFilms}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
