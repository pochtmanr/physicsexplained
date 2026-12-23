"use client";

import { useRef, useState, type PointerEvent } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { JONSSON, arrows, pathDifference, wrapDegrees } from "@/lib/physics/quantum/one-at-a-time";
import { matterFringeSpacing, type TwoSlitSetup } from "@/lib/physics/quantum/two-path";
import {
  LEGEND_ROW,
  drawAxes,
  drawLegend,
  fromX,
  inPlot,
  legendRowCount,
  legendRows,
  toX,
  traceCurve,
  type LegendItem,
  type PlotBox,
} from "./pattern-kit";

/** The point moves from the middle of the screen out to here, µm. */
const Y_MAX = 4;
const RUN_SECONDS = 16;
const TOP = 4.3;
const UM = 1e-6;

/**
 * FIG.08b — two amplitudes as arrows. The point on the screen is the clock of
 * the scene: playing carries it outward, the slider or a drag on the graph
 * sets it. The first arrow is held still, the second turns by the phase
 * difference of the two paths, and the square drawn on their sum has the area
 * |ψ₁ + ψ₂|². Geometry of Jönsson's two slits.
 */
export function TwoPathPhasorScene() {
  const t = useTranslations("scenes.twoPathPhasor");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 450,
    minHeight: 440,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const [dUm, setDUm] = useState(JONSSON.d / UM);
  const setup: TwoSlitSetup = { ...JONSSON, d: dUm * UM };
  const fringe = matterFringeSpacing(setup) / UM;

  const legend: LegendItem[] = [
    { text: t("legendAdd"), color: tokens.cyan },
    { text: t("legendSquares"), color: tokens.amber, dashed: true },
  ];

  // Beside the graph on a wide canvas (arrows above the square), above it on a
  // narrow one (arrows beside the square). One unit is one slit's amplitude.
  const wide = width >= u(560);
  const titleRow = u(26);
  const unit = wide
    ? Math.min((height - 2 * titleRow - u(26)) / 4, (width * 0.36) / 2)
    : Math.min((width - u(16 * 2 + 30)) / 4, (height * 0.42 - titleRow) / 2);
  const block = wide ? 2 * titleRow + 4 * unit + u(10) : titleRow + 2 * unit;
  const topPad = wide ? Math.max(0, (height - block) / 2) : 0;
  const ox = wide ? u(20) : (width - 4 * unit - u(30)) / 2;
  const arrowBox = { x: ox, y: topPad + titleRow };
  const squareBox = wide
    ? { x: ox, y: arrowBox.y + 2 * unit + u(10) + titleRow }
    : { x: ox + 2 * unit + u(30), y: arrowBox.y };
  const plotLeft = wide ? ox + 2 * unit + u(56) : u(28);
  const legendX = wide ? plotLeft - u(20) : u(8);
  const rows = legendRows(legend, width - legendX - u(8), scale);
  const plotTitleY = wide ? u(16) : arrowBox.y + 2 * unit + u(22);
  const stripTop = plotTitleY + u(12) + legendRowCount(rows) * u(LEGEND_ROW);
  const stripH = u(16);
  const plot: PlotBox = {
    left: plotLeft,
    right: width - u(18),
    top: stripTop + stripH + u(6),
    bottom: height - u(40),
    x0: 0,
    x1: Y_MAX,
  };

  const timeRef = useRef(0);
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const v = arrows((timeRef.current / RUN_SECONDS) * Y_MAX * UM, setup);
    if (x >= arrowBox.x && x <= arrowBox.x + 2 * unit && y >= arrowBox.y && y <= arrowBox.y + 2 * unit) {
      const from = { x: arrowBox.x + v.first.x * unit, y: arrowBox.y + unit };
      return Math.hypot(x - from.x, y - from.y) < u(26) ? "phase" : "arrows";
    }
    if (x >= squareBox.x && x <= squareBox.x + 2 * unit && y >= squareBox.y && y <= squareBox.y + 2 * unit) {
      return "added";
    }
    if (!inPlot(plot, x, y)) return null;
    const amber = plot.bottom - (arrows(fromX(plot, x) * UM, setup).squaresAdded / TOP) * (plot.bottom - plot.top);
    return Math.abs(y - amber) < u(8) ? "squares" : "added";
  });
  const jumpLink = useFigureLinkTarget("jump", "scene");

  const drawArrows = (ctx: CanvasRenderingContext2D, y: number) => {
    const bounds = { width, height };
    const v = arrows(y * UM, setup);
    const o = { x: arrowBox.x, y: arrowBox.y + unit };
    const at = (p: { x: number; y: number }) => ({ x: o.x + p.x * unit, y: o.y - p.y * unit });
    const first = at(v.first);
    const sum = at(v.sum);
    const title = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" as const };
    drawLabel(ctx, t("arrowsTitle"), arrowBox.x, arrowBox.y - u(13), title);

    // Where the tip of the second arrow can point
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.6);
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(4)]);
    ctx.beginPath();
    ctx.arc(first.x, first.y, Math.abs(v.length) * unit, 0, Math.PI * 2);
    ctx.stroke();
    // The first arrow's direction carried on: the phase is measured from it
    ctx.beginPath();
    ctx.moveTo(first.x, first.y);
    ctx.lineTo(first.x + v.length * unit, first.y);
    ctx.stroke();
    ctx.setLineDash([]);

    const turn = (wrapDegrees(v.phase) * Math.PI) / 180;
    if (Math.abs(v.length) * unit > u(14) && Math.abs(turn) > 0.03) {
      const on = activeKey === "phase";
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(on ? 3 : 1.5);
      ctx.beginPath();
      ctx.arc(first.x, first.y, u(12), 0, -turn, turn > 0);
      ctx.stroke();
    }

    // The sum lies under the two arrows, broad, so it shows when all three line up
    const size = Math.sqrt(v.added);
    ctx.save();
    ctx.globalAlpha = activeKey === "added" ? 0.9 : 0.6;
    drawArrow(ctx, o.x, o.y, sum.x, sum.y, tokens.cyan, u(7), Math.min(u(17), size * unit * 0.6));
    ctx.restore();

    const arrowsOn = activeKey === "arrows";
    const head = (len: number) => Math.min(u(9), Math.max(u(3), Math.abs(len) * unit * 0.4));
    drawArrow(ctx, o.x, o.y, first.x, first.y, tokens.textBright, u(arrowsOn ? 3.5 : 2.5), head(v.length));
    drawArrow(ctx, first.x, first.y, sum.x, sum.y, tokens.textBright, u(arrowsOn ? 3.5 : 2.5), head(v.length));
    if (size < 0.04) {
      ctx.fillStyle = tokens.cyan;
      ctx.beginPath();
      ctx.arc(o.x, o.y, u(4), 0, Math.PI * 2);
      ctx.fill();
    }

    if (Math.abs(v.length) * unit > u(30)) {
      const small = { bounds, font: tokens.fontHud, color: tokens.textDim, align: "center" as const };
      // Each name on the side of its arrow away from the sum
      const side = v.sum.y >= 0 ? 1 : -1;
      drawLabel(ctx, "ψ₁", o.x + (v.first.x * unit) / 2, o.y + side * u(12), small);
      const mid = { x: (first.x + sum.x) / 2, y: (first.y + sum.y) / 2 };
      drawLabel(
        ctx,
        "ψ₂",
        mid.x + Math.sin(v.phase) * side * u(14),
        mid.y + Math.cos(v.phase) * side * u(12),
        small,
      );
    }

    // Squares: area is probability
    drawLabel(ctx, t("squareTitle"), squareBox.x, squareBox.y - u(13), title);
    const base = squareBox.y + 2 * unit;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    ctx.lineWidth = 1;
    ctx.strokeRect(squareBox.x, squareBox.y, 2 * unit, 2 * unit);
    const s = size * unit;
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "added" ? 0.55 : 0.32);
    ctx.fillRect(squareBox.x, base - s, s, s);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(1.5);
    ctx.strokeRect(squareBox.x, base - s, s, s);
    const q = Math.sqrt(v.squaresAdded) * unit;
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "squares" ? 3 : 1.5);
    ctx.setLineDash([u(4), u(3)]);
    ctx.strokeRect(squareBox.x, base - q, q, q);
    ctx.setLineDash([]);
  };

  const draw = (time: number) => {
    timeRef.current = time;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const y = (time / RUN_SECONDS) * Y_MAX;
    const add = (v: number) => arrows(v * UM, setup).added;
    const squares = (v: number) => arrows(v * UM, setup).squaresAdded;

    drawArrows(ctx, y);

    drawLabel(ctx, t("chanceAxis"), legendX, plotTitleY, {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    drawLegend(ctx, tokens, legend, rows, legendX, plotTitleY + u(16), bounds);

    // The screen, face on: brighter where more electrons land
    ctx.fillStyle = tokens.bg1;
    ctx.fillRect(plot.left, stripTop, plot.right - plot.left, stripH);
    ctx.fillStyle = tokens.cyan;
    for (let x = plot.left; x < plot.right; x += 1) {
      ctx.globalAlpha = Math.min(1, add(fromX(plot, x + 0.5)) / 4);
      ctx.fillRect(x, stripTop, Math.min(1.4, plot.right - x), stripH);
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.lineWidth = 1;
    ctx.strokeRect(plot.left, stripTop, plot.right - plot.left, stripH);

    drawAxes(ctx, tokens, plot, {
      yTop: TOP,
      yTicks: [0, 1, 2, 3, 4],
      xTarget: 4,
      xTitle: t("positionAxis"),
      bounds,
    });
    ctx.lineJoin = "round";
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "squares" ? 3 : 1.6);
    ctx.setLineDash([u(5), u(4)]);
    traceCurve(ctx, plot, TOP, squares);
    ctx.setLineDash([]);
    // Faint all the way, solid as far as the point has gone
    ctx.strokeStyle = tokens.cyan;
    ctx.globalAlpha = 0.4;
    ctx.lineWidth = u(1.5);
    traceCurve(ctx, plot, TOP, add);
    ctx.globalAlpha = 1;
    ctx.lineWidth = u(activeKey === "added" ? 3.5 : 2.5);
    traceCurve(ctx, plot, TOP, add, 0, y);

    const x = toX(plot, y);
    const py = (v: number) => plot.bottom - (v / TOP) * (plot.bottom - plot.top);
    const on = activeKey === "point";
    ctx.strokeStyle = on ? tokens.textBright : tokens.axes;
    ctx.lineWidth = on ? u(2) : 1;
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(x, stripTop);
    ctx.lineTo(x, plot.bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(x, py(squares(y)), u(3.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(x, py(add(y)), u(5), 0, Math.PI * 2);
    ctx.fill();
  };

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN_SECONDS,
    draw,
    autoplay: false,
  });
  const y = (playback.time / RUN_SECONDS) * Y_MAX;
  const now = arrows(y * UM, setup);
  const goTo = (um: number) => {
    playback.pause();
    playback.seek((um / Y_MAX) * RUN_SECONDS);
  };

  const onPointer = (e: PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    if (e.type === "pointerdown") {
      if (x < plot.left - u(10) || x > plot.right + u(10) || py < stripTop || py > plot.bottom + u(10)) return;
      e.currentTarget.setPointerCapture(e.pointerId);
    } else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    goTo(Math.min(Y_MAX, Math.max(0, fromX(plot, x))));
  };

  const jumps = [
    { key: "jumpMiddle", at: 0 },
    { key: "jumpQuarter", at: fringe / 4 },
    { key: "jumpDark", at: fringe / 2 },
    { key: "jumpBright", at: fringe },
  ] as const;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height, touchAction: "pan-y" }}
            onPointerDown={onPointer}
            onPointerMove={onPointer}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              {
                label: t("pathDifference"),
                value: `${(pathDifference(y * UM, setup) * 1e12).toFixed(2)} pm`,
                guideKey: "pathDifference",
              },
              {
                label: t("phase"),
                value: `${Math.round(wrapDegrees(now.phase))}°`,
                color: "var(--color-mint)",
                guideKey: "phase",
              },
              { label: "|ψ₁ + ψ₂|²", value: now.added.toFixed(2), color: "var(--color-cyan)", guideKey: "added" },
              {
                label: "|ψ₁|² + |ψ₂|²",
                value: now.squaresAdded.toFixed(2),
                color: "var(--color-amber)",
                guideKey: "squares",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("point")}
            guideKey="point"
            value={y}
            min={0}
            max={Y_MAX}
            step={0.01}
            onChange={goTo}
            display={`${y.toFixed(2)} µm`}
          />
          <SceneSlider
            label={t("spacing")}
            guideKey="spacing"
            value={dUm}
            min={1}
            max={3}
            step={0.1}
            onChange={setDUm}
            display={`d = ${dUm.toFixed(1)} µm`}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...jumpLink.props}>
            {jumps.map((j) => (
              <Button key={j.key} active={Math.abs(y - j.at) < 0.004} onClick={() => goTo(j.at)}>
                {t(j.key)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
