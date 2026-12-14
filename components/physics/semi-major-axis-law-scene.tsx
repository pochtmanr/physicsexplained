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
import { periodYears } from "@/lib/physics/semi-major-axis";

/** Semi-major axis (au) and sidereal period (years), as listed by JPL. */
const BODIES = [
  { key: "mercury", a: 0.3871, years: 0.2408 },
  { key: "venus", a: 0.7233, years: 0.6152 },
  { key: "earth", a: 1, years: 1 },
  { key: "mars", a: 1.5237, years: 1.8808 },
  { key: "jupiter", a: 5.2029, years: 11.863 },
  { key: "saturn", a: 9.5367, years: 29.447 },
  { key: "halley", a: 17.9, years: 75.8 },
  { key: "uranus", a: 19.189, years: 84.017 },
  { key: "neptune", a: 30.07, years: 164.79 },
] as const;

const A_RANGE = [0.3, 80] as const;
const T_RANGE = [0.14, 1000] as const;
const A_TICKS = [0.5, 1, 2, 5, 10, 20, 50];
const T_TICKS = [1, 10, 100, 1000];

/** Position of v between lo and hi on a logarithmic scale, 0 to 1. */
const logShare = (v: number, [lo, hi]: readonly [number, number]) =>
  Math.log(v / lo) / Math.log(hi / lo);

/** Three significant figures, without an exponent. */
const figures = (v: number) => (v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2));

/**
 * Period against semi-major axis on logarithmic scales, with the planets and
 * Halley's comet on one line of slope 3/2. A movable orbit round a star of
 * chosen mass lies on a parallel line.
 */
