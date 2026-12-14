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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  FIRST_RADIUS,
  LAST_RADIUS,
  MEASURED,
  massInside,
  radiusOfLight,
  speedsAt,
  type Speeds,
} from "@/lib/physics/dark-matter";

/** Ends of the axes, kpc and km/s. */
const R_MAX = 46;
const V_MAX = 200;
const R_TICKS = [0, 10, 20, 30, 40];
const V_TICKS = [0, 50, 100, 150, 200];
const LIGHT_RADIUS = radiusOfLight(0.9);
const EDGE = MEASURED[MEASURED.length - 1];

/** Percent of the usual star mass and of the best halo. */
const PRESETS = [
  ["noHalo", 0],
  ["bestFit", 100],
  ["tooHeavy", 150],
] as const;

type CurveKey = "starsGas" | "halo" | "total" | "mond";

const kms = (v: number) => `${v.toFixed(0)} km/s`;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Orbital speed against distance from the centre of the galaxy NGC 3198: the
 * measured points, the curve that its stars and gas would give, and the curve
 * with a dark-matter halo whose mass the reader sets. A third curve applies
 * Milgrom's rule (MOND) to the stars and gas alone.
 */
export function RotationCurveBuilderScene() {
  const t = useTranslations("scenes.rotationCurveBuilder");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;

  const [haloPercent, setHaloPercent] = useState(0);
  const [starPercent, setStarPercent] = useState(100);
  const [showMond, setShowMond] = useState(false);
  const speeds = (r: number) => speedsAt(r, starPercent / 100, haloPercent / 100);

  // ---- Layout ----
  const left = u(40);
  const right = width - u(12);
  const top = u(30);
  const bottom = height - u(44);
  const toX = (r: number) => left + (r / R_MAX) * (right - left);
  const toR = (x: number) => ((x - left) / (right - left)) * R_MAX;
  const toY = (v: number) => bottom - (v / V_MAX) * (bottom - top);

  const curves: readonly { key: CurveKey; color: string; width: number; dash: number[] }[] = [
    { key: "starsGas", color: tokens.cyan, width: 2, dash: [6, 4] },
    ...(haloPercent > 0
      ? ([
          { key: "halo", color: tokens.magenta, width: 1.5, dash: [] },
          { key: "total", color: tokens.textBright, width: 2.5, dash: [] },
        ] as const).map((c) => ({ ...c, dash: [...c.dash] }))
      : []),
    ...(showMond ? [{ key: "mond" as const, color: tokens.mint, width: 2, dash: [2, 4] }] : []),
  ];

  const inPlot = (x: number, y: number) =>
    x >= toX(FIRST_RADIUS) && x <= toX(LAST_RADIUS) && y >= top - u(4) && y <= bottom;
  /** The curve or point row nearest to a place in the plot. */
  const nearest = (x: number, y: number) => {
    const r = toR(x);
    const s = speeds(r);
    const point = MEASURED.reduce((a, b) => (Math.abs(b.r - r) < Math.abs(a.r - r) ? b : a));
    const found = curves.map((c) => ({ key: c.key as string, color: c.color, r, v: s[c.key] }));
    const onPoint = Math.hypot(toX(point.r) - x, toY(point.v) - y) <= u(9);
    const best = found.reduce((a, b) => (Math.abs(toY(b.v) - y) < Math.abs(toY(a.v) - y) ? b : a));
    return onPoint ? { key: "measured", color: tokens.amber, r: point.r, v: point.v } : best;
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(x, y)) return null;
    const hit = nearest(x, y);
    if (hit.key === "measured" || Math.abs(toY(hit.v) - y) <= u(14)) return hit.key;
    return Math.abs(x - toX(LIGHT_RADIUS)) <= u(6) ? "light" : null;
  });
  const on = (key: string) => activeKey === key;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const v of V_TICKS) {
      ctx.strokeStyle = v === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.3);
      line(left, toY(v), right, toY(v));
      drawLabel(ctx, String(v), left - u(6), toY(v), { ...small, align: "right", margin: 0 });
    }
    ctx.strokeStyle = tokens.axes;
    line(left, top, left, bottom);
    for (const r of R_TICKS) {
      line(toX(r), bottom, toX(r), bottom + u(4));
      drawLabel(ctx, String(r), toX(r), bottom + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, t("speedAxis"), u(4), top / 2, prose);
    drawLabel(ctx, t("radiusAxis"), (left + right) / 2, bottom + u(32), { ...prose, align: "center" });

    // ---- Where the light is ----
    ctx.fillStyle = hexToRgba(tokens.cyan, on("light") ? 0.14 : 0.06);
    ctx.fillRect(left, top, toX(LIGHT_RADIUS) - left, bottom - top);
    ctx.strokeStyle = on("light") ? tokens.cyan : tokens.axes;
    ctx.lineWidth = u(on("light") ? 2 : 1);
    ctx.setLineDash([u(2), u(4)]);
    line(toX(LIGHT_RADIUS), top, toX(LIGHT_RADIUS), bottom);
    ctx.setLineDash([]);

    // ---- Curves ----
    const focused = curves.some((c) => on(c.key)) || on("measured");
    for (const c of curves) {
      ctx.strokeStyle = hexToRgba(c.color, focused && !on(c.key) ? 0.35 : 1);
      ctx.lineWidth = u(on(c.key) ? Math.max(3, c.width) : c.width);
      ctx.setLineDash(c.dash.map(u));
      ctx.beginPath();
      for (let n = 0; n <= 240; n++) {
        const r = FIRST_RADIUS + (n / 240) * (LAST_RADIUS - FIRST_RADIUS);
        const y = toY(speeds(r)[c.key]);
        if (n === 0) ctx.moveTo(toX(r), y);
        else ctx.lineTo(toX(r), y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // ---- Measured points with their errors ----
    const pointColor = hexToRgba(tokens.amber, focused && !on("measured") ? 0.45 : 1);
    ctx.strokeStyle = pointColor;
    ctx.fillStyle = pointColor;
    ctx.lineWidth = u(1);
    for (const p of MEASURED) {
      line(toX(p.r), toY(p.v + p.error), toX(p.r), Math.min(bottom, toY(p.v - p.error)));
      ctx.beginPath();
      ctx.arc(toX(p.r), toY(p.v), u(on("measured") ? 3.5 : 2.5), 0, Math.PI * 2);
      ctx.fill();
    }

    drawLabel(ctx, t("lightMark"), toX(LIGHT_RADIUS) + u(6), bottom - u(11), {
      ...prose,
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale: tokens.scale,
    });

    // ---- The gap at the last point ----
    if (on("haloShare")) {
      const s = speeds(LAST_RADIUS);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(3);
      line(toX(LAST_RADIUS), toY(s.starsGas), toX(LAST_RADIUS), toY(s.total));
    }

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const hit = nearest(pointer.x, pointer.y);
      const [x, y] = [toX(hit.r), toY(hit.v)];
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(left, y, x, y);
      line(x, y, x, bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = hit.color;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, hit.v.toFixed(0), left - u(2), y, { ...plate, color: hit.color, align: "right" });
      drawLabel(ctx, hit.r.toFixed(1), x, bottom + u(13), { ...plate, color: tokens.textBright, align: "center" });
    }
  });

  const edge: Speeds = speeds(LAST_RADIUS);
  const choose = (percent: number) => {
    setHaloPercent(percent);
    setStarPercent(100);
  };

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
              { label: t("measured"), value: kms(EDGE.v), color: "var(--color-amber)", guideKey: "measured" },
              { label: t("starsGas"), value: kms(edge.starsGas), color: "var(--color-cyan)", guideKey: "starsGas" },
              { label: t("halo"), value: kms(edge.halo), color: "var(--color-magenta)", guideKey: "halo" },
              { label: t("total"), value: kms(edge.total), color: "var(--color-fg-0)", guideKey: "total" },
              ...(showMond
                ? [{ label: t("mond"), value: kms(edge.mond), color: "var(--color-mint)", guideKey: "mond" }]
                : []),
              { label: t("haloShare"), value: `${(edge.haloShare * 100).toFixed(0)}%`, guideKey: "haloShare" },
              {
                label: t("mass"),
                value: `${(massInside(LAST_RADIUS, edge.total) / 1e9).toFixed(0)} × 10⁹ M☉`,
                guideKey: "mass",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="presets">
            {PRESETS.map(([key, percent]) => (
              <Button
                key={key}
                active={haloPercent === percent && starPercent === 100}
                onClick={() => choose(percent)}
              >
                {t(key)}
              </Button>
            ))}
            <Button active={showMond} onClick={() => setShowMond((shown) => !shown)}>
              {t("mondButton")}
            </Button>
          </LinkedRow>
          <SceneSlider
            label={t("haloMass")}
            guideKey="haloMass"
            value={haloPercent}
            min={0}
            max={150}
            step={1}
            onChange={setHaloPercent}
            display={`${haloPercent}%`}
          />
          <SceneSlider
            label={t("starMass")}
            guideKey="starMass"
            value={starPercent}
            min={40}
            max={200}
            step={5}
            onChange={setStarPercent}
            display={`${starPercent}%`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
