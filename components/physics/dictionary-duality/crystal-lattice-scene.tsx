"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import {
  LATTICE_BASIS,
  LATTICE_EXAMPLE,
  PLANE_FAMILIES,
  latticePlaneSpacing,
  latticePoints,
  neighbourCount,
  packingFraction,
  planeInBlock,
  planesPerStep,
  type CubicLattice,
  type PlaneFamily,
  type Vec3,
} from "@/lib/physics/quantum/crystal-lattice";

/** Cells along each edge of the block. */
const N = 2;
/** The eye looks slightly down on the crystal. */
const PITCH = (20 * Math.PI) / 180;
const LATTICES: readonly CubicLattice[] = ["simple", "body", "face"];
const FAMILIES = Object.keys(PLANE_FAMILIES) as PlaneFamily[];
const CELL_EDGES: readonly (readonly [Vec3, Vec3])[] = (() => {
  const edges: [Vec3, Vec3][] = [];
  for (let axis = 0; axis < 3; axis++)
    for (const s of [0, 1])
      for (const t of [0, 1]) {
        const at = (v: number): Vec3 => {
          const p = [s, t];
          p.splice(axis, 0, v);
          return [p[0]!, p[1]!, p[2]!];
        };
        edges.push([at(0), at(1)]);
      }
  return edges;
})();

/**
 * A cubic lattice as a block of 2 × 2 × 2 cells, with one cell outlined, and one
 * family of parallel planes through its points. Two neighbouring planes are
 * shaded and joined by an arrow of length d; the points on them stand out.
 * Seen without perspective, so equal distances along one direction look equal.
 */
