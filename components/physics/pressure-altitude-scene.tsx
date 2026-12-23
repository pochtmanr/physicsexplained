"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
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
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { boilingPoint, isothermalPressure, standardAtmosphere } from "@/lib/physics/atmospheric-pressure";
import { P_ATM } from "@/lib/physics/fluids";

/** Altitudes on the axis, km. */
const X_MIN = -1;
const X_MAX = 30;
/** Ends of the pressure axis, hPa. */
const LINEAR = { lo: 0, hi: 1100, ticks: [0, 200, 400, 600, 800, 1000] };
/** The top is far above any pressure plotted, to leave room for the legend. */
const LOG = { lo: 8, hi: 3000, ticks: [10, 100, 1000] };
const STEPS = 124;
/** Places to jump to, km above sea level. */
const PLACES = [
  ["deadSea", -0.44],
  ["mexicoCity", 2.24],
  ["everest", 8.85],
  ["airliner", 11],
  ["balloon", 30],
] as const;

/** The two curves, in hPa against km. */
const CURVES = {
  pressure: (km: number) => standardAtmosphere(km * 1000).pressure / 100,
  isothermal: (km: number) => isothermalPressure(km * 1000) / 100,
} as const;
type Curve = keyof typeof CURVES;

/** Rounded, with a true minus sign and no "−0". */
const signed = (v: number, digits: number) => (Number(v.toFixed(digits)) || 0).toFixed(digits).replace("-", "−");
const hpa = (v: number) => (v < 100 ? v.toFixed(1) : v.toFixed(0));

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Air pressure against altitude: the 1976 standard atmosphere, and the simple
 * exponential for air at 15 °C all the way up. On a logarithmic axis the
 * exponential is a straight line and the standard curve bends below it.
 */
