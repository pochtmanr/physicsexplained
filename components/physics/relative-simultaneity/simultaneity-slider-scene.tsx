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
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { orderCanFlip, tPrimeDifference } from "@/lib/physics/relativity/simultaneity";
import { signed } from "./train-picture";

const US = 1e-6;
/** A and B are two light-microseconds apart: 599.6 m. */
const LIGHT_GAP_US = 2;
const SEPARATION = LIGHT_GAP_US * US * SPEED_OF_LIGHT;
const BETA_MAX = 0.8;
const DELAY_MAX_US = 3;
/** Holds every value the two sliders can produce: −2.67 to 7.67 µs. */
const AXIS: readonly [number, number] = [-3.2, 8.2];
const TICKS = [-2, 0, 2, 4, 6, 8];

const ROWS = ["still", "towardA", "towardB"] as const;
type Row = (typeof ROWS)[number];

/**
 * FIG.05d — one pair of events, three observers. A happens at x = 0, B a
 * distance of two light-microseconds away and `delay` later, for the observer
 * at rest. Each row puts B on that observer's own time axis, with A at zero:
 * Δt′ = γ(Δt − vΔx/c²). While Δt is shorter than light's travel time the
 * observer who moves towards B fast enough has B first; beyond it nobody has.
 */
export function SimultaneitySliderScene() {
  const t = useTranslations("scenes.simultaneitySlider");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.45,
    maxHeight: 330,
    minHeight: 250,
    initialWidth: 600,
    fullView: "fill",
  });
  const [beta, setBeta] = useState(0.6);
  const [delayUs, setDelayUs] = useState(0);

  const u = (n: number) => n * tokens.scale;
  const x0 = u(10);
  const x1 = width - u(10);
  const toPx = (us: number) => x0 + ((us - AXIS[0]) / (AXIS[1] - AXIS[0])) * (x1 - x0);
  const axisY = height - u(38);
  const rowHeight = (axisY - u(8)) / ROWS.length;
  const lineY = (i: number) => u(8) + (i + 1) * rowHeight - u(12);

  const betaOf: Record<Row, number> = { still: 0, towardA: -beta, towardB: beta };
  const delayFor = (row: Row) =>
    tPrimeDifference(delayUs * US, SEPARATION, 0, 0, betaOf[row]) / US;
  const colors: Record<Row, string> = { still: tokens.cyan, towardA: tokens.magenta, towardB: tokens.mint };
  const flips = orderCanFlip(delayUs * US, SEPARATION);

  const hover = useSceneHover(canvasRef, (_px, py) => {
    const i = Math.floor((py - u(8)) / rowHeight);
    return py >= u(8) && i < ROWS.length ? ROWS[i] : null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const tick of TICKS) {
      if (tick === 0) continue;
      ctx.moveTo(toPx(tick), u(8));
      ctx.lineTo(toPx(tick), axisY);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(toPx(0), u(8));
    ctx.lineTo(toPx(0), axisY);
    ctx.moveTo(x0, axisY);
    ctx.lineTo(x1, axisY);
    ctx.stroke();

    ROWS.forEach((row, i) => {
      const y = lineY(i);
      const focused = key === row;
      const dt = delayFor(row);
      const color = colors[row];
      ctx.globalAlpha = key !== null && ROWS.includes(key as Row) && !focused ? 0.45 : 1;

      ctx.strokeStyle = color;
      ctx.lineWidth = u(focused ? 2.5 : 1.5);
      ctx.beginPath();
      ctx.moveTo(x0, y);
      ctx.lineTo(x1, y);
      ctx.stroke();

      const a = toPx(0);
      const b = toPx(dt);
      if (key === "delay" || focused) {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(4);
        ctx.beginPath();
        ctx.moveTo(a, y);
        ctx.lineTo(b, y);
        ctx.stroke();
      }
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(a, y, u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = tokens.amber;
      const s = u(6);
      ctx.beginPath();
      ctx.moveTo(b, y - s);
      ctx.lineTo(b + s, y);
      ctx.lineTo(b, y + s);
      ctx.lineTo(b - s, y);
      ctx.fill();

      const letter = (text: string, px: number, ink: string) =>
        drawLabel(ctx, text, px, y - u(14), {
          bounds,
          color: ink,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg,
          scale: tokens.scale,
        });
      if (Math.abs(b - a) < u(18)) letter(dt < 0 ? "B A" : "A B", (a + b) / 2, tokens.textBright);
      else {
        letter("A", a, tokens.textBright);
        letter("B", b, tokens.amber);
      }

      const nameY = u(8) + i * rowHeight + u(11);
      drawLabel(ctx, t(row), x0, nameY, {
        bounds,
        color,
        font: tokens.fontLabel,
        direction: "inherit",
        plate: tokens.bg,
        scale: tokens.scale,
      });
      const verdict = Math.abs(dt) < 0.005 ? "together" : dt < 0 ? "bFirst" : "aFirst";
      drawLabel(ctx, t(verdict), x1, nameY, {
        bounds,
        color: tokens.textBright,
        align: "right",
        font: tokens.fontLabel,
        direction: "inherit",
        plate: tokens.bg,
        scale: tokens.scale,
      });
      ctx.globalAlpha = 1;
    });

    for (const tick of TICKS) {
      drawLabel(ctx, tick < 0 ? `−${-tick}` : String(tick), toPx(tick), axisY + u(11), {
        bounds,
        color: tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
      });
    }
    drawLabel(ctx, t("axis"), width / 2, axisY + u(27), {
      bounds,
      color: tokens.textLabel,
      align: "center",
      font: tokens.fontHudSmall,
      direction: "inherit",
    });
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
              ...ROWS.map((row) => ({
                label: t(`${row}Delay`),
                value: `${signed(delayFor(row))} µs`,
                color: { still: "var(--color-cyan)", towardA: "var(--color-magenta)", towardB: "var(--color-mint)" }[row],
                guideKey: row,
              })),
              {
                label: t("link"),
                value: delayUs === 0 ? "∞" : `${(LIGHT_GAP_US / delayUs).toFixed(2)} c`,
                guideKey: "link",
              },
              { label: t("order"), value: t(flips ? "orderFlips" : "orderFixed"), guideKey: "order" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={beta}
            min={0}
            max={BETA_MAX}
            step={0.05}
            onChange={setBeta}
            display={`${beta.toFixed(2)} c`}
          />
          <SceneSlider
            label={t("delay")}
            guideKey="delay"
            value={delayUs}
            min={0}
            max={DELAY_MAX_US}
            step={0.1}
            onChange={setDelayUs}
            display={`${delayUs.toFixed(1)} µs`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
