"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  SKIN_DIFFUSIVITY,
  SKIN_EFFUSIVITY,
  SKIN_TEMPERATURE_C,
  THERMAL_MATERIALS,
  contactEnergy,
  contactFlux,
  contactProfile,
  contactTemperature,
  diffusivity,
  effusivity,
  type ThermalMaterialKey,
} from "@/lib/physics/thermodynamics/heat-transfer";
import { OptionRow } from "./option-row";

const MATERIALS: readonly ThermalMaterialKey[] = ["copper", "steel", "glass", "wood", "cork", "polystyrene"];
const DURATION = 10; // s, real time
const X_MAX_MM = 5;
/** The flux formula diverges at the instant of contact; no value is shown before this. */
const FLUX_FROM = 0.1;

const celsius = (v: number, digits = 1) => `${v.toFixed(digits).replace("-", "−")} °C`;
const signed = (s: string) => s.replace("-", "−");

/**
 * FIG.04b — a hand on a material. Skin at 33 °C touches a thick block at a
 * chosen temperature. The curve is the temperature against depth on both
 * sides of the contact, a time t after the touch, for two thick bodies in
 * perfect contact. The contact temperature is set at once and does not move.
 */
export function HeatTransferRateScene() {
  const t = useTranslations("scenes.heatTransferRate");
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
  const [material, setMaterial] = useState<ThermalMaterialKey>("steel");
  const [objectC, setObjectC] = useState(20);

  const m = THERMAL_MATERIALS[material];
  const e = effusivity(m);
  const alpha = diffusivity(m);
  const contactC = contactTemperature(SKIN_TEMPERATURE_C, SKIN_EFFUSIVITY, objectC, e);

  const u = (n: number) => n * tokens.scale;
  const gx = u(40);
  const gy = u(28);
  const gw = width - gx - u(12);
  const gh = height - gy - u(36);
  const yLo = Math.min(SKIN_TEMPERATURE_C, objectC) - 3;
  const yHi = Math.max(SKIN_TEMPERATURE_C, objectC) + 3;
  const xOf = (mm: number) => gx + ((mm + X_MAX_MM) / (2 * X_MAX_MM)) * gw;
  const yOf = (c: number) => gy + gh - ((c - yLo) / (yHi - yLo)) * gh;
  const xMid = xOf(0);
  /** Temperature at signed depth (mm): negative in the skin, positive in the material. */
  const tempAt = (mm: number, time: number) =>
    mm < 0
      ? contactProfile(SKIN_TEMPERATURE_C, contactC, SKIN_DIFFUSIVITY, -mm / 1000, time)
      : contactProfile(objectC, contactC, alpha, mm / 1000, time);

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px < gx || px > gx + gw || py < gy || py > gy + gh) return null;
    if (Math.hypot(px - xMid, py - yOf(contactC)) <= u(14)) return "contact";
    return px < xMid ? "flux" : "effusivity";
  });
  const key = hover.activeKey;
  const pointer = hover.pointer;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };

      // The two bodies.
      const skinFocus = key === "flux" || key === "energy";
      const blockFocus = key === "effusivity" || key === "material" || key === "objectTemp";
      ctx.fillStyle = hexToRgba(tokens.amber, skinFocus ? 0.16 : 0.08);
      ctx.fillRect(gx, gy, xMid - gx, gh);
      ctx.fillStyle = hexToRgba(tokens.cyan, blockFocus ? 0.16 : 0.08);
      ctx.fillRect(xMid, gy, gx + gw - xMid, gh);

      // Grid.
      const { ticks, step } = niceTicks(yLo, yHi, gh > u(220) ? 6 : 4);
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
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();
      // The contact surface.
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(xMid, gy);
      ctx.lineTo(xMid, gy + gh);
      ctx.stroke();

      // Temperatures before the touch.
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(4)]);
      ctx.beginPath();
      ctx.moveTo(gx, yOf(SKIN_TEMPERATURE_C));
      ctx.lineTo(xMid, yOf(SKIN_TEMPERATURE_C));
      ctx.moveTo(xMid, yOf(objectC));
      ctx.lineTo(gx + gw, yOf(objectC));
      ctx.stroke();
      ctx.setLineDash([]);

      // The profile at time t.
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(key === "scrub" ? 3 : 2);
      ctx.lineJoin = "round";
      ctx.beginPath();
      const n = Math.max(80, Math.round(gw / 2));
      for (let i = 0; i <= n; i++) {
        const mm = -X_MAX_MM + (2 * X_MAX_MM * i) / n;
        // Sample each side up to the surface, so the kink at the contact is exact.
        const y = yOf(tempAt(mm === 0 ? 0 : mm, time));
        if (i === 0) ctx.moveTo(xOf(mm), y);
        else ctx.lineTo(xOf(mm), y);
      }
      ctx.stroke();

      // The contact point.
      const yc = yOf(contactC);
      ctx.fillStyle = tokens.magenta;
      ctx.beginPath();
      ctx.arc(xMid, yc, u(5), 0, Math.PI * 2);
      ctx.fill();
      if (key === "contact") drawFocusRing(ctx, xMid, yc, u(11), tokens.magenta, tokens.scale);

      // Labels.
      for (const tick of ticks) {
        drawLabel(ctx, signed(formatTick(tick, step)), gx - u(6), yOf(tick), {
          bounds,
          color: tokens.textLabel,
          align: "right",
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, "°C", gx - u(6), gy - u(14), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
      for (const mm of [-4, -2, 0, 2, 4]) {
        drawLabel(ctx, String(Math.abs(mm)), xOf(mm), gy + gh + u(12), {
          bounds,
          color: tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, t("depthAxis"), gx + gw, gy + gh + u(27), {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
        direction: "inherit",
      });
      // Names stand above the plot, where no curve can reach them.
      for (const [name, cx] of [
        [t("skin"), (gx + xMid) / 2],
        [t(`materials.${material}`), (xMid + gx + gw) / 2],
      ] as const) {
        drawLabel(ctx, name, cx, gy - u(14), {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontHudLarge,
          direction: "inherit",
        });
      }
      // The contact temperature, on the side of the point the curve leaves free.
      const up = objectC <= SKIN_TEMPERATURE_C ? -1 : 1;
      drawLabel(ctx, `T_c = ${celsius(contactC)}`, xMid + u(10), yc + up * u(14), {
        bounds,
        color: tokens.magenta,
        font: tokens.fontHudSmall,
        plate: tokens.bg,
        scale: tokens.scale,
      });

      // Measurement guideline.
      if (pointer && pointer.x >= gx && pointer.x <= gx + gw && pointer.y >= gy && pointer.y <= gy + gh) {
        const mm = ((pointer.x - gx) / gw) * 2 * X_MAX_MM - X_MAX_MM;
        const c = tempAt(mm, time);
        const y = yOf(c);
        ctx.strokeStyle = tokens.magenta;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(gx, y);
        ctx.lineTo(pointer.x, y);
        ctx.lineTo(pointer.x, gy + gh);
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
        drawLabel(ctx, `${Math.abs(mm).toFixed(1)} mm`, pointer.x, gy + gh - u(10), {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        });
      }
    },
  });

  const time = playback.time;
  const flux =
    time >= FLUX_FROM ? contactFlux(SKIN_TEMPERATURE_C, SKIN_EFFUSIVITY, objectC, e, time) : null;
  const energy = contactEnergy(SKIN_TEMPERATURE_C, SKIN_EFFUSIVITY, objectC, e, time);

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
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: "T_c", value: celsius(contactC), color: "var(--color-magenta)", guideKey: "contact" },
              {
                label: t("flux"),
                value: flux === null ? "—" : signed(`${(flux / 1000).toFixed(Math.abs(flux) < 1000 ? 2 : 1)} kW/m²`),
                color: "var(--color-amber)",
                guideKey: "flux",
              },
              { label: t("energy"), value: signed(`${(energy / 1e4).toFixed(2)} J/cm²`), guideKey: "energy" },
              {
                label: "e",
                value: `${e >= 1000 ? (e / 1000).toFixed(1) : (e / 1000).toFixed(2)} kW·√s/(m²·K)`,
                color: "var(--color-cyan)",
                guideKey: "effusivity",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <OptionRow
            guideKey="material"
            label={t("material")}
            options={MATERIALS.map((k) => ({ key: k, label: t(`materials.${k}`) }))}
            value={material}
            onChange={setMaterial}
          />
          <SceneSlider
            label={t("objectShort")}
            ariaLabel={t("objectTemp")}
            guideKey="objectTemp"
            value={objectC}
            min={-10}
            max={60}
            step={1}
            onChange={setObjectC}
            display={celsius(objectC, 0)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
