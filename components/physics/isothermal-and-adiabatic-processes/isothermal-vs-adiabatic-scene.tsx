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
import {
  adiabaticCurve,
  createPvMapping,
  isothermalCurve,
  type PvPoint,
} from "@/lib/physics/thermodynamics/pv-plot";
import {
  DIATOMIC,
  MONATOMIC,
  R_GAS,
  adiabaticFinalPressure,
  compareProcesses,
  isothermalFinalPressure,
} from "@/lib/physics/thermodynamics/processes";

/** One mole of gas at 300 K in 40 litres. */
const N = 1;
const T1 = 300;
const V1 = 0.04;
const START: PvPoint = { V: V1, P: (N * R_GAS * T1) / V1 };
/** Smallest final volume, m³. The pressure axis holds a monatomic gas squeezed this far (629 kPa). */
const V_MIN = 0.01;
const DOMAIN = { vMin: 0.006, vMax: 0.044, pMin: 0, pMax: 700_000 };
const V_TICKS = [10, 20, 30, 40];
const P_TICKS = [0, 200, 400, 600];

type Path = "isotherm" | "adiabat";

/**
 * FIG.07a — the same squeeze, two laws. A gas is compressed from one start
 * point to one final volume, once at constant temperature (PV = const) and
 * once with no heat exchanged (PVᵞ = const).
 */
