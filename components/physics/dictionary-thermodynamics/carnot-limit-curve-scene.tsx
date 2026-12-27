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
  drawLabel,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ENGINE_COMPARISONS, carnotEfficiency } from "@/lib/physics/thermodynamics/carnot";
import { limitGains, maxPowerEfficiency } from "@/lib/physics/thermodynamics/dictionary-m3-1";
import { hollowDot, strokeLine } from "./heat-kit";
import { polyline } from "./m24-kit";

const T_MAX = 2500;
const PLANTS = ENGINE_COMPARISONS.filter((c) => c.id === "coal" || c.id === "combined" || c.id === "petrol");

/**
 * Dictionary figure (Carnot efficiency): 1 − T_c/T_h against the temperature
 * of the hot side, with the estimate for full power and three real engines.
 */
export function CarnotLimitCurveScene() {
  const t = useTranslations("scenes.carnotLimitCurve");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 390, minHeight: 300, initialWidth: 600, fullView: "fill" });
  const [hot, setHot] = useState(600);
  const [cold, setCold] = useState(300);
  const limit = carnotEfficiency(hot, cold);
  const power = maxPowerEfficiency(hot, cold);
  const gains = limitGains(hot, cold);

  const u = (n: number) => n * tokens.scale;
  const gx = u(42);
  const gy = u(28);
  const gw = width - gx - u(16);
  const gh = height - gy - u(44);
  const xOf = (T: number) => gx + (T / T_MAX) * gw;
  const yOf = (eta: number) => gy + gh - eta * gh;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const T = ((x - gx) / gw) * T_MAX;
    if (PLANTS.some((p) => Math.hypot(x - xOf(p.tHot), y - yOf(p.actualEfficiency)) < u(10))) return "plants";
    if (T <= cold || T > T_MAX || y < gy || y > gy + gh) return Math.abs(x - xOf(cold)) < u(8) ? "cold" : null;
    if (Math.abs(y - yOf(carnotEfficiency(T, cold))) < u(9)) return "limit";
    return Math.abs(y - yOf(maxPowerEfficiency(T, cold))) < u(9) ? "power" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const small = { bounds: { width, height }, color: tokens.textLabel, font: tokens.fontHudSmall, scale: tokens.scale } as const;
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (const T of [500, 1000, 1500, 2000, 2500]) strokeLine(ctx, xOf(T), gy, xOf(T), gy + gh);
    for (const p of [0.25, 0.5, 0.75, 1]) strokeLine(ctx, gx, yOf(p), gx + gw, yOf(p));
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, gx, gy, gx, gy + gh);
    strokeLine(ctx, gx, gy + gh, gx + gw, gy + gh);

    const N = 160;
    const curve = (f: (T: number) => number) =>
      Array.from({ length: N }, (_, i) => {
        const T = cold + (T_MAX - cold) * ((i + 1) / N) ** 2;
        return [xOf(T), yOf(f(T))] as const;
      });
    const start = [xOf(cold), yOf(0)] as const;
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "power" ? 3 : 1.75);
    ctx.setLineDash([u(5), u(4)]);
    polyline(ctx, [start, ...curve((T) => maxPowerEfficiency(T, cold))]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "limit" ? 4 : 2.5);
    polyline(ctx, [start, ...curve((T) => carnotEfficiency(T, cold))]);
    ctx.stroke();

    // Real engines
    for (const p of PLANTS) {
      ctx.fillStyle = tokens.cyan;
      const s = u(activeKey === "plants" ? 5.5 : 4);
      ctx.fillRect(xOf(p.tHot) - s, yOf(p.actualEfficiency) - s, 2 * s, 2 * s);
      drawLabel(ctx, t(p.id), xOf(p.tHot), yOf(p.actualEfficiency) + u(15), { ...small, color: tokens.cyan, align: "center", direction: "inherit", plate: tokens.bg });
    }

    // The chosen temperature
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(3)]);
    strokeLine(ctx, xOf(hot), yOf(limit), xOf(hot), gy + gh);
    ctx.setLineDash([]);
    hollowDot(ctx, xOf(hot), yOf(power), u(4), tokens.magenta, tokens.bg1, u(2));
    hollowDot(ctx, xOf(hot), yOf(limit), u(5.5), tokens.amber, tokens.bg1, u(2.5));

    for (const p of [0, 25, 50, 75, 100]) drawLabel(ctx, String(p), gx - u(6), yOf(p / 100), { ...small, align: "right" });
    for (const T of width < u(340) ? [0, 1000, 2000] : [0, 500, 1000, 1500, 2000]) drawLabel(ctx, String(T), xOf(T), gy + gh + u(13), { ...small, align: "center" });
    drawLabel(ctx, "η (%)", u(6), u(12), small);
    drawLabel(ctx, "Tₕ (K)", gx + gw, gy + gh + u(31), { ...small, align: "right" });

    if (pointer && pointer.x > xOf(cold) && pointer.x <= gx + gw && pointer.y >= gy && pointer.y <= gy + gh) {
      const T = ((pointer.x - gx) / gw) * T_MAX;
      const eta = carnotEfficiency(T, cold);
      ctx.strokeStyle = tokens.textDim;
      ctx.setLineDash([u(4), u(3)]);
      strokeLine(ctx, gx, yOf(eta), pointer.x, yOf(eta));
      strokeLine(ctx, pointer.x, yOf(eta), pointer.x, gy + gh);
      ctx.setLineDash([]);
      const plate = { ...small, color: tokens.textBright, plate: tokens.bg1 };
      drawLabel(ctx, `${(eta * 100).toFixed(0)} %`, gx + u(4), yOf(eta) - u(10), plate);
      drawLabel(ctx, `${T.toFixed(0)} K`, pointer.x, gy + gh - u(10), { ...plate, align: "center" });
    }
  });

  const percent = (v: number) => `${(v * 100).toFixed(1)} %`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("limit"), value: percent(limit), color: "var(--color-amber)", guideKey: "limit" },
              { label: t("hotter"), value: `+${percent(gains.hotter)}`, guideKey: "hotter" },
              { label: t("colder"), value: `+${percent(gains.colder)}`, guideKey: "colder" },
              { label: t("power"), value: percent(power), color: "var(--color-magenta)", guideKey: "power" },
              { label: t("plants"), value: PLANTS.map((p) => `${Math.round(p.actualEfficiency * 100)} %`).join(" · "), color: "var(--color-cyan)", guideKey: "plants" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("hot")} guideKey="hot" value={hot} min={410} max={2400} step={10} onChange={setHot} display={`${hot} K`} />
          <SceneSlider label={t("cold")} guideKey="cold" value={cold} min={250} max={400} step={10} onChange={setCold} display={`${cold} K`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
