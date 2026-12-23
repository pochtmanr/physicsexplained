"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneStage,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { binShares, landingPoints, seededRandom } from "@/lib/physics/double-slit";
import {
  FILM_LAB_SECONDS,
  FILM_SECONDS,
  NEBRASKA,
  NEBRASKA_FRAMES,
  electronsDetected,
  filmTime,
  labSeconds,
  openPattern,
} from "@/lib/physics/quantum/one-at-a-time";
import { matterFringeSpacing } from "@/lib/physics/quantum/two-path";
import {
  LEGEND_ROW,
  dotSize,
  drawAxes,
  drawLegend,
  drawProbe,
  fromX,
  inPlot,
  legendRowCount,
  legendRows,
  toX,
  traceCurve,
  type LegendItem,
  type PlotBox,
} from "./pattern-kit";

/** Half of the screen shown, in mrad (1 mrad is 1 mm at 1 m). */
const HALF = 1;
const BINS = 100;
const FRINGE = matterFringeSpacing(NEBRASKA) * 1e3; // mrad
/** The wall's own scale: pixels per nanometre. */
const WALL_PX_PER_NM = 0.11;

/** Pattern at an angle in mrad. */
const pattern = (mrad: number, covered: boolean) => openPattern(mrad * 1e-3, NEBRASKA, covered);

/** A pattern as shares of all electrons on the screen, per bin and as a curve. */
function shareOf(covered: boolean) {
  const shares = binShares((y) => pattern(y, covered), HALF, BINS);
  let sum = 0;
  for (let b = 0; b < BINS; b++) sum += pattern(-HALF + ((b + 0.5) * 2 * HALF) / BINS, covered);
  return { peak: Math.max(...shares), curve: (y: number) => pattern(y, covered) / sum };
}
const OPEN = shareOf(false);
const ONE = shareOf(true);

/**
 * FIG.08a — single electrons through two real slits (Bach et al. 2013). The
 * film runs on lab time, about one electron a second; each electron keeps one
 * random number and lands where that share of the pattern lies below it. With
 * one slit covered half as many electrons arrive in the same time, and they
 * reach places that stay empty when both slits are open.
 */
