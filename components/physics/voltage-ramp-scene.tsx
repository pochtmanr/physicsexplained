"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneStage,
  drawChargeGlyph,
  drawFocusRing,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { potentialAtPoint, type Charge, type Vec2 } from "@/lib/physics/electric-potential";
import { formatSi } from "@/lib/physics/format-si";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 420;
/** Metres the map shows across and up. */
const VIEW_W = 2.6;
const VIEW_H = 1.4;
/** Seconds for one trip, whatever the route. */
const DURATION = 5;
/** Source and test charges, C. */
const SOURCE: Charge = { q: 50e-9, x: 0, y: 0 };
const TEST_Q = 1e-9;
/** Equipotential rings drawn on the map, V. */
const RINGS = [300, 450, 600, 900, 1200];
/** Where each ring carries its label, degrees anticlockwise from the x axis. */
const RING_LABEL_ANGLE: Record<number, number> = { 300: -25, 450: 180, 600: 0, 900: -90, 1200: 90 };
const K_Q = potentialAtPoint([SOURCE], { x: 1, y: 0 }); // k·q, in V·m

const A: Vec2 = { x: -0.9, y: 0.25 };
const B: Vec2 = { x: 0.35, y: 0.15 };
const ROUTES = {
  straight: [A, B],
  zigzag: [A, { x: -0.7, y: 0.62 }, { x: -0.45, y: 0.3 }, { x: -0.2, y: 0.62 }, { x: 0.05, y: 0.35 }, { x: 0.3, y: 0.62 }, B],
  around: [A, { x: -0.6, y: -0.55 }, { x: 0.3, y: -0.6 }, { x: 0.85, y: -0.2 }, { x: 0.8, y: 0.4 }, B],
} as const satisfies Record<string, readonly Vec2[]>;
type Route = keyof typeof ROUTES;
const ROUTE_NAMES = Object.keys(ROUTES) as Route[];

/** A route resampled finely: points, cumulative length, energy gained ΔU = q·(V − V_A). */
function sampleRoute(points: readonly Vec2[]) {
  const pts: Vec2[] = [];
  for (let k = 0; k < points.length - 1; k++) {
    const a = points[k];
    const b = points[k + 1];
    const n = Math.max(2, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 0.005));
    for (let i = 0; i < n; i++) pts.push({ x: a.x + ((b.x - a.x) * i) / n, y: a.y + ((b.y - a.y) * i) / n });
  }
  pts.push(points[points.length - 1]);
  const s = [0];
  for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  const vA = potentialAtPoint([SOURCE], points[0]);
  const du = pts.map((p) => TEST_Q * (potentialAtPoint([SOURCE], p) - vA));
  return { pts, s, du, length: s[s.length - 1] };
}

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.04a — a 1 nC test charge carried from A to B near a 50 nC source, by
 * three different routes. Below the map, its potential energy along the way:
 * the routes climb and dip differently, and all end at the same height,
 * q·(V_B − V_A). The field is conservative.
 */
