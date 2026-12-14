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
  formatTick,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  CAYENNE_LATITUDE,
  PARIS_LATITUDE,
  normalGravity,
  rateFromLatitude,
  rateFromTemperature,
  type RodMetal,
} from "@/lib/physics/clock-rate";

const T_REACH = 20;
const METALS: readonly RodMetal[] = ["brass", "steel", "invar"];

/** A number with a true minus sign, and a plus when it gains. */
function signed(value: number, decimals: number): string {
  const text = Math.abs(value).toFixed(decimals);
  if (Number(text) === 0) return text;
  return `${value < 0 ? "−" : "+"}${text}`;
}

interface Curve {
  key: string;
  f: (x: number) => number;
  color: string;
}

/** How much a pendulum clock gains or loses a day, against temperature and latitude. */
export function ClockRateScene() {
  const t = useTranslations("scenes.clockRate");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.95,
    maxHeight: 540,
    minHeight: 380,
    initialWidth: 560,
    fullView: "fill",
  });
  const [dT, setDT] = useState(10);
  const [latitude, setLatitude] = useState(5);

  const u = (n: number) => n * tokens.scale;
  const graphX = u(52);
  const graphW = width - graphX - u(18);
  const titleRow = u(20);
  const tickRow = u(22);
  const gap = u(10);
  const graphH = (height - u(6) - 2 * (titleRow + tickRow) - gap) / 2;
  const graphTop = (i: number) => u(6) + i * (titleRow + graphH + tickRow + gap) + titleRow;

  const colors: Record<RodMetal, string> = {
    steel: tokens.cyan,
    brass: tokens.amber,
    invar: tokens.mint,
  };
  const graphs = [
    {
      title: t("temperatureTitle"),
      unit: "°C",
      lo: -T_REACH,
      hi: T_REACH,
      yLo: -18,
      yHi: 18,
      tickStep: width > u(480) ? 5 : 10,
      at: dT,
      slider: "temperature",
      curves: METALS.map(
        (m): Curve => ({ key: m, f: (x) => rateFromTemperature(m, x), color: colors[m] }),
      ),
    },
    {
      title: t("latitudeTitle"),
      unit: "°N",
      lo: 0,
      hi: 90,
      yLo: -150,
      yHi: 120,
      tickStep: width > u(480) ? 10 : 30,
      at: latitude,
      slider: "latitude",
      curves: [{ key: "place", f: (x: number) => rateFromLatitude(x), color: tokens.magenta }] as Curve[],
    },
  ];
  type Graph = (typeof graphs)[number];
  const xPx = (g: Graph, x: number) => graphX + ((x - g.lo) / (g.hi - g.lo)) * graphW;
  const yPx = (g: Graph, i: number, y: number) =>
    graphTop(i) + graphH - ((y - g.yLo) / (g.yHi - g.yLo)) * graphH;
  /** The curve of a graph nearest to a pointer position. */
  const nearest = (g: Graph, i: number, x: number, y: number) => {
    const value = g.lo + ((x - graphX) / graphW) * (g.hi - g.lo);
    return g.curves.reduce((best, c) =>
      Math.abs(yPx(g, i, c.f(value)) - y) < Math.abs(yPx(g, i, best.f(value)) - y) ? c : best,
    );
  };
  const graphUnder = (x: number, y: number) =>
    x < graphX || x > graphX + graphW
      ? -1
      : graphs.findIndex((_, i) => y >= graphTop(i) && y <= graphTop(i) + graphH);

  const hover = useSceneHover(canvasRef, (x, y) => {
    const i = graphUnder(x, y);
    return i < 0 ? null : nearest(graphs[i]!, i, x, y).key;
  });
  const { activeKey, pointer } = hover;

  // Static drawing: repainted after every render, so it follows the sliders,
  // the pointer, the theme and the size alike.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    graphs.forEach((g, i) => {
      const top = graphTop(i);
      const bottom = top + graphH;
      const { ticks, step } = niceTicks(g.yLo, g.yHi, graphH > u(150) ? 6 : 4);
      const xTicks: number[] = [];
      for (let x = g.lo; x <= g.hi; x += g.tickStep) xTicks.push(x);

      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const x of xTicks) {
        ctx.moveTo(xPx(g, x), top);
        ctx.lineTo(xPx(g, x), bottom);
      }
      for (const y of ticks) {
        ctx.moveTo(graphX, yPx(g, i, y));
        ctx.lineTo(graphX + graphW, yPx(g, i, y));
      }
      ctx.stroke();

      // The line of a clock that keeps perfect time.
      ctx.strokeStyle = tokens.axes;
      ctx.beginPath();
      ctx.moveTo(graphX, yPx(g, i, 0));
      ctx.lineTo(graphX + graphW, yPx(g, i, 0));
      ctx.moveTo(graphX, top);
      ctx.lineTo(graphX, bottom);
      ctx.stroke();

      // The slider's value.
      const sliderOn = activeKey === g.slider;
      ctx.strokeStyle = sliderOn ? tokens.cyan : tokens.axes;
      ctx.lineWidth = sliderOn ? u(1.5) : 1;
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(xPx(g, g.at), top);
      ctx.lineTo(xPx(g, g.at), bottom);
      ctx.stroke();
      ctx.setLineDash([]);

      const picked = g.curves.some((c) => c.key === activeKey);
      for (const c of g.curves) {
        const on = c.key === activeKey || (c.key === "place" && activeKey === "gravity");
        ctx.strokeStyle = c.color;
        ctx.lineWidth = u(on ? 3 : 2);
        ctx.globalAlpha = picked && !on ? 0.35 : 1;
        ctx.beginPath();
        for (let k = 0; k <= 90; k++) {
          const x = g.lo + (k / 90) * (g.hi - g.lo);
          if (k === 0) ctx.moveTo(xPx(g, x), yPx(g, i, c.f(x)));
          else ctx.lineTo(xPx(g, x), yPx(g, i, c.f(x)));
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = c.color;
        ctx.beginPath();
        ctx.arc(xPx(g, g.at), yPx(g, i, c.f(g.at)), u(4), 0, Math.PI * 2);
        ctx.fill();
      }

      if (i === 0) {
        // Names at the right-hand end, where the lines have spread apart,
        // each just above its own line.
        for (const c of g.curves) {
          drawLabel(ctx, t(c.key), graphX + graphW - u(4), yPx(g, i, c.f(T_REACH)) - u(11), {
            bounds,
            color: c.color,
            align: "right",
            direction: "inherit",
            font: tokens.fontHudSmall,
          });
        }
      } else {
        for (const [key, where, dx, dy, align] of [
          ["paris", PARIS_LATITUDE, 8, 11, "left"],
          ["cayenne", CAYENNE_LATITUDE, 4, -13, "left"],
        ] as const) {
          const at = { x: xPx(g, where), y: yPx(g, i, rateFromLatitude(where)) };
          ctx.fillStyle = tokens.bg1;
          ctx.strokeStyle = tokens.textBright;
          ctx.lineWidth = u(1.5);
          ctx.beginPath();
          ctx.arc(at.x, at.y, u(4), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          drawLabel(ctx, t(key), at.x + u(dx), at.y + u(dy), {
            bounds,
            color: tokens.textDim,
            align,
            direction: "inherit",
            font: tokens.fontHudSmall,
          });
        }
      }

      drawLabel(ctx, g.title, graphX, top - titleRow / 2 - u(1), {
        bounds,
        color: tokens.textDim,
        direction: "inherit",
        font: tokens.fontLabel,
      });
      for (const y of ticks) {
        drawLabel(ctx, formatTick(y, step).replace("-", "−"), graphX - u(6), yPx(g, i, y), {
          bounds,
          color: tokens.textLabel,
          align: "right",
          font: tokens.fontHudSmall,
        });
      }
      for (const x of xTicks) {
        const text = i === 0 ? signed(x, 0) : String(x);
        drawLabel(ctx, text, xPx(g, x), bottom + u(12), {
          bounds,
          color: tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, g.unit, graphX - u(24), bottom + u(12), {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });

      // Measurement guidelines from the nearest curve to both axes.
      if (pointer && graphUnder(pointer.x, pointer.y) === i) {
        const c = nearest(g, i, pointer.x, pointer.y);
        const x = g.lo + ((pointer.x - graphX) / graphW) * (g.hi - g.lo);
        const at = { x: pointer.x, y: yPx(g, i, c.f(x)) };
        ctx.strokeStyle = c.color;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(graphX, at.y);
        ctx.lineTo(at.x, at.y);
        ctx.lineTo(at.x, bottom);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(at.x, at.y, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = {
          bounds,
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        };
        drawLabel(ctx, signed(c.f(x), 1), graphX - u(4), at.y, { ...plate, color: c.color, align: "right" });
        drawLabel(ctx, i === 0 ? `${signed(x, 1)} °C` : `${x.toFixed(0)}° N`, at.x, bottom - u(3), {
          ...plate,
          color: tokens.textBright,
          align: "center",
          baseline: "bottom",
        });
      }
    });
  });

  const perDay = (value: number, decimals: number) => `${signed(value, decimals)} ${t("perDay")}`;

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
              ...(["steel", "brass", "invar"] as const).map((m) => ({
                label: t(m),
                value: perDay(rateFromTemperature(m, dT), 2),
                color: { steel: "var(--color-cyan)", brass: "var(--color-amber)", invar: "var(--color-mint)" }[m],
                guideKey: m,
              })),
              {
                label: t("place"),
                value: perDay(rateFromLatitude(latitude), 0),
                color: "var(--color-magenta)",
                guideKey: "place",
              },
              { label: "g", value: `${normalGravity(latitude).toFixed(3)} m/s²`, guideKey: "gravity" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("temperature")}
            guideKey="temperature"
            value={dT}
            min={-T_REACH}
            max={T_REACH}
            step={1}
            onChange={setDT}
            display={`${signed(dT, 0)} °C`}
          />
          <SceneSlider
            label={t("latitude")}
            guideKey="latitude"
            value={latitude}
            min={0}
            max={90}
            step={1}
            onChange={setLatitude}
            display={`${latitude}° N`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
