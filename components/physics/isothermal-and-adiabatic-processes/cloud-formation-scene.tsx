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
import { cloudBaseKm, dewPoint, risingAir } from "@/lib/physics/thermodynamics/sealed-gas";

/** Air temperature at the ground, °C. */
const SURFACE_C = 24;
const MAX_KM = 4;
/** Top of the height axis, km: the legend sits above the highest point of the curves. */
const AXIS_KM = 4.9;
const T_MIN = -20;
const T_MAX = 36;
const T_TICKS = [-20, -10, 0, 10, 20, 30];
const KM_TICKS = [0, 1, 2, 3, 4];
/** Puffs of the cloud: position across the column and size, as shares of its width. */
const PUFFS = [
  [0.2, 0.16],
  [0.34, 0.21],
  [0.5, 0.24],
  [0.67, 0.2],
  [0.81, 0.16],
] as const;

type Curve = "temperature" | "dew" | "dry";

const signed = (v: number, digits: number) => {
  const text = v.toFixed(digits);
  return Number(text) === 0 ? (0).toFixed(digits) : text.replace("-", "−");
};

/**
 * FIG.08d — a parcel of moist air is lifted. It expands, cools at 9.8 K/km and
 * meets its dew point at the cloud base; above it the heat of condensation
 * slows the cooling to about 6 K/km.
 */
