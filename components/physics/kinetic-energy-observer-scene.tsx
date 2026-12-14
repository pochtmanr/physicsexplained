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
  type PlotView,
} from "@/components/physics/kinetic-energy-plot";
import { kineticEnergySeenBy } from "@/lib/physics/kinetic-energy";

/** A baseball, kg. */
const MASS = 0.145;
/** Fastest observer, m/s. */
const OBSERVER_MAX = 30;
const TRAIN_MAX = 30;
const THROW_MAX = 20;
/** Largest speed any observer can measure here, m/s. */
const RELATIVE_MAX = TRAIN_MAX + THROW_MAX;
const ENERGY_MAX = 190; // J

/** Fixed decimals without a "-0.0". */
const fixed = (n: number) => (Math.abs(n) < 0.05 ? 0 : n).toFixed(1);

/**
 * A ball thrown along a moving train, as measured by observers who move at
 * different speeds beside the track. They disagree about the ball's kinetic
 * energy, and even about how much the throw added.
 */
export function KineticEnergyObserverScene() {
  const t = useTranslations("scenes.kineticEnergyObserver");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 410,
    minHeight: 390,
    initialWidth: 640,
    fullView: "fill",
  });
  const [observer, setObserver] = useState(0);
  const [train, setTrain] = useState(20);
  const [thrown, setThrown] = useState(20);

  const before = (w: number) => kineticEnergySeenBy(MASS, train, w);
  const after = (w: number) => kineticEnergySeenBy(MASS, train + thrown, w);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout ---- the train on top, the graph below.
  const cx = width / 2;
  const roof = u(24);
  const floor = u(92);
  const ground = u(106);
  const pictureBottom = u(112);
  const ballY = u(36);
  const trainArrowY = u(12);
  const pxPerSpeed = Math.min(width / 2 - u(12), u(280)) / RELATIVE_MAX;
  const titleRow = u(24);
  const keyRow = u(22);
  const tickRow = u(42);
  const view: PlotView = {
    rect: {
      left: u(44),
      right: width - u(22),
      top: pictureBottom + titleRow + keyRow,
      bottom: height - tickRow,
    },
    bounds: { width, height },
    toX: (w) => view.rect.left + (w / OBSERVER_MAX) * (view.rect.right - view.rect.left),
    toY: (j) => view.rect.bottom - (j / ENERGY_MAX) * (view.rect.bottom - view.rect.top),
  };
  const { rect } = view;
  const speedAt = (px: number) => ((px - rect.left) / (rect.right - rect.left)) * OBSERVER_MAX;
  const inPlot = (x: number, y: number) =>
    x >= rect.left && x <= rect.right && y >= rect.top - u(9) && y <= rect.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) {
      const w = speedAt(x);
      const toBefore = Math.abs(y - view.toY(before(w)));
      const toAfter = Math.abs(y - view.toY(after(w)));
      if (Math.min(toBefore, toAfter) <= u(9)) return toAfter <= toBefore ? "after" : "before";
      return Math.abs(x - view.toX(observer)) <= u(8) ? "gain" : null;
    }
    if (y > pictureBottom) return null;
    if (y <= u(20)) return "train";
    if (Math.abs(y - ballY) <= u(9)) return "thrown";
    return x <= u(44) ? "observer" : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // ---- The train, the thrower and the observer ----
    const half = u(74);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(1.5);
    ctx.strokeRect(cx - half, roof, 2 * half, floor - roof);
    ctx.beginPath();
    for (const x of [-48, -32, 32, 48]) {
      ctx.moveTo(cx + u(x + 6), u(99));
      ctx.arc(cx + u(x), u(99), u(6), 0, Math.PI * 2);
    }
    ctx.moveTo(u(8), ground);
    ctx.lineTo(width - u(8), ground);
    ctx.stroke();
    // A standing figure: head, body, legs, and an arm for the thrower.
    const figure = (x: number, feet: number, arm: boolean, color: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(x, feet - u(37), u(4.5), 0, Math.PI * 2);
      ctx.moveTo(x, feet - u(32));
      ctx.lineTo(x, feet - u(14));
      ctx.lineTo(x - u(5), feet);
      ctx.moveTo(x, feet - u(14));
      ctx.lineTo(x + u(5), feet);
      ctx.moveTo(x, feet - u(28));
      if (arm) ctx.lineTo(cx, ballY + u(6));
      else ctx.lineTo(x + u(7), feet - u(20));
      ctx.stroke();
    };
    figure(cx - u(16), floor, true, tokens.textDim);
    figure(u(26), ground, false, activeKey === "observer" ? tokens.cyan : tokens.textBright);

    // Velocities as this observer measures them, from a common start
    const arrow = (y: number, v: number, color: string, on: boolean) =>
      drawArrow(ctx, cx, y, cx + v * pxPerSpeed, y, color, u(on ? 3.5 : 2.5), Math.min(u(8), Math.abs(v) * pxPerSpeed));
    const trainV = train - observer;
    const ballV = train + thrown - observer;
    arrow(trainArrowY, trainV, tokens.amber, activeKey === "train" || activeKey === "before");
    arrow(ballY, ballV, tokens.cyan, activeKey === "thrown" || activeKey === "after");
    drawDot(ctx, cx, ballY, u(5), tokens.textBright);
    if (activeKey === "thrown") drawFocusRing(ctx, cx, ballY, u(10), tokens.cyan, scale);
    // The name stands on the free side of the train's arrow.
    drawLabel(ctx, t("trainName"), cx + (trainV > 0 ? -u(8) : u(8)), trainArrowY, {
      bounds,
      color: tokens.amber,
      font: tokens.fontHudSmall,
      align: trainV > 0 ? "right" : "left",
      direction: "inherit",
    });

    // ---- Energy for every observer ----
    drawPlotFrame(ctx, tokens, view, {
      title: t("energyAxis"),
      titleY: pictureBottom + titleRow / 2 + u(2),
      xTicks: [0, 10, 20, 30],
      xUnit: "m/s",
      yTicks: [0, 50, 100, 150],
      yFormat: String,
    });
    drawLabel(ctx, t("observerAxis"), (rect.left + rect.right) / 2, height - u(12), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      align: "center",
      direction: "inherit",
    });
    let keyX = u(10);
    const keyY = pictureBottom + titleRow + keyRow / 2 - u(2);
    for (const [name, color] of [
      [t("beforeKey"), tokens.amber],
      [t("afterKey"), tokens.cyan],
    ] as const) {
      ctx.fillStyle = color;
      ctx.fillRect(keyX, keyY - u(1.5), u(16), u(3));
      const box = drawLabel(ctx, name, keyX + u(22), keyY, {
        bounds,
        color,
        font: tokens.fontHudSmall,
        direction: "inherit",
      });
      keyX = box.x + box.width + u(18);
    }

    const curve = (key: "before" | "after", f: (w: number) => number, color: string) => {
      const other = key === "before" ? "after" : "before";
      const on = activeKey === key;
      drawCurve(ctx, view, f, 0, OBSERVER_MAX, hexToRgba(color, activeKey === other ? 0.35 : 1), u(on ? 3 : 2));
    };
    curve("before", before, tokens.amber);
    curve("after", after, tokens.cyan);

    // The chosen observer: the two energies and the step between them
    const x = view.toX(observer);
    const y0 = view.toY(before(observer));
    const y1 = view.toY(after(observer));
    ctx.strokeStyle = activeKey === "observer" ? tokens.cyan : tokens.textBright;
    ctx.lineWidth = u(activeKey === "observer" ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(x, rect.top - u(4));
    ctx.lineTo(x, rect.bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "gain" ? 5 : 3);
    ctx.beginPath();
    ctx.moveTo(x, y0);
    ctx.lineTo(x, y1);
    ctx.stroke();
    drawDot(ctx, x, y0, u(4.5), tokens.amber);
    drawDot(ctx, x, y1, u(4.5), tokens.cyan);

    if (pointer && inPlot(pointer.x, pointer.y)) {
      const w = speedAt(pointer.x);
      const useBefore = activeKey === "before";
      const j = useBefore ? before(w) : after(w);
      drawMeasurement(ctx, tokens, view, {
        x: w,
        y: j,
        xText: `${w.toFixed(1)} m/s`,
        yText: j.toFixed(0),
        color: useBefore ? tokens.amber : tokens.cyan,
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
              {
                label: t("before"),
                value: `${fixed(before(observer))} J`,
                color: "var(--color-amber)",
                guideKey: "before",
              },
              {
                label: t("after"),
                value: `${fixed(after(observer))} J`,
                color: "var(--color-cyan)",
                guideKey: "after",
              },
              {
                label: t("gain"),
                value: `${fixed(after(observer) - before(observer))} J`,
                color: "var(--color-magenta)",
                guideKey: "gain",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("observer")}
            guideKey="observer"
            value={observer}
            min={0}
            max={OBSERVER_MAX}
            step={1}
            onChange={setObserver}
            display={`${observer} m/s`}
          />
          <SceneSlider
            label={t("train")}
            guideKey="train"
            value={train}
            min={0}
            max={TRAIN_MAX}
            step={1}
            onChange={setTrain}
            display={`${train} m/s`}
          />
          <SceneSlider
            label={t("thrown")}
            guideKey="thrown"
            value={thrown}
            min={-THROW_MAX}
            max={THROW_MAX}
            step={1}
            onChange={setThrown}
            display={`${thrown} m/s`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button active={observer === 0} aria-pressed={observer === 0} onClick={() => setObserver(0)}>
              {t("onPlatform")}
            </Button>
            <Button
              active={observer === train}
              aria-pressed={observer === train}
              onClick={() => setObserver(train)}
            >
              {t("onTrain")}
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
