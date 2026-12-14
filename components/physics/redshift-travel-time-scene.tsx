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
import { ageThen, sizeThen, travelTime } from "@/lib/physics/redshift";

const Z_MAX = 15;
const TICKS = [0, 1, 5, 10, 15];
/** Top of the time axis, billions of years: room above the Big Bang line. */
const TIME_TOP = 17;
const AGE_NOW = ageThen(0);
/** Finer steps where the curves bend. */
const CURVE = Array.from({ length: 181 }, (_, i) => {
  const z = Z_MAX * (i / 180) ** 2;
  return { z, time: travelTime(z), size: 100 * sizeThen(z) };
});
/** Objects with a measured redshift (sources in the article). */
const OBJECTS = [
  { name: "3C 273", z: 0.158 },
  { name: "J0313−1806", z: 7.642 },
  { name: "MoM-z14", z: 14.44 },
].map((o) => ({ ...o, time: travelTime(o.z) }));

/**
 * How long the light has travelled, and how large the universe was when it
 * left, against redshift. The time flattens out below the age of the
 * universe: most of the redshift scale belongs to the first billion years.
 */
export function RedshiftTravelTimeScene() {
  const t = useTranslations("scenes.redshiftTravelTime");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.7,
    maxHeight: 440,
    minHeight: 380,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;

  const [z, setZ] = useState(1);
  const time = travelTime(z);
  const age = ageThen(z);
  const size = 100 * sizeThen(z);

  // ---- Layout ---- time above, size below, one redshift axis
  const left = u(38);
  const right = width - u(16);
  const bottom = height - u(42);
  const room = bottom - u(28) - u(42);
  const upper = { top: u(28), bottom: u(28) + room * 0.6 };
  const lower = { top: bottom - room * 0.4, bottom };
  const toX = (v: number) => left + (v / Z_MAX) * (right - left);
  const toTime = (gyr: number) =>
    upper.bottom - (gyr / TIME_TOP) * (upper.bottom - upper.top);
  const toSize = (percent: number) =>
    lower.bottom - (percent / 100) * (lower.bottom - lower.top);
  const here = { x: toX(z), time: toTime(time), size: toSize(size) };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < left || x > right) return null;
    if (y >= lower.top && y <= lower.bottom) return "size";
    if (y < upper.top || y > upper.bottom) return null;
    for (const o of OBJECTS) {
      if (Math.hypot(x - toX(o.z), y - toTime(o.time)) < u(8)) return "objects";
    }
    const at = travelTime(((x - left) / (right - left)) * Z_MAX);
    return y < toTime(at) - u(3) ? "age" : "time";
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, scale: tokens.scale } as const;
    const tick = { ...small, color: tokens.textLabel } as const;
    const line = (points: readonly { x: number; y: number }[]) => {
      ctx.beginPath();
      points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
    };
    const dot = (x: number, y: number, r: number, fill: string, ring?: string) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      if (!ring) return;
      ctx.strokeStyle = ring;
      ctx.lineWidth = u(2);
      ctx.stroke();
    };

    // ---- Grid and axes ----
    ctx.lineWidth = 1;
    const grid = hexToRgba(tokens.axes, 0.35);
    for (const gyr of [0, 5, 10]) {
      ctx.strokeStyle = grid;
      line([{ x: left, y: toTime(gyr) }, { x: right, y: toTime(gyr) }]);
      drawLabel(ctx, String(gyr), left - u(6), toTime(gyr), { ...tick, align: "right" });
    }
    for (const percent of [0, 50, 100]) {
      ctx.strokeStyle = grid;
      line([{ x: left, y: toSize(percent) }, { x: right, y: toSize(percent) }]);
      drawLabel(ctx, `${percent}%`, left - u(5), toSize(percent), {
        ...tick,
        align: "right",
        margin: 1,
      });
    }
    ctx.strokeStyle = tokens.axes;
    for (const p of [upper, lower]) {
      line([{ x: left, y: p.top }, { x: left, y: p.bottom }, { x: right, y: p.bottom }]);
      for (const v of TICKS) {
        line([{ x: toX(v), y: p.bottom }, { x: toX(v), y: p.bottom + u(4) }]);
      }
    }
    for (const v of TICKS) {
      drawLabel(ctx, String(v), toX(v), lower.bottom + u(13), { ...tick, align: "center" });
    }

    // ---- Age of the universe, and what is left of it above the curve ----
    const ageOn = activeKey === "age";
    ctx.strokeStyle = ageOn ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(ageOn ? 2 : 1.25);
    ctx.setLineDash([u(6), u(4)]);
    line([{ x: left, y: toTime(AGE_NOW) }, { x: right, y: toTime(AGE_NOW) }]);
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(ageOn ? 5 : 3);
    line([{ x: here.x, y: here.time }, { x: here.x, y: toTime(AGE_NOW) }]);

    // ---- The chosen redshift, through both graphs ----
    const on = activeKey === "redshift";
    ctx.strokeStyle = on ? tokens.textBright : hexToRgba(tokens.textBright, 0.5);
    ctx.lineWidth = u(on ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    line([{ x: here.x, y: here.time }, { x: here.x, y: upper.bottom }]);
    line([{ x: here.x, y: here.size }, { x: here.x, y: lower.bottom }]);
    ctx.setLineDash([]);

    // ---- Curves ----
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "time" ? 3.5 : 2.25);
    line(CURVE.map((p) => ({ x: toX(p.z), y: toTime(p.time) })));
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "size" ? 3.5 : 2.25);
    line(CURVE.map((p) => ({ x: toX(p.z), y: toSize(p.size) })));

    for (const o of OBJECTS) {
      const x = toX(o.z);
      const y = toTime(o.time);
      dot(x, y, u(3.5), tokens.bg1, tokens.textBright);
      if (activeKey === "objects") drawFocusRing(ctx, x, y, u(9), tokens.textBright, tokens.scale);
      // Below the curve: beside the first point, under the others.
      const beside = o.z < 1;
      drawLabel(ctx, o.name, beside ? x + u(16) : x, beside ? y + u(3) : y + u(17), {
        ...small,
        align: beside ? "left" : "center",
        color: tokens.textDim,
        plate: tokens.bg1,
      });
    }
    dot(here.x, here.time, u(5), tokens.cyan);
    dot(here.x, here.size, u(5), tokens.amber);

    // ---- Measurement at the pointer ----
    if (pointer && pointer.x >= left && pointer.x <= right) {
      const pz = ((pointer.x - left) / (right - left)) * Z_MAX;
      const inUpper = pointer.y >= upper.top && pointer.y <= upper.bottom;
      const inLower = pointer.y >= lower.top && pointer.y <= lower.bottom;
      if (inUpper || inLower) {
        const value = inUpper ? travelTime(pz) : 100 * sizeThen(pz);
        const y = inUpper ? toTime(value) : toSize(value);
        const color = inUpper ? tokens.cyan : tokens.amber;
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line([{ x: left, y }, { x: pointer.x, y }, { x: pointer.x, y: lower.bottom }]);
        ctx.setLineDash([]);
        dot(pointer.x, y, u(4), tokens.bg1, color);
        const plate = { ...small, plate: tokens.bg1 } as const;
        drawLabel(ctx, inUpper ? value.toFixed(1) : `${value.toFixed(0)}%`, left - u(2), y, {
          ...plate,
          color,
          align: "right",
          margin: 1,
        });
        drawLabel(ctx, pz.toFixed(1), pointer.x, lower.bottom + u(13), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    }

    // ---- Words ----
    const words = { ...small, direction: "inherit" } as const;
    const title = { ...words, font: tokens.fontLabel, color: tokens.textDim } as const;
    drawLabel(ctx, t("timeAxis"), u(8), u(13), title);
    drawLabel(ctx, t("sizeAxis"), u(8), lower.top - u(17), title);
    drawLabel(ctx, t("bigBang"), right - u(2), toTime(AGE_NOW) - u(10), {
      ...words,
      align: "right",
      color: tokens.textDim,
    });
    drawLabel(ctx, t("redshiftAxis"), (left + right) / 2, lower.bottom + u(30), {
      ...words,
      align: "center",
      color: tokens.textLabel,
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
              {
                label: t("time"),
                value: time.toFixed(2),
                color: "var(--color-cyan)",
                guideKey: "time",
              },
              {
                label: t("age"),
                value: age.toFixed(2),
                color: "var(--color-magenta)",
                guideKey: "age",
              },
              {
                label: t("size"),
                value: `${size.toFixed(0)}%`,
                color: "var(--color-amber)",
                guideKey: "size",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("redshift")}
            guideKey="redshift"
            value={z}
            min={0}
            max={Z_MAX}
            step={0.02}
            onChange={setZ}
            display={`z = ${z.toFixed(2)}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