export function CrystalLatticeScene() {
  const t = useTranslations("scenes.crystalLattice");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const [lattice, setLattice] = useState<CubicLattice>("face");
  const [family, setFamily] = useState<PlaneFamily>("111");
  const [turn, setTurn] = useState(28);

  const hkl = PLANE_FAMILIES[family];
  const { metal, cell } = LATTICE_EXAMPLE[lattice];
  const spacing = latticePlaneSpacing(lattice, hkl, cell);
  const points = useMemo(() => latticePoints(lattice, N), [lattice]);

  // One cell edge in pixels: the turned block must fit both ways.
  const u = (n: number) => n * tokens.scale;
  const spanY = N * (Math.cos(PITCH) + Math.SQRT2 * Math.sin(PITCH));
  const edge = Math.min((width - u(40)) / (N * Math.SQRT2), (height - u(56)) / spanY);
  const yaw = (turn * Math.PI) / 180;
  const cx = width / 2;
  const cy = height / 2 + u(10);
  /** Lattice coordinates (z up) to canvas, with depth growing towards the eye. */
  const project = ([x, y, z]: Vec3) => {
    const a = x - N / 2;
    const b = y - N / 2;
    const c = z - N / 2;
    const across = a * Math.cos(yaw) - b * Math.sin(yaw);
    const away = a * Math.sin(yaw) + b * Math.cos(yaw);
    return {
      x: cx + across * edge,
      y: cy - (c * Math.cos(PITCH) + away * Math.sin(PITCH)) * edge,
      depth: c * Math.sin(PITCH) - away * Math.cos(PITCH),
    };
  };

  // The planes: levels of h·x + k·y + l·z. The first shaded one is in the middle.
  const step = 1 / planesPerStep(lattice, hkl);
  const level = (p: Vec3) => hkl[0] * p[0] + hkl[1] * p[1] + hkl[2] * p[2];
  const first = (hkl[0] + hkl[1] + hkl[2]) * (N / 2);
  const shaded = [first, first + step];
  const square = hkl[0] ** 2 + hkl[1] ** 2 + hkl[2] ** 2;
  const from: Vec3 = [N / 2, N / 2, N / 2];
  const to: Vec3 = [
    from[0] + (hkl[0] * step) / square,
    from[1] + (hkl[1] * step) / square,
    from[2] + (hkl[2] * step) / square,
  ];
  const arrowFrom = project(from);
  const arrowTo = project(to);
  const radius = Math.max(u(4), edge * 0.065);

  const hover = useSceneHover(canvasRef, (x, y) => {
    const mid = { x: (arrowFrom.x + arrowTo.x) / 2, y: (arrowFrom.y + arrowTo.y) / 2 };
    if (Math.hypot(x - mid.x, y - mid.y) < u(20)) return "spacing";
    for (const p of points) {
      const q = project(p);
      if (Math.hypot(x - q.x, y - q.y) < radius + u(4)) return "points";
    }
    for (const c of shaded) if (inside(planeInBlock(hkl, c, N).map(project), x, y)) return "planes";
    return null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    const line = (a: Vec3, b: Vec3) => {
      const p = project(a);
      const q = project(b);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(q.x, q.y);
      ctx.stroke();
    };
    // Cells: the grid of the block, thin
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.lineWidth = 1;
    for (let s = 0; s <= N; s++)
      for (let r = 0; r <= N; r++) {
        line([0, s, r], [N, s, r]);
        line([s, 0, r], [s, N, r]);
        line([s, r, 0], [s, r, N]);
      }

    const outline = (c: number) => {
      const polygon = planeInBlock(hkl, c, N).map(project);
      if (polygon.length === 0) return false;
      ctx.beginPath();
      polygon.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.closePath();
      return true;
    };
    // The whole family as thin outlines, two neighbours shaded
    const planesFocus = key === "planes";
    const top = level([N, N, N]);
    for (let c = 0; c <= top + 1e-9; c += step) {
      if (shaded.some((s) => Math.abs(s - c) < 1e-9) || !outline(c)) continue;
      ctx.strokeStyle = hexToRgba(tokens.cyan, planesFocus ? 0.75 : 0.3);
      ctx.lineWidth = u(1);
      ctx.stroke();
    }
    for (const c of shaded) {
      if (!outline(c)) continue;
      ctx.fillStyle = hexToRgba(tokens.cyan, planesFocus ? 0.34 : 0.2);
      ctx.fill();
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(planesFocus ? 2.4 : 1.5);
      ctx.stroke();
    }

    // One cell, the one nearest the eye
    ctx.strokeStyle = key === "cell" ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(key === "cell" ? 3 : 1.75);
    for (const [a, b] of CELL_EDGES) line([a[0], a[1], a[2] + 1], [b[0], b[1], b[2] + 1]);

    // Points, far ones first
    const sorted = points.map((p) => ({ p, q: project(p) })).sort((a, b) => a.q.depth - b.q.depth);
    for (const { p, q } of sorted) {
      const on = shaded.some((c) => Math.abs(level(p) - c) < 1e-9);
      const near = (q.depth + N) / (2 * N);
      ctx.beginPath();
      ctx.arc(q.x, q.y, radius * (key === "points" ? 1.25 : 1), 0, Math.PI * 2);
      ctx.fillStyle = tokens.bg;
      ctx.fill();
      ctx.fillStyle = on ? tokens.amber : hexToRgba(tokens.textDim, 0.45 + 0.5 * near);
      ctx.fill();
    }

    // The spacing, drawn along the planes' normal
    const spacingFocus = key === "spacing";
    drawArrow(ctx, arrowFrom.x, arrowFrom.y, arrowTo.x, arrowTo.y, tokens.magenta, u(spacingFocus ? 4 : 2.5), u(8));
    drawLabel(ctx, "d", (arrowFrom.x + arrowTo.x) / 2 + u(14), (arrowFrom.y + arrowTo.y) / 2 + u(8), {
      bounds, color: tokens.magenta, font: tokens.fontHudLarge, align: "center", plate: tokens.bg, scale: tokens.scale,
    });
    drawLabel(ctx, t(`metal.${metal}`), u(8), u(14), {
      bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit",
    });
    drawLabel(ctx, `(${family})`, width - u(8), u(14), {
      bounds, color: tokens.cyan, font: tokens.fontLabel, align: "right",
    });
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "d", value: `${(spacing * 1e9).toFixed(3)} nm`, color: "var(--color-magenta)", guideKey: "spacing" },
              { label: "a", value: `${(cell * 1e9).toFixed(3)} nm`, guideKey: "cell" },
              { label: t("points"), value: String(LATTICE_BASIS[lattice].length), guideKey: "points" },
              { label: t("neighbours"), value: String(neighbourCount(lattice)), guideKey: "neighbours" },
              { label: t("filled"), value: `${(packingFraction(lattice) * 100).toFixed(0)} %`, guideKey: "filled" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="lattice"
            value={lattice}
            options={LATTICES.map((id) => ({ id, label: t(`lattice.${id}`) }))}
            onChange={setLattice}
          />
          <ChoiceRow
            guideKey="planes"
            value={family}
            options={FAMILIES.map((id) => ({ id, label: `(${id})` }))}
            onChange={setFamily}
          />
          <SceneSlider
            label={t("turn")}
            guideKey="turn"
            value={turn}
            min={0}
            max={90}
            step={1}
            onChange={setTurn}
            display={`${turn}°`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}

/** Is (x, y) inside a convex polygon? */
function inside(polygon: readonly { x: number; y: number }[], x: number, y: number): boolean {
  let sign = 0;
  for (let i = 0; i < polygon.length; i++) {
    const a = polygon[i]!;
    const b = polygon[(i + 1) % polygon.length]!;
    const cross = (b.x - a.x) * (y - a.y) - (b.y - a.y) * (x - a.x);
    if (Math.abs(cross) < 1e-9) continue;
    if (sign !== 0 && Math.sign(cross) !== sign) return false;
    sign = Math.sign(cross);
  }
  return sign !== 0;
}
