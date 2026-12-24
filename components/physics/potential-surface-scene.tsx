"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawChargeGlyph,
  drawContour,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  mixHex,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { K_COULOMB } from "@/lib/physics/constants";
import { potentialAtPoint, type Charge, type Vec2 } from "@/lib/physics/electric-potential";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 400;
/** Half the side of the square region shown, m. */
const HALF = 1;
/** Size of each charge, C, and their positions on the x axis, m. */
const Q = 5e-9;
const X = 0.5;
/** Potential at which the colours and the landscape saturate, V. */
const V_CLIP = 300;
/** Contour levels, V. */
const LEVELS = [-200, -100, -50, -25, 0, 25, 50, 100, 200];
/** Grid of the 3D landscape. */
const GRID = 36;

type Pair = "opposite" | "alike";

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

const fmtV = (v: number) => `${Math.abs(v) < 0.5 ? "0" : v.toFixed(0).replace("-", "−")} V`;

/**
 * FIG.04b — the potential of two charges, drawn twice: as a coloured map with
 * contour lines, and as a landscape whose height is V. A probe on the map
 * reads V there, and the two terms k·q/r that add up to it.
 */
export function PotentialSurfaceScene() {
  const t = useTranslations("scenes.potentialSurface");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.55,
    maxHeight: MAX_HEIGHT,
    minHeight: 300,
    initialWidth: 680,
    fullView: "fill",
  });
  const [pair, setPair] = useState<Pair>("opposite");
  const [turn, setTurn] = useState(15); // degrees the landscape is turned
  const [probe, setProbe] = useState<Vec2>({ x: 0, y: 0.45 });
  const dragging = useRef(false);

  const sources = useMemo<Charge[]>(
    () => [
      { q: Q, x: -X, y: 0 },
      { q: pair === "opposite" ? -Q : Q, x: X, y: 0 },
    ],
    [pair],
  );

  // ---- Layout: map on the left (or top), landscape on the right (or below) ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const stacked = width < 520;
  const panelW = stacked ? width : width / 2;
  const panelH = stacked ? height / 2 : height;
  const side = Math.min(panelW, panelH) - u(16);
  const map = { x: (panelW - side) / 2, y: (panelH - side) / 2, size: side };
  const land = { x: stacked ? 0 : panelW, y: stacked ? panelH : 0, w: panelW, h: panelH };
  const mToMap = (p: Vec2) => ({
    x: map.x + ((p.x + HALF) / (2 * HALF)) * map.size,
    y: map.y + ((HALF - p.y) / (2 * HALF)) * map.size,
  });
  const chargeR = Math.max(u(8), map.size * 0.03);

  // Coloured map, rendered once per size and pair.
  const mapImage = useMemo(() => {
    if (typeof document === "undefined" || map.size <= 0) return null;
    const cell = Math.max(2, Math.round(map.size / 160));
    const n = Math.ceil(map.size / cell);
    const off = document.createElement("canvas");
    off.width = n;
    off.height = n;
    const c = off.getContext("2d");
    if (!c) return null;
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const v = potentialAtPoint(sources, {
          x: -HALF + ((i + 0.5) / n) * 2 * HALF,
          y: HALF - ((j + 0.5) / n) * 2 * HALF,
        });
        const f = Math.max(-1, Math.min(1, v / V_CLIP));
        c.fillStyle = mixHex(tokens.bg1, f >= 0 ? tokens.red : tokens.blue, Math.sqrt(Math.abs(f)) * 0.85);
        c.fillRect(i, j, 1, 1);
      }
    }
    // Finer samples for the contours
    const m = 140;
    const grid = new Float64Array(m * m);
    for (let j = 0; j < m; j++) {
      for (let i = 0; i < m; i++) {
        const v = potentialAtPoint(sources, { x: -HALF + (i / (m - 1)) * 2 * HALF, y: HALF - (j / (m - 1)) * 2 * HALF });
        grid[j * m + i] = Number.isFinite(v) ? v : Math.sign(v) * 1e6;
      }
    }
    return { off, grid, m };
  }, [sources, map.size, tokens.bg1, tokens.red, tokens.blue]);

  // Landscape samples
  const landGrid = useMemo(() => {
    const g: number[] = [];
    for (let j = 0; j <= GRID; j++) {
      for (let i = 0; i <= GRID; i++) {
        const v = potentialAtPoint(sources, { x: -HALF + (2 * HALF * i) / GRID, y: -HALF + (2 * HALF * j) / GRID });
        g.push(Math.max(-1, Math.min(1, (Number.isFinite(v) ? v : Math.sign(v) * V_CLIP) / V_CLIP)));
      }
    }
    return g;
  }, [sources]);

  const yaw = (turn * Math.PI) / 180;
  const landScale = Math.min(land.w, land.h) * 0.34;
  const project = (x: number, y: number, h: number) => {
    const xr = x * Math.cos(yaw) - y * Math.sin(yaw);
    const yr = x * Math.sin(yaw) + y * Math.cos(yaw);
    return {
      x: land.x + land.w / 2 + xr * landScale,
      y: land.y + land.h * 0.58 - yr * landScale * 0.5 - h * land.h * 0.3,
    };
  };

  const vAt = (p: Vec2) => potentialAtPoint(sources, p);
  const v1 = (K_COULOMB * sources[0].q) / Math.hypot(probe.x - sources[0].x, probe.y - sources[0].y);
  const v2 = (K_COULOMB * sources[1].q) / Math.hypot(probe.x - sources[1].x, probe.y - sources[1].y);
  const probePx = mToMap(probe);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const near = u(8);
    const inLand = stacked ? py >= panelH : px >= panelW;
    if (inLand) return "landscape";
    if (Math.hypot(px - probePx.x, py - probePx.y) <= u(7) + near) return "probe";
    const a = mToMap(sources[0]);
    const b = mToMap(sources[1]);
    if (Math.hypot(px - a.x, py - a.y) <= chargeR + near) return "hill";
    if (Math.hypot(px - b.x, py - b.y) <= chargeR + near) return pair === "opposite" ? "well" : "hill";
    if (pair === "opposite" && Math.abs(px - mToMap({ x: 0, y: 0 }).x) <= near) return "zero";
    if (px >= map.x && px <= map.x + map.size && py >= map.y && py <= map.y + map.size) return "contours";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !mapImage) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (k: string) => activeKey === k;

    // ---- Map ----
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(mapImage.off, map.x, map.y, map.size, map.size);
    const { grid, m } = mapImage;
    const toPx = (i: number, j: number) => ({
      x: map.x + (i / (m - 1)) * map.size,
      y: map.y + (j / (m - 1)) * map.size,
    });
    for (const level of LEVELS) {
      const zero = level === 0;
      if (zero && pair === "alike") continue;
      const lit = zero ? on("zero") : on("contours");
      ctx.strokeStyle = hexToRgba(tokens.textBright, lit ? 0.9 : zero ? 0.55 : 0.28);
      ctx.lineWidth = lit ? u(1.8) : u(1);
      if (zero) ctx.setLineDash([u(4), u(4)]);
      drawContour(ctx, grid, m, m, level, toPx);
      ctx.setLineDash([]);
    }
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.strokeRect(map.x + 0.5, map.y + 0.5, map.size - 1, map.size - 1);
    for (const [i, s] of sources.entries()) {
      const p = mToMap(s);
      drawChargeGlyph(ctx, tokens, p.x, p.y, chargeR, s.q, u(1.5));
      // The number the readouts use; below the charge, clear of its ring
      drawLabel(ctx, String(i + 1), p.x, p.y + chargeR + u(13), {
        bounds, color: tokens.textBright, font: tokens.fontHudSmall, align: "center", plate: tokens.bg1, scale,
      });
      const lit = s.q > 0 ? on("hill") : on("well");
      if (lit) drawFocusRing(ctx, p.x, p.y, chargeR + u(5), tokens.cyan, scale);
    }
    // Probe
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(probePx.x, probePx.y, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (on("probe") || on("potential")) drawFocusRing(ctx, probePx.x, probePx.y, u(10), tokens.amber, scale);
    if (on("first") || on("second")) {
      const s = sources[on("first") ? 0 : 1];
      const p = mToMap(s);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(1.5);
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(probePx.x, probePx.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // ---- Landscape ----
    if (!stacked) {
      ctx.strokeStyle = tokens.grid;
      ctx.beginPath();
      ctx.moveTo(panelW, u(8));
      ctx.lineTo(panelW, height - u(8));
      ctx.stroke();
    }
    const landOn = on("landscape");
    const g = (i: number, j: number) => landGrid[j * (GRID + 1) + i];
    // Rows from the back (large rotated y) to the front, then columns.
    const order = Array.from({ length: GRID + 1 }, (_, j) => j).sort(
      (a, b) => (b - a) * Math.cos(yaw),
    );
    for (const j of order) {
      ctx.beginPath();
      let avg = 0;
      for (let i = 0; i <= GRID; i++) {
        const p = project(-HALF + (2 * HALF * i) / GRID, -HALF + (2 * HALF * j) / GRID, g(i, j));
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
        avg += g(i, j);
      }
      avg /= GRID + 1;
      ctx.strokeStyle = mixHex(tokens.textDim, avg >= 0 ? tokens.red : tokens.blue, Math.min(1, Math.abs(avg) * 3), landOn ? 1 : 0.85);
      ctx.lineWidth = u(1.1);
      ctx.stroke();
    }
    ctx.strokeStyle = hexToRgba(tokens.textDim, 0.25);
    ctx.lineWidth = u(0.7);
    for (let i = 0; i <= GRID; i++) {
      ctx.beginPath();
      for (let j = 0; j <= GRID; j++) {
        const p = project(-HALF + (2 * HALF * i) / GRID, -HALF + (2 * HALF * j) / GRID, g(i, j));
        if (j === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }
    // Probe on the landscape, with a stem down to V = 0
    const vp = Math.max(-1, Math.min(1, vAt(probe) / V_CLIP));
    const top = project(probe.x, probe.y, vp);
    const base = project(probe.x, probe.y, 0);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.moveTo(base.x, base.y);
    ctx.lineTo(top.x, top.y);
    ctx.stroke();
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(top.x, top.y, u(5), 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, t("height"), land.x + u(10), land.y + u(14), {
      bounds, color: tokens.textDim, font: tokens.fontLabel, align: "left", scale,
    });
  });

  const moveProbe = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = ev.currentTarget.getBoundingClientRect();
    const px = ev.clientX - rect.left;
    const py = ev.clientY - rect.top;
    const x = ((px - map.x) / map.size) * 2 * HALF - HALF;
    const y = HALF - ((py - map.y) / map.size) * 2 * HALF;
    if (Math.abs(x) > HALF || Math.abs(y) > HALF) return;
    // Keep the probe off the charges themselves
    for (const s of sources) if (Math.hypot(x - s.x, y - s.y) < 0.04) return;
    setProbe({ x, y });
  };

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={`${SCENE_CANVAS_CLASS} cursor-crosshair`}
            style={{ width, height, touchAction: "pan-y" }}
            onPointerDown={(ev) => {
              dragging.current = true;
              ev.currentTarget.setPointerCapture(ev.pointerId);
              moveProbe(ev);
            }}
            onPointerMove={(ev) => dragging.current && moveProbe(ev)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("potential"), value: fmtV(v1 + v2), color: "var(--color-amber)", guideKey: "potential" },
              { label: t("first"), value: fmtV(v1), color: "var(--color-red)", guideKey: "first" },
              {
                label: t("second"),
                value: fmtV(v2),
                color: pair === "opposite" ? "var(--color-blue)" : "var(--color-red)",
                guideKey: "second",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="pair">
            <span className="text-sm text-[var(--color-fg-2)]">{t("pair")}</span>
            {(["opposite", "alike"] as const).map((p) => (
              <Button key={p} active={pair === p} aria-pressed={pair === p} onClick={() => setPair(p)}>
                {t(`pairs.${p}`)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("turnShort")}
            ariaLabel={t("turn")}
            guideKey="turn"
            value={turn}
            min={-40}
            max={40}
            step={1}
            onChange={setTurn}
            display={`${turn}°`}
          />
          <p className="m-0 text-[length:var(--figure-fs-11,11px)] text-[var(--color-fg-2)]">{t("hint")}</p>
        </SceneControlGroup>
      </div>
    </div>
  );
}