export function CloudFormationScene() {
  const t = useTranslations("scenes.cloudFormation");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 400,
    minHeight: 320,
    fullView: "fill",
  });
  const [km, setKm] = useState(0.8);
  const [humidity, setHumidity] = useState(50);

  const surfaceDew = dewPoint(SURFACE_C, humidity / 100);
  const base = cloudBaseKm(SURFACE_C, surfaceDew);
  const air = risingAir(SURFACE_C, surfaceDew, km);

  // ---- Layout: the sky, then the graph on the same height axis ----
  const u = (n: number) => n * tokens.scale;
  const top = u(28);
  const bottom = height - u(42);
  const sky = { left: u(26), right: u(26) + (width - u(40)) * 0.34 };
  const plot = { left: sky.right + u(14), right: width - u(10) };
  const toY = (k: number) => bottom - (k / AXIS_KM) * (bottom - top);
  const toKm = (y: number) => Math.min(MAX_KM, Math.max(0, ((bottom - y) / (bottom - top)) * AXIS_KM));
  const toX = (c: number) => plot.left + ((c - T_MIN) / (T_MAX - T_MIN)) * (plot.right - plot.left);
  const at = (curve: Curve, k: number) => {
    const s = risingAir(SURFACE_C, surfaceDew, k);
    return curve === "temperature" ? s.temperature : curve === "dew" ? s.dewPoint : s.dry;
  };
  const parcel = {
    x: (sky.left + sky.right) / 2,
    y: toY(km),
    r: Math.min((sky.right - sky.left) * 0.2, (bottom - top) * 0.075) * Math.cbrt(air.volume),
  };
  const nearest = (x: number, y: number): Curve => {
    const k = toKm(y);
    const gap = (c: Curve) => Math.abs(x - toX(at(c, k)));
    const curves: Curve[] = k > base ? ["temperature", "dry"] : ["temperature", "dew"];
    return curves.reduce((best, c) => (gap(c) < gap(best) ? c : best));
  };
  const inPlot = (x: number, y: number) => x >= plot.left && x <= plot.right && y >= top && y <= bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - parcel.x, y - parcel.y) < parcel.r + u(6)) return "volume";
    if (Math.abs(y - toY(base)) < u(6) && x >= sky.left && x < plot.left) return "base";
    return inPlot(x, y) ? nearest(x, y) : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (...keys: string[]) => activeKey !== null && keys.includes(activeKey);
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const colors: Record<Curve, string> = { temperature: tokens.red, dew: tokens.blue, dry: tokens.textLabel };
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const k of KM_TICKS) {
      ctx.strokeStyle = tokens.grid;
      line(plot.left, toY(k), plot.right, toY(k));
      ctx.strokeStyle = tokens.axes;
      line(sky.left - u(4), toY(k), sky.left, toY(k));
      drawLabel(ctx, String(k), sky.left - u(8), toY(k), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(sky.left, top, sky.left, bottom);
    line(sky.left, bottom, sky.right, bottom);
    line(plot.left, top, plot.left, bottom);
    line(plot.left, bottom, plot.right, bottom);
    for (const c of T_TICKS) {
      line(toX(c), bottom, toX(c), bottom + u(4));
      drawLabel(ctx, signed(c, 0), toX(c), bottom + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, t("heightAxis"), u(6), top - u(15), prose);
    drawLabel(ctx, t("temperatureAxis"), (plot.left + plot.right) / 2, bottom + u(31), { ...prose, align: "center" });

    // ---- Cloud, flat at the base and as high as the parcel ----
    const skyW = sky.right - sky.left;
    if (air.condensing) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(sky.left + 1, top, skyW - 1, toY(base) - top);
      ctx.clip();
      ctx.fillStyle = hexToRgba(tokens.textLabel, 0.28);
      const cloudTop = parcel.y - parcel.r * 0.6;
      const depth = Math.max(0, toY(base) - cloudTop);
      ctx.beginPath();
      for (const [px, size] of PUFFS) {
        const tall = depth * (0.55 + 1.9 * size);
        const r = Math.min(skyW * size, tall);
        const x = sky.left + skyW * px;
        const crown = toY(base) - (tall - r);
        ctx.moveTo(x + r, crown);
        ctx.arc(x, crown, r, 0, Math.PI * 2);
        ctx.rect(x - r, crown, 2 * r, toY(base) - crown);
      }
      ctx.fill("nonzero");
      ctx.restore();
    }

    // ---- Cloud base ----
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("base", "humidity") ? 2.5 : 1.5);
    ctx.setLineDash([u(5), u(4)]);
    line(sky.left, toY(base), plot.right, toY(base));
    ctx.setLineDash([]);

    // ---- Curves: temperature across, height up ----
    const focused = on("temperature", "dew", "dry");
    const stroke = (curve: Curve, from: number, to: number, alpha = 1) => {
      if (to <= from) return;
      const a = focused && !on(curve) ? alpha * 0.35 : alpha;
      ctx.strokeStyle = hexToRgba(colors[curve], a);
      ctx.lineWidth = u(on(curve) ? 3 : 2);
      ctx.beginPath();
      // Each curve is straight below and above the base.
      const stops = [from, ...(base > from && base < to ? [base] : []), to];
      stops.forEach((k, i) => (i === 0 ? ctx.moveTo(toX(at(curve, k)), toY(k)) : ctx.lineTo(toX(at(curve, k)), toY(k))));
      ctx.stroke();
    };
    stroke("temperature", 0, MAX_KM, 0.35);
    ctx.setLineDash([u(6), u(4)]);
    stroke("dew", 0, base);
    ctx.setLineDash([u(2), u(4)]);
    stroke("dry", base, MAX_KM);
    ctx.setLineDash([]);
    stroke("temperature", 0, km);

    // ---- Labels ----
    const baseX = toX(at("temperature", base));
    // Above the base line, on the side of the curves that has room for it.
    ctx.font = tokens.fontLabel;
    const beyond = baseX < plot.right - ctx.measureText(t("cloudBase")).width - u(2);
    drawLabel(ctx, t("cloudBase"), beyond ? plot.right : plot.left + u(2), toY(base) - u(10), {
      ...prose,
      color: tokens.amber,
      align: beyond ? "right" : "left",
    });
    const rows: [string, Curve, number[]][] = [
      [t("risingAir"), "temperature", []],
      [t("dewPoint"), "dew", [u(6), u(4)]],
      [t("ifDry"), "dry", [u(2), u(4)]],
    ];
    ctx.font = tokens.fontLabel;
    const textW = Math.max(...rows.map(([text]) => ctx.measureText(text).width));
    const legendX = plot.right - textW - u(10);
    rows.forEach(([text, curve, dash], i) => {
      const y = top + u(1 + 16 * i);
      ctx.strokeStyle = colors[curve];
      ctx.lineWidth = u(2);
      ctx.setLineDash(dash);
      line(legendX - u(24), y, legendX - u(4), y);
      ctx.setLineDash([]);
      drawLabel(ctx, text, legendX, y, { ...prose, plate: tokens.bg, scale: tokens.scale });
    });

    // ---- The parcel, in the sky and on its curve ----
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, bottom); // a parcel at the ground is half a bubble
    ctx.clip();
    ctx.fillStyle = hexToRgba(tokens.red, 0.2);
    ctx.strokeStyle = tokens.red;
    ctx.lineWidth = u(on("volume", "height") ? 3 : 2);
    ctx.beginPath();
    ctx.arc(parcel.x, parcel.y, parcel.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    if (air.condensing) {
      ctx.fillStyle = tokens.blue;
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const reach = parcel.r * (i % 2 ? 0.35 : 0.68);
        ctx.beginPath();
        ctx.arc(parcel.x + Math.cos(angle) * reach, parcel.y + Math.sin(angle) * reach, u(1.8), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (on("volume")) drawFocusRing(ctx, parcel.x, parcel.y, parcel.r + u(5), tokens.red, tokens.scale);
    ctx.fillStyle = tokens.red;
    ctx.beginPath();
    ctx.arc(toX(air.temperature), parcel.y, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (on("temperature", "rate")) {
      drawFocusRing(ctx, toX(air.temperature), parcel.y, u(10), tokens.red, tokens.scale);
    }

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const curve = nearest(pointer.x, pointer.y);
      const k = toKm(pointer.y);
      const value = at(curve, k);
      const x = toX(value);
      const y = toY(k);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, y, x, y);
      line(x, y, x, bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = colors[curve];
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, signed(value, 1), x, bottom + u(13), { ...plate, color: colors[curve], align: "center" });
      drawLabel(ctx, k.toFixed(2), plot.left - u(2), y, { ...plate, color: tokens.textBright, align: "right" });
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
              {
                label: t("temperature"),
                value: `${signed(air.temperature, 1)} °C`,
                color: "var(--color-red)",
                guideKey: "temperature",
              },
              {
                label: t("dewPoint"),
                value: `${signed(air.dewPoint, 1)} °C`,
                color: "var(--color-blue)",
                guideKey: "dew",
              },
              { label: t("cloudBase"), value: `${base.toFixed(2)} km`, color: "var(--color-amber)", guideKey: "base" },
              { label: t("rate"), value: `${air.rate.toFixed(1)} K/km`, guideKey: "rate" },
              { label: t("volume"), value: `${air.volume.toFixed(2)}×`, guideKey: "volume" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("height")}
            guideKey="height"
            value={km}
            min={0}
            max={MAX_KM}
            step={0.02}
            onChange={setKm}
            display={`${km.toFixed(2)} km`}
          />
          <SceneSlider
            label={t("humidity")}
            guideKey="humidity"
            value={humidity}
            min={30}
            max={95}
            step={1}
            onChange={setHumidity}
            display={`${humidity}%`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