export function IsothermalVsAdiabaticScene() {
  const t = useTranslations("scenes.isothermalVsAdiabatic");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.64,
    maxHeight: 380,
    minHeight: 320,
    fullView: "fill",
  });
  const [v2, setV2] = useState(0.018);
  const [diatomic, setDiatomic] = useState(false);
  const gamma = diatomic ? DIATOMIC.gamma : MONATOMIC.gamma;
  const outcome = compareProcesses(N, T1, START.P, V1, v2, gamma);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(44), right: width - u(14), top: u(28), bottom: height - u(42) };
  const { toPx, toData } = createPvMapping(DOMAIN, {
    left: plot.left,
    top: plot.top,
    width: plot.right - plot.left,
    height: plot.bottom - plot.top,
  });
  const pressure = (path: Path, V: number) =>
    path === "isotherm" ? isothermalFinalPressure(START.P, V1, V) : adiabaticFinalPressure(START.P, V1, V, gamma);
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  /** The volume under the pointer, kept to the part of the axis the paths cover. */
  const volumeAt = (x: number) => Math.min(V1, Math.max(v2, toData(x, 0).V));
  const nearest = (x: number, y: number): Path => {
    const V = volumeAt(x);
    const gap = (path: Path) => Math.abs(y - toPx({ V, P: pressure(path, V) }).y);
    return gap("isotherm") < gap("adiabat") ? "isotherm" : "adiabat";
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) =>
    inPlot(x, y) ? (nearest(x, y) === "isotherm" ? "isoPressure" : "adPressure") : null,
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (...keys: string[]) => activeKey !== null && keys.includes(activeKey);
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const colors = { isotherm: tokens.red, adiabat: tokens.cyan };
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const p of P_TICKS) {
      const { y } = toPx({ V: DOMAIN.vMin, P: p * 1000 });
      ctx.strokeStyle = tokens.grid;
      line(plot.left, y, plot.right, y);
      drawLabel(ctx, String(p), plot.left - u(6), y, { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    for (const v of V_TICKS) {
      const { x } = toPx({ V: v / 1000, P: 0 });
      line(x, plot.bottom, x, plot.bottom + u(4));
      drawLabel(ctx, String(v), x, plot.bottom + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, t("pressureAxis"), u(6), plot.top - u(14), prose);
    drawLabel(ctx, t("volumeAxis"), (plot.left + plot.right) / 2, plot.bottom + u(31), { ...prose, align: "center" });

    // ---- Paths ----
    const active: Record<Path, boolean> = {
      isotherm: on("isoPressure", "isoWork"),
      adiabat: on("adPressure", "adTemperature", "adWork", "gas"),
    };
    const focused = active.isotherm || active.adiabat;
    const points: Record<Path, PvPoint[]> = {
      isotherm: isothermalCurve(START, v2, 80),
      adiabat: adiabaticCurve(START, v2, gamma, 80),
    };
    for (const path of ["isotherm", "adiabat"] as const) {
      const px = points[path].map(toPx);
      if (on(path === "isotherm" ? "isoWork" : "adWork")) {
        ctx.fillStyle = hexToRgba(colors[path], 0.18);
        ctx.beginPath();
        ctx.moveTo(px[0].x, plot.bottom);
        for (const p of px) ctx.lineTo(p.x, p.y);
        ctx.lineTo(px[px.length - 1].x, plot.bottom);
        ctx.closePath();
        ctx.fill();
      }
      ctx.strokeStyle = focused && !active[path] ? hexToRgba(colors[path], 0.35) : colors[path];
      ctx.lineWidth = u(active[path] ? 3 : 2);
      ctx.beginPath();
      px.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
      const end = px[px.length - 1];
      ctx.fillStyle = colors[path];
      ctx.beginPath();
      ctx.arc(end.x, end.y, u(5), 0, Math.PI * 2);
      ctx.fill();
      if (active[path]) drawFocusRing(ctx, end.x, end.y, u(10), colors[path], tokens.scale);
    }

    // ---- Start and final volume ----
    if (on("volume")) {
      const { x } = toPx({ V: v2, P: 0 });
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.5);
      ctx.setLineDash([u(4), u(3)]);
      line(x, plot.top, x, plot.bottom);
      ctx.setLineDash([]);
    }
    const start = toPx(START);
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(start.x, start.y, u(5), 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, t("start"), start.x, start.y - u(16), { ...prose, align: "center" });

    // ---- Legend, in the empty upper corner ----
    const rows: [string, Path][] = [
      [t("adiabat"), "adiabat"],
      [t("isotherm"), "isotherm"],
    ];
    ctx.font = tokens.fontLabel;
    const textW = Math.max(...rows.map(([text]) => ctx.measureText(text).width));
    const legendX = plot.right - textW - u(12);
    rows.forEach(([text, path], i) => {
      const y = plot.top + u(8 + 17 * i);
      ctx.strokeStyle = colors[path];
      ctx.lineWidth = u(2);
      line(legendX - u(24), y, legendX - u(5), y);
      drawLabel(ctx, text, legendX, y, { ...prose, plate: tokens.bg, scale: tokens.scale });
    });

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const path = nearest(pointer.x, pointer.y);
      const V = volumeAt(pointer.x);
      const P = pressure(path, V);
      const { x, y } = toPx({ V, P });
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, y, x, y);
      line(x, y, x, plot.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = colors[path];
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, (P / 1000).toFixed(0), plot.left - u(2), y, { ...plate, color: colors[path], align: "right" });
      drawLabel(ctx, (V * 1000).toFixed(1), x, plot.bottom + u(13), {
        ...plate,
        color: tokens.textBright,
        align: "center",
      });
    }
  });

  const kPa = (p: number) => `${(p / 1000).toFixed(0)} kPa`;
  const kJ = (w: number) => `${(-w / 1000).toFixed(2)} kJ`;
  const { props: gasLink } = useFigureLinkTarget("gas", "scene");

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
                label: t("adPressure"),
                value: kPa(outcome.adiabatic.P2),
                color: "var(--color-cyan)",
                guideKey: "adPressure",
              },
              {
                label: t("adTemperature"),
                value: `${outcome.adiabatic.T2.toFixed(0)} K`,
                color: "var(--color-cyan)",
                guideKey: "adTemperature",
              },
              { label: t("adWork"), value: kJ(outcome.adiabatic.W), color: "var(--color-cyan)", guideKey: "adWork" },
              {
                label: t("isoPressure"),
                value: kPa(outcome.isothermal.P2),
                color: "var(--color-red)",
                guideKey: "isoPressure",
              },
              { label: t("isoWork"), value: kJ(outcome.isothermal.W), color: "var(--color-red)", guideKey: "isoWork" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("volume")}
            guideKey="volume"
            value={v2}
            min={V_MIN}
            max={0.039}
            step={0.0005}
            onChange={setV2}
            display={`${(v2 * 1000).toFixed(1)} L`}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...gasLink}>
            <Button active={!diatomic} aria-pressed={!diatomic} onClick={() => setDiatomic(false)}>
              {t("monatomic")}
            </Button>
            <Button active={diatomic} aria-pressed={diatomic} onClick={() => setDiatomic(true)}>
              {t("diatomic")}
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
