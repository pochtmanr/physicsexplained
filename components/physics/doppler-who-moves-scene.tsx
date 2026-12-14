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
import {
  drawCurve,
  drawDot,
  drawMeasurement,
  drawPlotFrame,
  type PlotRect,
  type PlotView,
} from "@/components/physics/kinetic-energy-plot";
import { C_SOUND_SI } from "@/lib/physics/doppler";
import { lightRatio, listenerMovesRatio, sourceMovesRatio } from "@/lib/physics/doppler-pass";

/** Top of the axis: pitch heard as a multiple of the pitch sent. */
const RATIO_TOP = 4;
/** Ends of the speed slider, and of the curves that break down at 1. */
const SHARE_MAX = 0.95;

const CASES = ["source", "listener", "light"] as const;
type Case = (typeof CASES)[number];
const RATIO: Record<Case, (m: number) => number> = {
  source: sourceMovesRatio,
  listener: listenerMovesRatio,
  light: lightRatio,
};

/**
 * Pitch heard against speed, for a source that moves, for a listener who
 * moves, and for light. The three agree at small speeds and part at large
 * ones.
 */
export function DopplerWhoMovesScene() {
  const t = useTranslations("scenes.dopplerWhoMoves");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 400,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const [share, setShare] = useState(0.5);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const rect: PlotRect = {
    left: u(44),
    right: width - u(22),
    top: u(36),
    bottom: height - u(46),
  };
  const view: PlotView = {
    rect,
    bounds: { width, height },
    toX: (m) => rect.left + ((m + 1) / 2) * (rect.right - rect.left),
    toY: (r) => rect.bottom - (r / RATIO_TOP) * (rect.bottom - rect.top),
  };
  const shareAtX = (x: number) => ((x - rect.left) / (rect.right - rect.left)) * 2 - 1;
  const inPlot = (x: number, y: number) =>
    x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  const clampShare = (m: number) => Math.min(SHARE_MAX, Math.max(-SHARE_MAX, m));
  const nearest = (x: number, y: number): Case => {
    const m = clampShare(shareAtX(x));
    const gap = (c: Case) => Math.abs(view.toY(RATIO[c](m)) - y);
    return CASES.reduce((best, c) => (gap(c) < gap(best) ? c : best));
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(x, y)) return null;
    const c = nearest(x, y);
    const onCurve = Math.abs(view.toY(RATIO[c](clampShare(shareAtX(x)))) - y) <= u(6);
    return !onCurve && Math.abs(x - view.toX(share)) <= u(6) ? "speed" : c;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const color: Record<Case, string> = {
      source: tokens.magenta,
      listener: tokens.cyan,
      light: tokens.amber,
    };
    const picked = CASES.find((c) => c === activeKey) ?? null;

    drawPlotFrame(ctx, tokens, view, {
      title: t("ratioAxis"),
      titleY: u(15),
      xTicks: [-1, -0.5, 0, 0.5, 1],
      xUnit: "",
      yTicks: [0, 1, 2, 3, 4],
      yFormat: (r) => `${r}×`,
    });
    const inherit = { bounds, font: tokens.fontHudSmall, direction: "inherit" } as const;
    drawLabel(ctx, t("shareAxis"), (rect.left + rect.right) / 2, rect.bottom + u(33), {
      ...inherit,
      color: tokens.textLabel,
      align: "center",
    });

    // At rest, and the pitch that was sent
    ctx.strokeStyle = hexToRgba(tokens.textDim, 0.6);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(view.toX(0), rect.top);
    ctx.lineTo(view.toX(0), rect.bottom);
    ctx.moveTo(rect.left, view.toY(1));
    ctx.lineTo(rect.right, view.toY(1));
    ctx.stroke();

    const speedOn = activeKey === "speed";
    ctx.strokeStyle = hexToRgba(tokens.textBright, speedOn ? 1 : 0.6);
    ctx.lineWidth = u(speedOn ? 2 : 1);
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    ctx.moveTo(view.toX(share), rect.top);
    ctx.lineTo(view.toX(share), rect.bottom);
    ctx.stroke();
    ctx.setLineDash([]);

    // Where each curve leaves the axis, so it ends at the top edge
    const end: Record<Case, number> = {
      source: 1 - 1 / RATIO_TOP,
      listener: 1,
      light: (RATIO_TOP ** 2 - 1) / (RATIO_TOP ** 2 + 1),
    };
    for (const c of CASES) {
      const start = c === "light" ? -0.9999 : -1;
      const shade = hexToRgba(color[c], picked && picked !== c ? 0.35 : 1);
      // Two halves: light falls steeply at the left end
      drawCurve(ctx, view, RATIO[c], start, -0.8, shade, u(picked === c ? 3.5 : 2.5));
      drawCurve(ctx, view, RATIO[c], -0.8, end[c], shade, u(picked === c ? 3.5 : 2.5));
    }
    for (const c of CASES) {
      const r = RATIO[c](share);
      const x = view.toX(share);
      if (r <= RATIO_TOP) {
        drawDot(ctx, x, view.toY(r), u(4.5), color[c]);
        if (picked === c) drawFocusRing(ctx, x, view.toY(r), u(10), color[c], scale);
      } else {
        // Above the axis: an arrowhead at its top, light beside the source
        const ax = x + (c === "light" ? u(8) : -u(4));
        ctx.fillStyle = color[c];
        ctx.beginPath();
        ctx.moveTo(ax, rect.top - u(7));
        ctx.lineTo(ax + u(5), rect.top + u(3));
        ctx.lineTo(ax - u(5), rect.top + u(3));
        ctx.fill();
      }
    }

    // In the empty upper part, clear of the curves on either side
    const side = { ...inherit, color: tokens.textDim, plate: tokens.bg1, scale } as const;
    const sideY = rect.top + u(12);
    drawLabel(ctx, t("apart"), view.toX(0) - u(5), sideY, { ...side, align: "right" });
    drawLabel(ctx, t("closer"), view.toX(0) + u(5), sideY, side);

    if (pointer && inPlot(pointer.x, pointer.y)) {
      const m = clampShare(shareAtX(pointer.x));
      const c = nearest(pointer.x, pointer.y);
      const r = RATIO[c](m);
      if (r <= RATIO_TOP) {
        drawMeasurement(ctx, tokens, view, {
          x: m,
          y: r,
          xText: m.toFixed(2),
          yText: r.toFixed(2),
          color: color[c],
        });
      }
    }
  });

  const ratio = (c: Case) => `${RATIO[c](share).toFixed(2)} × f`;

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
              { label: t("source"), value: ratio("source"), color: "var(--color-magenta)", guideKey: "source" },
              { label: t("listener"), value: ratio("listener"), color: "var(--color-cyan)", guideKey: "listener" },
              { label: t("light"), value: ratio("light"), color: "var(--color-amber)", guideKey: "light" },
              {
                label: t("inAir"),
                value: `${Math.abs(share * C_SOUND_SI).toFixed(0)} m/s`,
                guideKey: "speed",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={share}
            min={-SHARE_MAX}
            max={SHARE_MAX}
            step={0.01}
            onChange={setShare}
            display={`${share.toFixed(2)} c`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
