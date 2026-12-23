"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneStage,
  drawFocusRing,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  CATALOGUE,
  GLASSES,
  LINE_UM,
  glassNumbers,
  sellmeierIndex,
  type GlassFamily,
  type GlassName,
} from "@/lib/physics/optical-glass";

/** The map: V falls from one side to the other, as in glass catalogues. */
const V_AXIS = { from: 98, to: 18, ticks: [90, 80, 70, 60, 50, 40, 30, 20] };
const N_AXIS = { lo: 1.4, hi: 2.06, ticks: [1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2] };
/** SCHOTT TIE-29: glasses above this Abbe number are called crowns. */
const CROWN_LIMIT = 50;
/** The curve: visible wavelengths in nm, and a window of index around n_d
 *  that is the same height for every glass, so steepness can be compared. */
const NM = { lo: 400, hi: 700, ticks: [400, 500, 600, 700] };
const WINDOW = { below: 0.022, above: 0.078 };
const LINES = ["F", "d", "C"] as const;
/** Focal length of the example lens in the readout, mm. */
const LENS_MM = 100;

/** Where the name goes, so that it covers no other named glass. */
const LABEL_SIDE: Partial<Record<GlassName, "left" | "right" | "below">> = {
  "N-BK7": "left",
  "N-SK16": "left",
  "N-LAK34": "left",
  "N-F2": "right",
  "N-SF11": "below",
};

const POINTS = GLASSES.map((g) => ({ ...g, ...glassNumbers(g) }));

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * The Abbe diagram (index against Abbe number, one point per glass) beside the
 * curve n(λ) of the chosen glass, with the three spectral lines the number is
 * made of. Every value comes from the maker's Sellmeier coefficients.
 */