export function PressureAltitudeScene() {
  const t = useTranslations("scenes.pressureAltitude");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 430,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const [km, setKm] = useState(8.85);
  const [log, setLog] = useState(false);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(44), right: width - u(14), top: u(28), bottom: height - u(42) };
  const axis = log ? LOG : LINEAR;
  const toX = (h: number) => plot.left + ((h - X_MIN) / (X_MAX - X_MIN)) * (plot.right - plot.left);
  const toKm = (x: number) => X_MIN + ((x - plot.left) / (plot.right - plot.left)) * (X_MAX - X_MIN);
  const toY = (p: number) => {
    const f = log ? Math.log(p / axis.lo) / Math.log(axis.hi / axis.lo) : (p - axis.lo) / (axis.hi - axis.lo);
    return plot.bottom - f * (plot.bottom - plot.top);
  };
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  const nearest = (x: number, y: number): Curve => {
    const gap = (c: Curve) => Math.abs(y - toY(CURVES[c](toKm(x))));
    return gap("isothermal") < gap("pressure") ? "isothermal" : "pressure";
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => (inPlot(x, y) ? nearest(x, y) : null));

  const now = standardAtmosphere(km * 1000);
  const nowHpa = now.pressure / 100;
  const place = PLACES.find(([, value]) => value === km);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const colors = { pressure: tokens.cyan, isothermal: tokens.amber };

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const p of axis.ticks) {
      ctx.strokeStyle = tokens.grid;
      line(plot.left, toY(p), plot.right, toY(p));
      drawLabel(ctx, String(p), plot.left - u(6), toY(p), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    for (let h = 0; h <= X_MAX; h += 5) {
      line(toX(h), plot.bottom, toX(h), plot.bottom + u(4));
      drawLabel(ctx, String(h), toX(h), plot.bottom + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, t("pressureAxis"), u(6), plot.top - u(14), prose);
    drawLabel(ctx, t("altitudeAxis"), (plot.left + plot.right) / 2, plot.bottom + u(31), {
      ...prose,
      align: "center",
    });

    // ---- Curves ----
    const focused = on("pressure") || on("isothermal");
    const dash = [u(6), u(4)];
    for (const c of ["isothermal", "pressure"] as const) {
      ctx.strokeStyle = focused && !on(c) ? hexToRgba(colors[c], 0.35) : colors[c];
      ctx.lineWidth = u(on(c) ? 3 : 2);
      ctx.setLineDash(c === "isothermal" ? dash : []);
      ctx.beginPath();
      for (let i = 0; i <= STEPS; i++) {
        const h = X_MIN + (i / STEPS) * (X_MAX - X_MIN);
        const y = toY(CURVES[c](h));
        if (i === 0) ctx.moveTo(toX(h), y);
        else ctx.lineTo(toX(h), y);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // ---- The chosen altitude ----
    const x = toX(km);
    const y = toY(nowHpa);
    const marked = on("altitude") || on("places");
    ctx.strokeStyle = marked ? tokens.cyan : tokens.textDim;
    ctx.lineWidth = u(marked ? 1.75 : 1);
    ctx.setLineDash([u(3), u(3)]);
    line(x, y, x, plot.bottom);
    line(plot.left, y, x, y);
    ctx.setLineDash([]);
    if (on("share")) {
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(4);
      line(x, y, x, plot.bottom);
    }
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(x, y, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (on("pressure") || on("temperature") || on("boil")) drawFocusRing(ctx, x, y, u(10), tokens.cyan, tokens.scale);

    // ---- Legend, in the empty upper right ----
    const rows: [string, "pressure" | "isothermal" | "dot"][] = [
      [t("standard"), "pressure"],
      [t("oneTemperature"), "isothermal"],
    ];
    if (place) rows.push([t(`places.${place[0]}`), "dot"]);
    ctx.font = tokens.fontLabel;
    const textW = Math.max(...rows.map(([text]) => ctx.measureText(text).width));
    const legendX = plot.right - textW - u(12);
    rows.forEach(([text, kind], i) => {
      const ry = plot.top + u(8 + 17 * i);
      if (kind === "dot") {
        ctx.fillStyle = tokens.cyan;
        ctx.beginPath();
        ctx.arc(legendX - u(14), ry, u(4), 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = colors[kind];
        ctx.lineWidth = u(2);
        ctx.setLineDash(kind === "isothermal" ? dash : []);
        line(legendX - u(24), ry, legendX - u(5), ry);
        ctx.setLineDash([]);
      }
      drawLabel(ctx, text, legendX, ry, { ...prose, plate: tokens.bg, scale: tokens.scale });
    });

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const c = nearest(pointer.x, pointer.y);
      const h = toKm(pointer.x);
      const value = CURVES[c](h);
      const my = toY(value);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, my, pointer.x, my);
      line(pointer.x, my, pointer.x, plot.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = colors[c];
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, my, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, hpa(value), plot.left - u(2), my, { ...plate, color: colors[c], align: "right" });
      drawLabel(ctx, signed(h, 1), pointer.x, plot.bottom + u(13), {
        ...plate,
        color: tokens.textBright,
        align: "center",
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
              { label: t("pressure"), value: `${hpa(nowHpa)} hPa`, color: "var(--color-cyan)", guideKey: "pressure" },
              {
                label: t("share"),
                value: `${((100 * now.pressure) / P_ATM).toFixed(1)}%`,
                color: "var(--color-mint)",
                guideKey: "share",
              },
              {
                label: t("isothermal"),
                value: `${hpa(CURVES.isothermal(km))} hPa`,
                color: "var(--color-amber)",
                guideKey: "isothermal",
              },
              { label: t("temperature"), value: `${signed(now.temperature - 273.15, 0)} °C`, guideKey: "temperature" },
              { label: t("boil"), value: `${(boilingPoint(now.pressure) - 273.15).toFixed(0)} °C`, guideKey: "boil" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("altitude")}
            guideKey="altitude"
            value={km}
            min={-0.5}
            max={X_MAX}
            step={0.01}
            onChange={setKm}
            display={`${signed(km, 2)} km`}
          />
          <LinkedRow guideKey="places">
            {PLACES.map(([key, value]) => (
              <Button key={key} active={km === value} aria-pressed={km === value} onClick={() => setKm(value)}>
                {t(`places.${key}`)}
              </Button>
            ))}
          </LinkedRow>
          <LinkedRow guideKey="axis">
            <span className="text-sm text-[var(--color-fg-2)]">{t("axis")}</span>
            <Button active={!log} aria-pressed={!log} onClick={() => setLog(false)}>
              {t("linear")}
            </Button>
            <Button active={log} aria-pressed={log} onClick={() => setLog(true)}>
              {t("logarithmic")}
            </Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