export function ElectronBuildupScene() {
  const t = useTranslations("scenes.electronBuildup");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.7,
    maxHeight: 500,
    minHeight: 440,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const [covered, setCovered] = useState(false);

  const draws = useMemo(() => {
    const across = seededRandom(2013);
    const along = seededRandom(600);
    return {
      across: Float32Array.from({ length: FILM_LAB_SECONDS }, across),
      along: Float32Array.from({ length: FILM_LAB_SECONDS }, along),
    };
  }, []);
  const { points, bins } = useMemo(() => {
    const landed = landingPoints(draws.across, (y) => pattern(y, covered), HALF);
    return {
      points: landed,
      bins: Uint8Array.from(landed, (y) =>
        Math.min(BINS - 1, Math.max(0, Math.floor(((y + HALF) / (2 * HALF)) * BINS))),
      ),
    };
  }, [draws, covered]);

  const legend: LegendItem[] = covered
    ? [
        { text: t("curveOne"), color: tokens.textBright },
        { text: t("curveBothOpen"), color: tokens.amber, dashed: true },
      ]
    : [
        { text: t("curveBoth"), color: tokens.textBright },
        { text: t("curveAdded"), color: tokens.amber, dashed: true },
      ];
  const rows = legendRows(legend, width - u(16), scale);

  // From top to bottom: the wall, the screen, a gauge, titles, the graph.
  const left = u(42);
  const right = width - u(16);
  const wallMid = u(30);
  const screenTop = u(66);
  const plotBottom = height - u(40);
  const between = u(18 + 16 + 8) + legendRowCount(rows) * u(LEGEND_ROW);
  const screenBottom = screenTop + (plotBottom - screenTop - between) * 0.52;
  const plot: PlotBox = { left, right, top: screenBottom + between, bottom: plotBottom, x0: -HALF, x1: HALF };
  const centre = toX(plot, 0);
  const wallX = width / 2;
  const slitGap = u(272 * WALL_PX_PER_NM);
  const slitWidth = u(62 * WALL_PX_PER_NM);

  /** Both curves, in electrons per bin after `lab` seconds. */
  const curves = (lab: number) => ({
    main: (y: number) => (covered ? (lab / 2) * ONE.curve(y) : lab * OPEN.curve(y)),
    other: (y: number) => (covered ? lab * OPEN.curve(y) : lab * ONE.curve(y)),
  });
  const topOf = (lab: number) => Math.max(5, 1.2 * lab * OPEN.peak);

  const timeRef = useRef(0);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < screenTop) return Math.abs(x - wallX) < u(110) ? "cover" : null;
    if (x < left || x > right) return null;
    if (y <= screenBottom) return "electrons";
    if (y < screenBottom + u(18)) return covered ? null : "fringe";
    if (!inPlot(plot, x, y)) return null;
    const lab = labSeconds(timeRef.current);
    const other = plot.bottom - (curves(lab).other(fromX(plot, x)) / topOf(lab)) * (plot.bottom - plot.top);
    return Math.abs(y - other) < u(8) ? "added" : "bars";
  });
  const coverLink = useFigureLinkTarget("cover", "scene");
  const framesLink = useFigureLinkTarget("frames", "scene");

  // Dots stay where they land, so only the new ones are drawn each frame.
  const layerRef = useRef<{ canvas: HTMLCanvasElement; key: string; count: number } | null>(null);
  const drawDots = (ctx: CanvasRenderingContext2D, n: number) => {
    const w = right - left;
    const h = screenBottom - screenTop;
    const dot = dotSize(n, w * h, scale);
    const dpr = window.devicePixelRatio || 1;
    const key = [w, h, dot, dpr, covered, tokens.cyan].join("|");
    let layer = layerRef.current;
    if (!layer) layer = layerRef.current = { canvas: document.createElement("canvas"), key: "", count: 0 };
    const lctx = layer.canvas.getContext("2d");
    if (!lctx) return;
    if (layer.key !== key || layer.count > n) {
      layer.canvas.width = Math.max(1, Math.round(w * dpr));
      layer.canvas.height = Math.max(1, Math.round(h * dpr));
      layer.key = key;
      layer.count = 0;
    }
    lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lctx.fillStyle = tokens.cyan;
    lctx.globalAlpha = 0.85;
    const pad = u(4);
    for (let i = layer.count; i < n; i++) {
      lctx.fillRect(
        toX(plot, points[i]) - left - dot / 2,
        pad + draws.along[i] * (h - 2 * pad) - dot / 2,
        dot,
        dot,
      );
    }
    layer.count = n;
    ctx.drawImage(layer.canvas, left, screenTop, w, h);
    // The newest electron, while they still come one by one
    if (n > 0 && n < 300) {
      const y = screenTop + pad + draws.along[n - 1] * (h - 2 * pad);
      drawFocusRing(ctx, toX(plot, points[n - 1]), y, u(7), tokens.amber, scale);
    }
  };

  const drawWall = (ctx: CanvasRenderingContext2D) => {
    const bounds = { width, height };
    const on = activeKey === "cover";
    const half = u(58);
    ctx.fillStyle = hexToRgba(tokens.axes, 0.35);
    ctx.fillRect(wallX - half, wallMid - u(24), 2 * half, u(48));
    ctx.strokeStyle = on ? tokens.textBright : tokens.gridHeavy;
    ctx.lineWidth = on ? u(1.5) : 1;
    ctx.strokeRect(wallX - half, wallMid - u(24), 2 * half, u(48));
    ctx.fillStyle = tokens.cyan;
    for (const side of [-1, 1]) {
      ctx.fillRect(wallX + (side * slitGap) / 2 - slitWidth / 2, wallMid - u(18), slitWidth, u(23));
    }
    // Centre-to-centre distance
    const y = wallMid + u(9);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1);
    ctx.beginPath();
    for (const side of [-1, 1]) {
      ctx.moveTo(wallX + (side * slitGap) / 2, y - u(2.5));
      ctx.lineTo(wallX + (side * slitGap) / 2, y + u(2.5));
    }
    ctx.moveTo(wallX - slitGap / 2, y);
    ctx.lineTo(wallX + slitGap / 2, y);
    ctx.stroke();
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textDim } as const;
    drawLabel(ctx, "272 nm", wallX, wallMid + u(17), { ...small, align: "center" });
    drawLabel(ctx, t("slits"), wallX - half - u(8), wallMid, { ...small, align: "right", direction: "inherit" });
    // The movable mask: over the second slit, or parked beside the wall
    const maskW = u(30);
    const maskX = covered ? wallX + slitGap / 2 - u(8) : wallX + half + u(6);
    ctx.fillStyle = tokens.bg1;
    ctx.fillRect(maskX, wallMid - u(21), maskW, u(28));
    ctx.fillStyle = hexToRgba(tokens.amber, 0.3);
    ctx.fillRect(maskX, wallMid - u(21), maskW, u(28));
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on ? 2 : 1.25);
    ctx.strokeRect(maskX, wallMid - u(21), maskW, u(28));
    drawLabel(ctx, t("mask"), wallX + half + u(covered ? 8 : 42), wallMid - u(7), {
      ...small,
      color: tokens.amber,
      direction: "inherit",
    });
  };

  const draw = (time: number) => {
    timeRef.current = time;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const lab = labSeconds(time);
    const n = electronsDetected(lab, covered);

    drawWall(ctx);

    // The screen, face on
    ctx.fillStyle = tokens.bg1;
    ctx.fillRect(left, screenTop, right - left, screenBottom - screenTop);
    drawDots(ctx, n);
    const screenOn = activeKey === "electrons";
    ctx.strokeStyle = screenOn ? tokens.textBright : tokens.gridHeavy;
    ctx.lineWidth = screenOn ? u(2) : 1;
    ctx.strokeRect(left, screenTop, right - left, screenBottom - screenTop);

    // Gauge: one fringe, λ/d
    if (!covered) {
      const on = activeKey === "fringe";
      const y = screenBottom + u(9);
      const x1 = toX(plot, FRINGE);
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(on ? 3 : 1.75);
      ctx.beginPath();
      ctx.moveTo(centre, y - u(4));
      ctx.lineTo(centre, y + u(4));
      ctx.moveTo(centre, y);
      ctx.lineTo(x1, y);
      ctx.moveTo(x1, y - u(4));
      ctx.lineTo(x1, y + u(4));
      ctx.stroke();
      drawLabel(ctx, "λ/d", x1 + u(7), y, { bounds, color: tokens.mint, font: tokens.fontHudSmall });
    }

    // The count, against what the two amplitudes predict
    const titleY = screenBottom + u(18 + 8);
    drawLabel(ctx, t("countAxis"), u(8), titleY, {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    drawLegend(ctx, tokens, legend, rows, u(8), titleY + u(16), bounds);
    const top = topOf(lab);
    drawAxes(ctx, tokens, plot, {
      yTop: top,
      yTicks: niceTicks(0, top, 3).ticks.filter(Number.isInteger),
      xTarget: 4,
      xTitle: t("angleAxis"),
      bounds,
    });
    const counts = new Uint32Array(BINS);
    for (let i = 0; i < n; i++) counts[bins[i]]++;
    const binW = (right - left) / BINS;
    const perPx = (plot.bottom - plot.top) / top;
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "bars" ? 0.95 : 0.6);
    counts.forEach((c, b) => {
      const h = Math.min(plot.bottom - plot.top, c * perPx);
      if (c > 0) ctx.fillRect(left + b * binW, plot.bottom - h, binW, h);
    });
    const { main, other } = curves(lab);
    const dim = activeKey === "added";
    ctx.lineJoin = "round";
    ctx.strokeStyle = tokens.textBright;
    ctx.globalAlpha = dim ? 0.35 : 1;
    ctx.lineWidth = u(activeKey === "bars" ? 2.2 : 1.4);
    traceCurve(ctx, plot, top, main);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(dim ? 3 : 1.6);
    ctx.setLineDash([u(5), u(4)]);
    traceCurve(ctx, plot, top, other);
    ctx.setLineDash([]);

    if (pointer && inPlot(plot, pointer.x, pointer.y)) {
      drawProbe(
        ctx,
        tokens,
        plot,
        top,
        pointer.x,
        dim ? other : main,
        { x: (v) => v.toFixed(2), y: (v) => (v < 10 ? v.toFixed(1) : v.toFixed(0)) },
        dim ? tokens.amber : tokens.textBright,
        bounds,
      );
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, duration: FILM_SECONDS, draw });
  const lab = labSeconds(playback.time);
  const landed = electronsDetected(lab, covered);
  const minutes = Math.floor(lab / 60);
  const labText =
    lab < 60
      ? t("labSeconds", { s: Math.floor(lab) })
      : lab < 3600
        ? t("labMinutes", { m: minutes })
        : t("labHours", { h: Math.floor(minutes / 60), m: minutes % 60 });

  const showFrame = (count: number) => {
    playback.pause();
    playback.seek(filmTime(covered ? 2 * count : count));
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
          <SceneControls playback={playback} scrub scrubKey="time" />
          <SceneReadout
            items={[
              {
                label: t("electrons"),
                value: landed.toLocaleString("en-US"),
                color: "var(--color-cyan)",
                guideKey: "electrons",
              },
              { label: t("labTime"), value: labText, guideKey: "labTime" },
              {
                label: t("fringe"),
                value: covered ? "–" : `λ/d = ${FRINGE.toFixed(3)} mrad`,
                color: "var(--color-mint)",
                guideKey: "fringe",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...coverLink.props}>
            {[false, true].map((c) => (
              <Button key={String(c)} active={covered === c} aria-pressed={covered === c} onClick={() => setCovered(c)}>
                {t(c ? "oneCovered" : "bothOpen")}
              </Button>
            ))}
          </div>
          <div className="figure-link flex flex-wrap items-center gap-2" {...framesLink.props}>
            <span className="text-xs text-[var(--color-fg-2)]">{t("frames")}</span>
            {NEBRASKA_FRAMES.map((n) => (
              <Button key={n} active={landed === n} onClick={() => showFrame(n)}>
                {n.toLocaleString("en-US")}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