export function AbbeDiagramScene() {
  const t = useTranslations("scenes.abbeDiagram");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.5,
    maxHeight: 460,
    minHeight: 440,
    initialWidth: 640,
    fullView: "fill",
  });
  const [name, setName] = useState<GlassName>("N-BK7");
  const chosen = POINTS.find((g) => g.name === name)!;

  // ---- Layout: side by side when there is room, else the map above ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(560);
  const mapW = wide ? width * 0.55 : width;
  // Above the map: its axis title, then the names of the two families.
  const mapH = wide ? height : height * 0.57;
  const map = { left: u(40), right: mapW - u(12), top: u(42), bottom: mapH - u(40) };
  const curve = {
    left: (wide ? mapW : 0) + u(48),
    right: width - u(12),
    top: (wide ? 0 : mapH) + u(42),
    bottom: height - u(40),
  };
  const mapX = (v: number) => map.left + ((V_AXIS.from - v) / (V_AXIS.from - V_AXIS.to)) * (map.right - map.left);
  const mapY = (n: number) => map.bottom - ((n - N_AXIS.lo) / (N_AXIS.hi - N_AXIS.lo)) * (map.bottom - map.top);
  const nLo = chosen.nd - WINDOW.below;
  const nHi = chosen.nd + WINDOW.above;
  const curveX = (nm: number) => curve.left + ((nm - NM.lo) / (NM.hi - NM.lo)) * (curve.right - curve.left);
  const curveY = (n: number) => curve.bottom - ((n - nLo) / (nHi - nLo)) * (curve.bottom - curve.top);
  const inside = (r: typeof map, x: number, y: number) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;

  /** The named glass within reach of a point of the map. */
  const glassAt = (x: number, y: number, reach: number): GlassName | null => {
    let best: GlassName | null = null;
    let gap = reach;
    for (const g of POINTS) {
      const d = Math.hypot(x - mapX(g.abbe), y - mapY(g.nd));
      if (d < gap) {
        gap = d;
        best = g.name;
      }
    }
    return best;
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (glassAt(x, y, u(14))) return "glass";
    if (inside(map, x, y)) return Math.abs(y - mapY(chosen.nd)) < u(8) && x < mapX(chosen.abbe) ? "index" : "abbe";
    if (inside(curve, x, y)) return Math.abs(y - curveY(chosen.nd)) < u(6) ? "index" : "spread";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const familyColor: Record<GlassFamily, string> = {
      crystal: tokens.mint,
      crown: tokens.cyan,
      flint: tokens.amber,
    };
    const accent = familyColor[chosen.family];
    const lineColor = { F: tokens.blue, d: tokens.amber, C: tokens.red };
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const dot = (x: number, y: number, r: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };
    const frame = (r: typeof map) => {
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      line(r.left, r.top, r.left, r.bottom);
      line(r.left, r.bottom, r.right, r.bottom);
    };

    // ---- The map ----
    ctx.lineWidth = 1;
    for (const n of N_AXIS.ticks) {
      ctx.strokeStyle = tokens.grid;
      line(map.left, mapY(n), map.right, mapY(n));
      drawLabel(ctx, n.toFixed(1), map.left - u(6), mapY(n), { ...small, align: "right" });
    }
    for (const v of V_AXIS.ticks) {
      ctx.strokeStyle = tokens.grid;
      line(mapX(v), map.top, mapX(v), map.bottom);
      drawLabel(ctx, String(v), mapX(v), map.bottom + u(12), { ...small, align: "center" });
    }
    frame(map);
    ctx.strokeStyle = tokens.textDim;
    ctx.setLineDash([u(5), u(4)]);
    line(mapX(CROWN_LIMIT), map.top - u(16), mapX(CROWN_LIMIT), map.bottom);
    ctx.setLineDash([]);
    const familyY = map.top - u(10);
    drawLabel(ctx, t("crowns"), (map.left + mapX(CROWN_LIMIT)) / 2, familyY, {
      ...prose,
      font: tokens.fontHudSmall,
      color: tokens.cyan,
      align: "center",
    });
    drawLabel(ctx, t("flints"), (map.right + mapX(CROWN_LIMIT)) / 2, familyY, {
      ...prose,
      font: tokens.fontHudSmall,
      color: tokens.amber,
      align: "center",
    });
    drawLabel(ctx, t("indexAxis"), u(4), map.top - u(28), prose);
    drawLabel(ctx, t("abbeAxis"), (map.left + map.right) / 2, map.bottom + u(29), { ...prose, align: "center" });

    for (const [n, v] of CATALOGUE) dot(mapX(v), mapY(n), u(1.8), hexToRgba(tokens.axes, 0.55));
    for (const g of POINTS) dot(mapX(g.abbe), mapY(g.nd), u(4), familyColor[g.family]);

    const px = mapX(chosen.abbe);
    const py = mapY(chosen.nd);
    ctx.setLineDash([u(3), u(3)]);
    ctx.strokeStyle = on("index") ? tokens.textBright : hexToRgba(accent, 0.7);
    ctx.lineWidth = u(on("index") ? 2 : 1);
    line(map.left, py, px, py);
    ctx.strokeStyle = on("abbe") ? tokens.textBright : hexToRgba(accent, 0.7);
    ctx.lineWidth = u(on("abbe") ? 2 : 1);
    line(px, py, px, map.bottom);
    ctx.setLineDash([]);
    dot(px, py, u(6), accent);
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.arc(px, py, u(6), 0, Math.PI * 2);
    ctx.stroke();
    if (on("glass")) drawFocusRing(ctx, px, py, u(11), accent, tokens.scale);
    const side = LABEL_SIDE[chosen.name];
    const beside = side === "left" || side === "right";
    drawLabel(
      ctx,
      chosen.name,
      px + (side === "left" ? -u(11) : side === "right" ? u(11) : 0),
      py + (beside ? 0 : side === "below" ? u(12) : -u(12)),
      {
        bounds,
        color: tokens.textBright,
        font: tokens.fontHudLarge,
        align: side === "left" ? "right" : side === "right" ? "left" : "center",
        baseline: beside ? "middle" : side === "below" ? "top" : "bottom",
        plate: tokens.bg1,
        scale: tokens.scale,
      },
    );

    // ---- The curve n(λ) of the chosen glass ----
    const { ticks, step } = niceTicks(nLo, nHi, 5);
    ctx.lineWidth = 1;
    for (const n of ticks) {
      ctx.strokeStyle = tokens.grid;
      line(curve.left, curveY(n), curve.right, curveY(n));
      drawLabel(ctx, formatTick(n, step), curve.left - u(6), curveY(n), { ...small, align: "right" });
    }
    frame(curve);
    for (const nm of NM.ticks) {
      ctx.strokeStyle = tokens.axes;
      line(curveX(nm), curve.bottom, curveX(nm), curve.bottom + u(4));
      drawLabel(ctx, String(nm), curveX(nm), curve.bottom + u(12), { ...small, align: "center" });
    }
    drawLabel(ctx, t("curveTitle", { glass: chosen.name }), curve.left - u(44), curve.top - u(28), {
      ...prose,
      align: "left",
    });
    drawLabel(ctx, t("wavelengthAxis"), (curve.left + curve.right) / 2, curve.bottom + u(29), {
      ...prose,
      align: "center",
    });
    const values = { F: chosen.nF, d: chosen.nd, C: chosen.nC };
    for (const key of LINES) {
      const x = curveX(LINE_UM[key] * 1000);
      ctx.strokeStyle = hexToRgba(lineColor[key], 0.55);
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(3), u(3)]);
      line(x, curve.top, x, curve.bottom);
      ctx.setLineDash([]);
      drawLabel(ctx, key, x, curve.top - u(9), {
        bounds,
        color: lineColor[key],
        font: tokens.fontLabel,
        align: "center",
      });
    }
    ctx.strokeStyle = accent;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const nm = NM.lo + (i / 60) * (NM.hi - NM.lo);
      const y = curveY(sellmeierIndex(chosen, nm / 1000));
      if (i === 0) ctx.moveTo(curveX(nm), y);
      else ctx.lineTo(curveX(nm), y);
    }
    ctx.stroke();

    // The bracket n_F − n_C, between the C line and the edge.
    const barX = curveX(680);
    const strong = on("spread");
    ctx.strokeStyle = hexToRgba(tokens.magenta, strong ? 1 : 0.7);
    ctx.lineWidth = u(1);
    line(curveX(LINE_UM.F * 1000), curveY(chosen.nF), barX, curveY(chosen.nF));
    line(curveX(LINE_UM.C * 1000), curveY(chosen.nC), barX, curveY(chosen.nC));
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(strong ? 6 : 4);
    line(barX, curveY(chosen.nF), barX, curveY(chosen.nC));
    drawLabel(ctx, chosen.spread.toFixed(4), curve.right, curveY(chosen.nF) - u(10), {
      bounds,
      color: tokens.magenta,
      font: tokens.fontLabel,
      align: "right",
      plate: tokens.bg,
      scale: tokens.scale,
    });
    for (const key of LINES) dot(curveX(LINE_UM[key] * 1000), curveY(values[key]), u(4), lineColor[key]);
    if (on("index")) {
      drawFocusRing(ctx, curveX(LINE_UM.d * 1000), curveY(chosen.nd), u(9), tokens.textBright, tokens.scale);
    }

    // ---- Measurement at the pointer ----
    if (pointer && inside(curve, pointer.x, pointer.y)) {
      const nm = NM.lo + ((pointer.x - curve.left) / (curve.right - curve.left)) * (NM.hi - NM.lo);
      const n = sellmeierIndex(chosen, nm / 1000);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(curve.left, curveY(n), pointer.x, curveY(n));
      line(pointer.x, curveY(n), pointer.x, curve.bottom);
      ctx.setLineDash([]);
      const plate = { ...small, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, n.toFixed(4), curve.left - u(2), curveY(n), { ...plate, align: "right" });
      drawLabel(ctx, nm.toFixed(0), pointer.x, curve.bottom + u(12), { ...plate, align: "center" });
    }
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria", { glass: chosen.name })}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
            onPointerDown={(e) => {
              const box = e.currentTarget.getBoundingClientRect();
              const hit = glassAt(e.clientX - box.left, e.clientY - box.top, u(22));
              if (hit) setName(hit);
            }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: <>n<sub>d</sub></>, value: chosen.nd.toFixed(4), guideKey: "index" },
              {
                label: <>n<sub>F</sub> − n<sub>C</sub></>,
                value: chosen.spread.toFixed(4),
                color: "var(--color-magenta)",
                guideKey: "spread",
              },
              { label: t("abbe"), value: chosen.abbe.toFixed(1), color: "var(--color-cyan)", guideKey: "abbe" },
              { label: t("lens"), value: `${(LENS_MM / chosen.abbe).toFixed(1)} mm`, guideKey: "lens" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="glass">
            {GLASSES.map((g) => (
              <Button key={g.name} active={g.name === name} aria-pressed={g.name === name} onClick={() => setName(g.name)}>
                <span dir="ltr">{g.name}</span>
              </Button>
            ))}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