export function SemiMajorAxisLawScene() {
  const t = useTranslations("scenes.semiMajorAxisLaw");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.64,
    maxHeight: 420,
    minHeight: 390,
    initialWidth: 640,
    fullView: "fill",
  });
  const [logA, setLogA] = useState(0.4);
  const [logM, setLogM] = useState(0);
  const a = Math.pow(10, logA);
  const suns = Math.pow(10, logM);
  const period = periodYears(a, suns);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const titleRow = u(30);
  const tickRow = u(42);
  const plot = { left: u(44), right: width - u(16), top: titleRow, bottom: height - tickRow };
  const plotW = plot.right - plot.left;
  const plotH = plot.bottom - plot.top;
  const toX = (au: number) => plot.left + logShare(au, A_RANGE) * plotW;
  const toY = (years: number) => plot.bottom - logShare(years, T_RANGE) * plotH;
  const toA = (px: number) =>
    A_RANGE[0] * Math.pow(A_RANGE[1] / A_RANGE[0], (px - plot.left) / plotW);
  const inPlot = (px: number, py: number) =>
    px >= plot.left && px <= plot.right && py >= plot.top && py <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (!inPlot(px, py)) return null;
    if (Math.hypot(px - toX(a), py - toY(period)) <= u(10)) return "period";
    const body = BODIES.map((b) => ({
      key: b.key,
      gap: Math.hypot(px - toX(b.a), py - toY(b.years)),
    })).sort((p, q) => p.gap - q.gap)[0]!;
    if (body.gap <= u(9)) return body.key === "halley" ? "halley" : "planets";
    const onTop = Math.abs(py - toY(8)) <= u(7) && px >= toX(1) && px <= toX(4);
    const onSide = Math.abs(px - toX(1)) <= u(7) && py >= toY(8) && py <= toY(1);
    if (onTop || onSide) return "slope";
    if (Math.abs(py - toY(periodYears(toA(px), suns))) <= u(8)) return "mass";
    return Math.abs(py - toY(periodYears(toA(px)))) <= u(8) ? "planets" : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;

    // Grid, axes and ticks
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const x of A_TICKS) {
      ctx.moveTo(toX(x), plot.top);
      ctx.lineTo(toX(x), plot.bottom);
    }
    for (const y of T_TICKS) {
      ctx.moveTo(plot.left, toY(y));
      ctx.lineTo(plot.right, toY(y));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, plot.bottom);
    ctx.lineTo(plot.right, plot.bottom);
    ctx.stroke();
    for (const x of A_TICKS) {
      drawLabel(ctx, String(x), toX(x), plot.bottom + u(11), { ...small, align: "center" });
    }
    for (const y of T_TICKS) {
      drawLabel(ctx, String(y), plot.left - u(6), toY(y), { ...small, align: "right" });
    }
    const title = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    drawLabel(ctx, t("periodAxis"), u(8), titleRow / 2, title);
    drawLabel(ctx, t("distanceAxis"), plot.right, height - u(11), { ...title, align: "right" });

    // The line for the Sun and the line for the chosen star
    const line = (mass: number, color: string, w: number, dash: number[]) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(plot.left, plot.top, plotW, plotH);
      ctx.clip();
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(toX(A_RANGE[0]), toY(periodYears(A_RANGE[0], mass)));
      ctx.lineTo(toX(A_RANGE[1]), toY(periodYears(A_RANGE[1], mass)));
      ctx.stroke();
      ctx.restore();
    };
    line(1, hexToRgba(tokens.cyan, 0.7), u(activeKey === "planets" ? 2.5 : 1.5), []);
    const massOn = activeKey === "mass" || activeKey === "ratio";
    line(suns, tokens.magenta, u(massOn ? 3 : 1.5), [u(6), u(4)]);

    // Four times the axis, eight times the period
    const slopeOn = activeKey === "slope";
    ctx.strokeStyle = slopeOn ? tokens.textBright : tokens.textLabel;
    ctx.lineWidth = u(slopeOn ? 2 : 1);
    ctx.beginPath();
    ctx.moveTo(toX(1), toY(1));
    ctx.lineTo(toX(1), toY(8));
    ctx.lineTo(toX(4), toY(8));
    ctx.stroke();

    // The chosen orbit, led to both axes
    const orbitOn = activeKey === "period" || activeKey === "axis";
    ctx.strokeStyle = hexToRgba(tokens.magenta, orbitOn ? 1 : 0.6);
    ctx.lineWidth = u(orbitOn ? 1.5 : 1);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(plot.left, toY(period));
    ctx.lineTo(toX(a), toY(period));
    ctx.lineTo(toX(a), plot.bottom);
    ctx.stroke();
    ctx.setLineDash([]);

    // Names first, so that no plate covers a point
    for (const body of BODIES) {
      // Halley's comet is close to Uranus, so its name goes on the other side.
      const halley = body.key === "halley";
      drawLabel(
        ctx,
        t(body.key),
        toX(body.a) + (halley ? -u(9) : u(8)),
        toY(body.years) + (halley ? -u(9) : u(8)),
        {
          ...plate,
          color: halley ? tokens.amber : tokens.textDim,
          align: halley ? "right" : "left",
          direction: "inherit",
        },
      );
    }
    const factor = { ...plate, color: slopeOn ? tokens.textBright : tokens.textLabel } as const;
    drawLabel(ctx, "×8", toX(1) - u(4), (toY(1) + toY(8)) / 2, { ...factor, align: "right" });
    drawLabel(ctx, "×4", (toX(1) + toX(4)) / 2, toY(8) - u(10), { ...factor, align: "center" });

    for (const body of BODIES) {
      const [x, y] = [toX(body.a), toY(body.years)];
      ctx.beginPath();
      if (body.key === "halley") {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(activeKey === "halley" ? 3 : 2);
        ctx.arc(x, y, u(6), 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = tokens.cyan;
        ctx.arc(x, y, u(activeKey === "planets" ? 5 : 3.5), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.arc(toX(a), toY(period), u(5), 0, Math.PI * 2);
    ctx.fill();
    if (orbitOn) drawFocusRing(ctx, toX(a), toY(period), u(10), tokens.magenta, scale);

    // Measurement along the line under the pointer
    if (pointer && inPlot(pointer.x, pointer.y) && (activeKey === "mass" || activeKey === "planets")) {
      const at = toA(pointer.x);
      const years = periodYears(at, activeKey === "mass" ? suns : 1);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(plot.left, toY(years));
      ctx.lineTo(pointer.x, toY(years));
      ctx.lineTo(pointer.x, plot.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      const value = { ...plate, color: tokens.textBright } as const;
      drawLabel(ctx, figures(years), plot.left - u(2), toY(years), { ...value, align: "right" });
      drawLabel(ctx, figures(at), pointer.x, plot.bottom + u(11), { ...value, align: "center" });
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
                label: t("period"),
                value: t("years", { value: figures(period) }),
                color: "var(--color-magenta)",
                guideKey: "period",
              },
              {
                label: "a³ / T²",
                value: `${(a ** 3 / period ** 2).toFixed(2)} au³/yr²`,
                guideKey: "ratio",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("axis")}
            guideKey="axis"
            value={logA}
            min={-0.3}
            max={1.7}
            step={0.02}
            onChange={setLogA}
            display={`a = ${figures(a)} au`}
          />
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={logM}
            min={-0.7}
            max={0.7}
            step={0.02}
            onChange={setLogM}
            display={t("suns", { value: suns.toFixed(2) })}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
