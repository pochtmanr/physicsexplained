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
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { JOULES_PER_CALORIE_15C } from "@/lib/physics/thermodynamics/heat-from-work";
import {
  EQUIVALENT_MEASUREMENTS,
  equivalentError,
  joulesPerCalorieToFootPounds,
  type EquivalentMeasurement,
} from "@/lib/physics/thermodynamics/heat-units";
import { LinkedRow, signed, strokeLine } from "./heat-kit";

const COUNT = EQUIVALENT_MEASUREMENTS.length;
/** The two vertical ranges, J/cal: everything, and the neighbourhood of today's value. */
const RANGES = {
  all: { low: 3.4, high: 5.8, ticks: [3.5, 4, 4.5, 5, 5.5] },
  close: { low: 4.1, high: 4.26, ticks: [4.1, 4.15, 4.2, 4.25] },
} as const;
type Zoom = keyof typeof RANGES;

/**
 * Published values of the mechanical equivalent of heat from 1798 to 1850,
 * in order of publication, against today's 4.186 joules per calorie. The
 * points close in on one number whatever is rubbed, stirred or driven.
 */
export function EquivalentMeasurementsScene() {
  const t = useTranslations("scenes.equivalentMeasurements");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 400,
    minHeight: 320,
    initialWidth: 640,
    fullView: "fill",
  });
  const [index, setIndex] = useState(COUNT - 3);
  const [zoom, setZoom] = useState<Zoom>("all");
  const chosen = EQUIVALENT_MEASUREMENTS[index]!;
  const range = RANGES[zoom];

  // ---- Layout: the measurements evenly spaced, in order of publication ----
  const u = (n: number) => n * tokens.scale;
  const left = u(46);
  const right = width - u(14);
  // On a phone the legend does not fit beside the name of the axis: it gets a line of its own.
  const narrow = width < u(440);
  const top = u(narrow ? 46 : 30);
  const bottom = height - u(40);
  const toX = (i: number) => left + ((i + 0.6) / (COUNT + 0.2)) * (right - left);
  const toY = (j: number) => bottom - ((j - range.low) / (range.high - range.low)) * (bottom - top);
  /** Where a point is drawn: on the frame when its value lies outside the range. */
  const place = (m: EquivalentMeasurement) => {
    const y = toY(m.joulesPerCalorie);
    return { y: Math.min(bottom, Math.max(top, y)), outside: y < top ? "above" : y > bottom ? "below" : null } as const;
  };
  const todayY = toY(JOULES_PER_CALORIE_15C);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < left - u(4) || x > right + u(4) || y < top - u(10) || y > bottom + u(10)) return null;
    const hit = EQUIVALENT_MEASUREMENTS.findIndex((m, i) => Math.hypot(x - toX(i), y - place(m).y) <= u(10));
    if (hit === index) return "published";
    if (hit >= 0) return "pick";
    if (Math.abs(y - todayY) <= u(6)) return "today";
    return null;
  });
  const hovered = pointer
    ? EQUIVALENT_MEASUREMENTS.findIndex((m, i) => Math.hypot(pointer.x - toX(i), pointer.y - place(m).y) <= u(10))
    : -1;

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const colors = { joule: tokens.cyan, mayer: tokens.magenta, rumford: tokens.amber } as const;

    // Grid and axes
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
    for (const j of range.ticks) strokeLine(ctx, left, toY(j), right, toY(j));
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, left, top, left, bottom);
    strokeLine(ctx, left, bottom, right, bottom);
    for (const j of range.ticks) {
      drawLabel(ctx, j.toFixed(zoom === "close" ? 2 : 1), left - u(6), toY(j), { ...small, align: "right" });
    }
    drawLabel(ctx, t("yAxis"), u(8), u(13), { ...small, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" });

    // Years under the axis, one for each group of measurements
    let lastYear = 0;
    let lastRight = -Infinity;
    EQUIVALENT_MEASUREMENTS.forEach((m, i) => {
      strokeLine(ctx, toX(i), bottom, toX(i), bottom + u(4));
      if (m.year === lastYear) return;
      lastYear = m.year;
      const last = EQUIVALENT_MEASUREMENTS.reduce((found, n, k) => (n.year === m.year ? k : found), i);
      const x = (toX(i) + toX(last)) / 2;
      if (x - u(16) < lastRight) return;
      const box = drawLabel(ctx, String(m.year), x, bottom + u(15), { ...small, align: "center" });
      lastRight = box.x + box.width;
    });
    drawLabel(ctx, t("xAxis"), right, bottom + u(31), { ...small, color: tokens.textDim, align: "right", direction: "inherit" });

    // Today's value
    const todayOn = activeKey === "today" || activeKey === "error";
    ctx.strokeStyle = hexToRgba(tokens.mint, todayOn ? 1 : 0.8);
    ctx.lineWidth = u(todayOn ? 2.5 : 1.5);
    ctx.setLineDash([u(5), u(3)]);
    strokeLine(ctx, left, todayY, right, todayY);
    ctx.setLineDash([]);
    drawLabel(ctx, "4.186", left + u(6), todayY - u(9), { ...small, color: tokens.mint, plate: tokens.bg1, scale: tokens.scale });

    // The chosen measurement: its distance from today's value
    const at = place(chosen);
    const x = toX(index);
    ctx.strokeStyle = hexToRgba(tokens.textBright, 0.6);
    ctx.lineWidth = u(activeKey === "error" ? 2.5 : 1.25);
    strokeLine(ctx, x, at.y, x, todayY);

    EQUIVALENT_MEASUREMENTS.forEach((m, i) => {
      const p = place(m);
      const px = toX(i);
      const on = i === index;
      const r = u(on ? 6 : 4.5);
      ctx.fillStyle = on ? colors[m.who] : hexToRgba(colors[m.who], 0.25);
      ctx.strokeStyle = colors[m.who];
      ctx.lineWidth = u(1.75);
      ctx.beginPath();
      if (p.outside) {
        // Off the range: a wedge on the frame, pointing the way the value lies
        const d = p.outside === "above" ? -1 : 1;
        ctx.moveTo(px, p.y + d * r * 0.2);
        ctx.lineTo(px - r, p.y - d * r * 1.4);
        ctx.lineTo(px + r, p.y - d * r * 1.4);
        ctx.closePath();
      } else if (m.who === "joule") {
        ctx.arc(px, p.y, r, 0, Math.PI * 2);
      } else if (m.who === "mayer") {
        ctx.rect(px - r, p.y - r, r * 2, r * 2);
      } else {
        ctx.moveTo(px, p.y - r * 1.3);
        ctx.lineTo(px + r * 1.3, p.y);
        ctx.lineTo(px, p.y + r * 1.3);
        ctx.lineTo(px - r * 1.3, p.y);
        ctx.closePath();
      }
      ctx.fill();
      ctx.stroke();
      if (on && (activeKey === "published" || activeKey === "modern" || activeKey === "selected" || activeKey === "pick")) {
        drawFocusRing(ctx, px, p.y, u(11), colors[m.who], tokens.scale);
      }
    });

    // Legend: who measured, by shape as well as colour
    const legend: readonly ["joule" | "mayer" | "rumford", string][] = [
      ["joule", "●"],
      ["mayer", "■"],
      ["rumford", "◆"],
    ];
    let lx = right - u(4);
    for (const [who, glyph] of [...legend].reverse()) {
      const box = drawLabel(ctx, `${glyph} ${t(`who.${who}`)}`, lx, u(narrow ? 30 : 13), { ...small, color: colors[who], align: "right", direction: "inherit" });
      lx = box.x - u(10);
    }

    // The value of the point under the pointer
    if (hovered >= 0) {
      const m = EQUIVALENT_MEASUREMENTS[hovered]!;
      const p = place(m);
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
      ctx.strokeStyle = colors[m.who];
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      strokeLine(ctx, left, p.y, toX(hovered), p.y);
      ctx.setLineDash([]);
      drawLabel(ctx, m.joulesPerCalorie.toFixed(3), left - u(2), p.y, { ...plate, color: colors[m.who], align: "right" });
      drawLabel(ctx, String(m.year), toX(hovered), bottom + u(15), { ...plate, color: tokens.textBright, align: "center" });
    }
  });

  const whoColor = { joule: "var(--color-cyan)", mayer: "var(--color-magenta)", rumford: "var(--color-amber)" } as const;
  const published =
    chosen.unit === "ftlb"
      ? t("footPounds", { value: String(chosen.published) })
      : t("kilogramMetres", { value: String(chosen.published) });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("selected"), value: <span dir="auto">{t(`names.${chosen.key}`)}</span>, color: whoColor[chosen.who], guideKey: "selected" },
              { label: t("published"), value: published, guideKey: "published" },
              { label: t("modern"), value: `${chosen.joulesPerCalorie.toFixed(3)} J/cal`, color: whoColor[chosen.who], guideKey: "modern" },
              { label: t("error"), value: `${signed(equivalentError(chosen.joulesPerCalorie) * 100, 1)} %`, guideKey: "error" },
              {
                label: t("today"),
                value: `4.186 J/cal = ${joulesPerCalorieToFootPounds(JOULES_PER_CALORIE_15C).toFixed(0)} ft·lb`,
                color: "var(--color-mint)",
                guideKey: "today",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("pick")}
            guideKey="pick"
            value={index + 1}
            min={1}
            max={COUNT}
            step={1}
            onChange={(n) => setIndex(n - 1)}
            display={String(chosen.year)}
          />
          <LinkedRow guideKey="zoom">
            <Button active={zoom === "all"} aria-pressed={zoom === "all"} onClick={() => setZoom("all")}>
              {t("zoomAll")}
            </Button>
            <Button active={zoom === "close"} aria-pressed={zoom === "close"} onClick={() => setZoom("close")}>
              {t("zoomClose")}
            </Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
