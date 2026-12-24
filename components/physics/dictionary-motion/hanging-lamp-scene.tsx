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
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  drawCurve,
  drawDot,
  drawMeasurement,
  drawPlotFrame,
  type PlotView,
} from "@/components/physics/kinetic-energy-plot";
import { hangingLamp } from "@/lib/physics/moving-frames";

/** Mass of the lamp, kg, and the largest acceleration on the slider, m/s². */
const MASS = 1;
const A_MAX = 8;
const TILT_MAX = 45;
/** Lengths of the drawn cord, the balloon's string and the weight arrow, px at full inline size. */
const CORD = 84;
const STRING = 66;
const WEIGHT_PX = 54;
const RAD = Math.PI / 180;

type Frame = "track" | "carriage";

/**
 * A lamp and a helium balloon in a carriage that accelerates steadily: the
 * forces an observer beside the track counts, the ones a passenger counts, and
 * the tilt at every acceleration.
 */
export function HangingLampScene() {
  const t = useTranslations("scenes.hangingLamp");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 440,
    minHeight: 440,
    initialWidth: 700,
    fullView: "fill",
  });
  const [a, setA] = useState(3);
  const [frame, setFrame] = useState<Frame>("carriage");
  const { props: frameLink } = useFigureLinkTarget("frame", "scene");
  const inside = frame === "carriage";
  const lamp = hangingLamp(MASS, a);

  // ---- Layout ---- the carriage, then the graph.
  const u = (n: number) => n * tokens.scale;
  const stacked = width < height * 1.25;
  const panelW = stacked ? width : width / 2;
  const panelH = stacked ? height / 2 : height;
  const titleRow = u(26);
  const k = Math.min(panelW / 340, (panelH - titleRow - u(10)) / 178);
  const o = (n: number) => n * Math.min(2.6, k);
  const car = {
    left: panelW / 2 - o(160),
    top: titleRow + (panelH - titleRow - o(176)) / 2,
    w: o(320),
    h: o(162),
  };
  const hook = { x: car.left + o(150), y: car.top };
  const bob = {
    x: hook.x - o(CORD) * Math.sin(lamp.tilt * RAD),
    y: hook.y + o(CORD) * Math.cos(lamp.tilt * RAD),
  };
  const peg = { x: car.left + o(232), y: car.top + car.h };
  const balloon = {
    x: peg.x + o(STRING) * Math.sin(lamp.tilt * RAD),
    y: peg.y - o(STRING) * Math.cos(lamp.tilt * RAD),
  };
  const px = o(WEIGHT_PX) / lamp.weight;
  const tips = {
    weight: { x: bob.x, y: bob.y + lamp.weight * px },
    tension: {
      x: bob.x + lamp.tension * px * Math.sin(lamp.tilt * RAD),
      y: bob.y - lamp.tension * px * Math.cos(lamp.tilt * RAD),
    },
    fictitious: { x: bob.x - lamp.fictitious * px, y: bob.y },
    net: { x: bob.x + lamp.fictitious * px, y: bob.y },
  };
  const plotLeft = stacked ? 0 : panelW;
  const plotTop = stacked ? panelH : 0;
  const view: PlotView = {
    rect: {
      left: plotLeft + u(44),
      right: plotLeft + panelW - u(34),
      top: plotTop + titleRow + u(8),
      bottom: plotTop + panelH - u(30),
    },
    bounds: { width, height },
    toX: (x) => view.rect.left + (x / A_MAX) * (view.rect.right - view.rect.left),
    toY: (y) => view.rect.bottom - (y / TILT_MAX) * (view.rect.bottom - view.rect.top),
  };
  const { rect } = view;
  const accelAt = (x: number) => ((x - rect.left) / (rect.right - rect.left)) * A_MAX;
  const inPlot = (x: number, y: number) =>
    x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) return "tilt";
    const near = (tip: { x: number; y: number }) =>
      [0.5, 0.75, 1].some(
        (f) => Math.hypot(x - bob.x - (tip.x - bob.x) * f, y - bob.y - (tip.y - bob.y) * f) <= u(9),
      );
    if (near(tips.weight)) return "weight";
    if (near(tips.tension)) return "tension";
    if (inside && near(tips.fictitious)) return "fictitious";
    if (Math.hypot(x - balloon.x, y - balloon.y) <= o(18)) return "balloon";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- The carriage ----
    drawLabel(ctx, inside ? t("carriageTitle") : t("trackTitle"), panelW / 2, u(14), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      align: "center",
      direction: "inherit",
    });
    ctx.fillStyle = tokens.bg1;
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = o(1.5);
    ctx.beginPath();
    ctx.rect(car.left, car.top, car.w, car.h);
    ctx.fill();
    ctx.stroke();
    for (const f of [0.18, 0.82]) {
      ctx.beginPath();
      ctx.arc(car.left + car.w * f, car.top + car.h + o(6), o(6), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // The vertical, and the tilt from it
    ctx.strokeStyle = tokens.textLabel;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(4), u(4)]);
    ctx.beginPath();
    ctx.moveTo(hook.x, hook.y);
    ctx.lineTo(hook.x, hook.y + o(CORD));
    ctx.moveTo(peg.x, peg.y);
    ctx.lineTo(peg.x, peg.y - o(STRING));
    ctx.stroke();
    ctx.setLineDash([]);
    const tiltOn = activeKey === "tilt";
    if (lamp.tilt > 0.5) {
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(tiltOn ? 3 : 1.5);
      ctx.beginPath();
      ctx.arc(hook.x, hook.y, o(34), Math.PI / 2, Math.PI / 2 + lamp.tilt * RAD);
      ctx.stroke();
    }

    // Balloon on its string
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1);
    ctx.beginPath();
    ctx.moveTo(peg.x, peg.y);
    ctx.lineTo(balloon.x, balloon.y);
    ctx.stroke();
    ctx.fillStyle = hexToRgba(tokens.purple, activeKey === "balloon" ? 1 : 0.6);
    ctx.beginPath();
    ctx.arc(balloon.x, balloon.y, o(13), 0, Math.PI * 2);
    ctx.fill();

    // Lamp on its cord
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.moveTo(hook.x, hook.y);
    ctx.lineTo(bob.x, bob.y);
    ctx.stroke();
    const arrow = (key: string, tip: { x: number; y: number }, color: string) => {
      if (Math.hypot(tip.x - bob.x, tip.y - bob.y) < u(5)) return;
      const size = Math.min(u(8), Math.hypot(tip.x - bob.x, tip.y - bob.y) * 0.6);
      drawArrow(ctx, bob.x, bob.y, tip.x, tip.y, color, u(activeKey === key ? 3.5 : 2.5), size);
    };
    arrow("tension", tips.tension, tokens.mint);
    arrow("weight", tips.weight, tokens.cyan);
    if (inside) arrow("fictitious", tips.fictitious, tokens.amber);
    else arrow("net", tips.net, tokens.magenta);
    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(bob.x, bob.y, o(6), 0, Math.PI * 2);
    ctx.fill();
    const small = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
    drawLabel(ctx, "mg", tips.weight.x + u(8), tips.weight.y - u(4), { ...small, color: tokens.cyan });
    drawLabel(ctx, "T", tips.tension.x + u(8), tips.tension.y + u(8), { ...small, color: tokens.mint });
    if (lamp.fictitious > 0) {
      if (inside) {
        drawLabel(ctx, "−ma", Math.min(tips.fictitious.x, bob.x - o(8) - u(16)), bob.y + u(14), {
          ...small,
          color: tokens.amber,
          align: "center",
        });
      } else {
        drawLabel(ctx, "ma", tips.net.x + u(4), bob.y + u(12), { ...small, color: tokens.magenta });
      }
      // The way the train accelerates
      const y = car.top + car.h + o(6);
      drawArrow(
        ctx,
        panelW / 2 - o(30),
        y,
        panelW / 2 - o(30) + o(8 + (52 * a) / A_MAX),
        y,
        tokens.textBright,
        u(2),
        o(6),
      );
      drawLabel(ctx, "a", panelW / 2 - o(38), y, { ...small, color: tokens.textBright, align: "right" });
    }

    // ---- Tilt against acceleration ----
    drawPlotFrame(ctx, tokens, view, {
      title: t("graphTitle"),
      titleY: plotTop + u(14),
      xTicks: [0, 2, 4, 6, 8],
      xUnit: "m/s²",
      yTicks: [0, 15, 30, 45],
      yFormat: (y) => `${y}°`,
    });
    const tiltOf = (x: number) => hangingLamp(MASS, x).tilt;
    drawCurve(ctx, view, tiltOf, 0, A_MAX, tokens.cyan, u(tiltOn ? 3 : 2));
    drawDot(ctx, view.toX(a), view.toY(lamp.tilt), u(5), tokens.cyan);
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const x = accelAt(pointer.x);
      drawMeasurement(ctx, tokens, view, {
        x,
        y: tiltOf(x),
        xText: x.toFixed(1),
        yText: `${tiltOf(x).toFixed(0)}°`,
        color: tokens.cyan,
      });
    }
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
              { label: t("tilt"), value: `${lamp.tilt.toFixed(1)}°`, guideKey: "tilt" },
              {
                label: t("weight"),
                value: `${lamp.weight.toFixed(2)} N`,
                color: "var(--color-cyan)",
                guideKey: "weight",
              },
              {
                label: t("tension"),
                value: `${lamp.tension.toFixed(2)} N`,
                color: "var(--color-mint)",
                guideKey: "tension",
              },
              {
                label: t("fictitious"),
                value: inside ? `${lamp.fictitious.toFixed(1)} N` : t("none"),
                color: "var(--color-amber)",
                guideKey: "fictitious",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...frameLink}>
            <span className="text-sm text-[var(--color-fg-2)]">{t("frame")}</span>
            <Button active={!inside} onClick={() => setFrame("track")}>
              {t("track")}
            </Button>
            <Button active={inside} onClick={() => setFrame("carriage")}>
              {t("carriage")}
            </Button>
            <span className="text-xs text-[var(--color-fg-2)]">
              {inside ? t("noteCarriage") : t("noteTrack")}
            </span>
          </div>
          <SceneSlider
            label={t("acceleration")}
            guideKey="acceleration"
            value={a}
            min={0}
            max={A_MAX}
            step={0.5}
            onChange={setA}
            display={`${a.toFixed(1)} m/s²`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