export function VoltageRampScene() {
  const t = useTranslations("scenes.voltageRamp");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: MAX_HEIGHT,
    minHeight: 280,
    initialWidth: 640,
    fullView: "fill",
  });
  const [route, setRoute] = useState<Route>("straight");

  const sampled = useMemo(
    () => Object.fromEntries(ROUTE_NAMES.map((r) => [r, sampleRoute(ROUTES[r])])) as Record<Route, ReturnType<typeof sampleRoute>>,
    [],
  );
  const duMax = Math.max(...ROUTE_NAMES.flatMap((r) => sampled[r].du));
  const duMin = Math.min(0, ...ROUTE_NAMES.flatMap((r) => sampled[r].du));
  const finalDu = sampled.straight.du[sampled.straight.du.length - 1];

  // ---- Layout: map above, energy graph below ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const mapH = height * 0.62;
  const pxPerM = Math.min(width / VIEW_W, mapH / VIEW_H);
  const cx = width / 2;
  const cy = mapH / 2;
  const toPx = (p: Vec2) => ({ x: cx + p.x * pxPerM, y: cy - p.y * pxPerM });
  const graph = { x: u(44), y: mapH + u(18), w: width - u(56), h: height - mapH - u(38) };
  const gx = (f: number) => graph.x + f * graph.w;
  const gy = (du: number) => graph.y + graph.h - ((du - duMin) / (duMax - duMin)) * graph.h;
  const srcPx = toPx(SOURCE);
  const aPx = toPx(A);
  const bPx = toPx(B);
  const srcR = Math.max(u(10), 0.06 * pxPerM);

  const at = (time: number) => {
    const r = sampled[route];
    const target = (Math.min(time, DURATION) / DURATION) * r.length;
    let i = 0;
    while (i < r.s.length - 1 && r.s[i + 1] <= target) i++;
    return { index: i, p: r.pts[i], travelled: r.s[i], du: r.du[i], f: r.s[i] / r.length };
  };

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const near = u(9);
    if (py > mapH) return "graph";
    if (Math.hypot(px - srcPx.x, py - srcPx.y) <= srcR + near) return "source";
    if (Math.hypot(px - aPx.x, py - aPx.y) <= near * 1.5) return "a";
    if (Math.hypot(px - bPx.x, py - bPx.y) <= near * 1.5) return "b";
    const d = Math.hypot(px - srcPx.x, py - srcPx.y) / pxPerM;
    if (RINGS.some((v) => Math.abs(d - K_Q / v) * pxPerM <= near / 2)) return "rings";
    return "path";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (k: string) => activeKey === k;
      const now = at(time);

      // Equipotential rings, kept inside the map
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, mapH);
      ctx.clip();
      for (const v of RINGS) {
        ctx.strokeStyle = hexToRgba(tokens.red, on("rings") ? 0.8 : 0.3);
        ctx.lineWidth = on("rings") ? u(1.5) : u(1);
        ctx.setLineDash([u(3), u(4)]);
        ctx.beginPath();
        ctx.arc(srcPx.x, srcPx.y, (K_Q / v) * pxPerM, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();

      // Routes: the others faint, the chosen one bright up to the test charge.
      for (const r of ROUTE_NAMES) {
        const path = sampled[r].pts;
        const chosen = r === route;
        ctx.strokeStyle = chosen ? hexToRgba(tokens.amber, 0.35) : hexToRgba(tokens.textDim, on("path") ? 0.5 : 0.25);
        ctx.lineWidth = chosen ? u(2) : u(1.2);
        ctx.beginPath();
        path.forEach((p, i) => {
          const q = toPx(p);
          if (i === 0) ctx.moveTo(q.x, q.y);
          else ctx.lineTo(q.x, q.y);
        });
        ctx.stroke();
      }
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = on("path") ? u(3) : u(2.4);
      ctx.beginPath();
      for (let i = 0; i <= now.index; i++) {
        const q = toPx(sampled[route].pts[i]);
        if (i === 0) ctx.moveTo(q.x, q.y);
        else ctx.lineTo(q.x, q.y);
      }
      ctx.stroke();

      drawChargeGlyph(ctx, tokens, srcPx.x, srcPx.y, srcR, 1, u(1.5));
      if (on("source")) drawFocusRing(ctx, srcPx.x, srcPx.y, srcR + u(5), tokens.cyan, scale);
      for (const [p, name, key] of [[aPx, "A", "a"], [bPx, "B", "b"]] as const) {
        ctx.fillStyle = tokens.textBright;
        ctx.beginPath();
        ctx.arc(p.x, p.y, u(4), 0, Math.PI * 2);
        ctx.fill();
        drawLabel(ctx, name, p.x - u(12), p.y - u(12), {
          bounds, color: tokens.textBright, font: tokens.fontHudLarge, align: "center", scale,
        });
        if (on(key)) drawFocusRing(ctx, p.x, p.y, u(10), tokens.cyan, scale);
      }
      const tp = toPx(now.p);
      drawChargeGlyph(ctx, tokens, tp.x, tp.y, u(6), 1, u(1.2));
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(tp.x, tp.y, u(8), 0, Math.PI * 2);
      ctx.stroke();

      if (on("rings")) {
        for (const v of RINGS) {
          const angle = (RING_LABEL_ANGLE[v] * Math.PI) / 180;
          const p = toPx({ x: (K_Q / v) * Math.cos(angle), y: (K_Q / v) * Math.sin(angle) });
          if (p.x < 0 || p.x > width || p.y < 0 || p.y > mapH) continue;
          drawLabel(ctx, `${v} V`, p.x, p.y, {
            bounds, color: tokens.red, font: tokens.fontHudSmall, align: "center", plate: tokens.bg1, scale,
          });
        }
      }

      // ---- Energy graph ----
      const gOn = on("graph") || on("energy") || on("final");
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(graph.x, graph.y);
      ctx.lineTo(graph.x, graph.y + graph.h);
      ctx.lineTo(graph.x + graph.w, graph.y + graph.h);
      ctx.stroke();
      ctx.strokeStyle = hexToRgba(tokens.textDim, 0.4);
      ctx.beginPath();
      ctx.moveTo(graph.x, gy(0));
      ctx.lineTo(graph.x + graph.w, gy(0));
      ctx.stroke();
      ctx.strokeStyle = hexToRgba(tokens.textBright, on("final") ? 0.95 : 0.5);
      ctx.setLineDash([u(4), u(4)]);
      ctx.beginPath();
      ctx.moveTo(graph.x, gy(finalDu));
      ctx.lineTo(graph.x + graph.w, gy(finalDu));
      ctx.stroke();
      ctx.setLineDash([]);
      for (const r of ROUTE_NAMES) {
        if (r === route) continue;
        const { du, s, length } = sampled[r];
        ctx.strokeStyle = hexToRgba(tokens.textDim, gOn ? 0.6 : 0.35);
        ctx.lineWidth = u(1.1);
        ctx.beginPath();
        du.forEach((d, i) => {
          if (i === 0) ctx.moveTo(gx(s[i] / length), gy(d));
          else ctx.lineTo(gx(s[i] / length), gy(d));
        });
        ctx.stroke();
      }
      const cur = sampled[route];
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = gOn ? u(2.6) : u(2);
      ctx.beginPath();
      for (let i = 0; i <= now.index; i++) {
        if (i === 0) ctx.moveTo(gx(cur.s[i] / cur.length), gy(cur.du[i]));
        else ctx.lineTo(gx(cur.s[i] / cur.length), gy(cur.du[i]));
      }
      ctx.stroke();
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(gx(now.f), gy(now.du), u(4), 0, Math.PI * 2);
      ctx.fill();
      drawLabel(ctx, "ΔU (µJ)", graph.x, graph.y - u(9), {
        bounds, color: tokens.textDim, font: tokens.fontLabel, align: "left", scale,
      });
      const { ticks, step } = niceTicks(0, duMax * 1e6, 2);
      for (const tick of ticks) {
        drawLabel(ctx, formatTick(tick, step), graph.x - u(6), gy(tick * 1e-6), {
          bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right", scale,
        });
      }
      drawLabel(ctx, t("along"), graph.x + graph.w, graph.y + graph.h + u(12), {
        bounds, color: tokens.textDim, font: tokens.fontLabel, align: "right", scale,
      });

    },
  });

  const shown = at(playback.time);
  const replayRef = useRef(playback.replay);
  replayRef.current = playback.replay;
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    replayRef.current();
  }, [route]);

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
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              { label: t("travelled"), value: `${shown.travelled.toFixed(2)} m`, guideKey: "travelled" },
              { label: "ΔU", value: formatSi(shown.du, "J"), color: "var(--color-amber)", guideKey: "energy" },
              { label: "q·(V_B − V_A)", value: formatSi(finalDu, "J"), guideKey: "final" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="route">
            <span className="text-sm text-[var(--color-fg-2)]">{t("route")}</span>
            {ROUTE_NAMES.map((r) => (
              <Button key={r} active={route === r} aria-pressed={route === r} onClick={() => setRoute(r)}>
                {t(`routes.${r}`)}
              </Button>
            ))}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
