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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  idealIlluminance,
  lampIlluminance,
  shortfall,
  type LampSetup,
} from "@/lib/physics/inverse-square";

/** Luminous intensity of the lamp, cd: 1/r² then gives 100 lux at 1 m. */
const INTENSITY = 100;
/** Both axes are logarithmic. Distance 0.1 to 100 m, light 10⁻³ to 10⁴ lux. */
const X_MIN = -1;
const X_MAX = 2;
const Y_MIN = -3;
const Y_MAX = 4;
/** Haze settings, m; null is clear air. */
const HAZE = [null, 100, 50, 20, 10, 5] as const;
/** The rule of thumb: 1/r² is good to 1% beyond five lamp widths. */
const WIDTHS = 5;

const SUPERSCRIPT: Record<string, string> = {
  "-3": "10⁻³", "-2": "10⁻²", "-1": "0.1", "0": "1", "1": "10", "2": "100", "3": "10³", "4": "10⁴",
};

/** Slider position (a power of ten) to a distance with two significant figures. */
const toDistance = (p: number) => Number(Math.pow(10, p).toPrecision(2));
const formatDistance = (r: number) => `${r.toFixed(r < 1 ? 2 : r < 10 ? 1 : 0)} m`;
const formatLux = (e: number) => {
  if (e < 0.001) return "< 0.001 lx";
  return `${e >= 100 ? e.toFixed(0) : Number(e.toPrecision(3))} lx`;
};

/**
 * Light from a round, evenly glowing lamp on a card, against distance, beside
 * the ideal 1/r² line. Near the lamp its width spoils the law, far away haze
 * does.
 */
export function InverseSquareLimitsScene() {
  const t = useTranslations("scenes.inverseSquareLimits");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 380,
    minHeight: 320,
    initialWidth: 640,
    fullView: "fill",
  });
  const [position, setPosition] = useState(-0.3);
  const [lampWidth, setLampWidth] = useState(1);
  const [hazeIndex, setHazeIndex] = useState(0);
  const haze = HAZE[hazeIndex] ?? null;
  const r = toDistance(position);
  const lamp: LampSetup = { intensity: INTENSITY, radius: lampWidth / 2, hazeLength: haze };

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout ----
  const titleRow = u(24);
  const keyRow = u(22);
  const tickRow = u(24);
  const plot = {
    left: u(48),
    right: width - u(24),
    top: titleRow + keyRow + u(6),
    bottom: height - tickRow,
  };
  const plotW = plot.right - plot.left;
  const plotH = plot.bottom - plot.top;
  const toX = (d: number) => plot.left + ((Math.log10(d) - X_MIN) / (X_MAX - X_MIN)) * plotW;
  const toR = (px: number) => Math.pow(10, X_MIN + ((px - plot.left) / plotW) * (X_MAX - X_MIN));
  /** Height of a value; far below the axis is kept finite for the clip. */
  const toY = (lux: number) =>
    plot.bottom - ((Math.log10(Math.max(lux, 1e-30)) - Y_MIN) / (Y_MAX - Y_MIN)) * plotH;
  const inPlot = (px: number, py: number) =>
    px >= plot.left && px <= plot.right && py >= plot.top && py <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (!inPlot(px, py)) return null;
    const reach = u(9);
    const yReal = toY(lampIlluminance(r, lamp));
    if (Math.hypot(px - toX(r), py - yReal) <= reach) return "distance";
    const at = toR(px);
    if (Math.abs(py - toY(lampIlluminance(at, lamp))) <= reach) return "real";
    if (Math.abs(py - toY(idealIlluminance(at, INTENSITY))) <= reach) return "ideal";
    if (Math.abs(px - toX(WIDTHS * lampWidth)) <= u(6)) return "width";
    if (haze !== null && Math.abs(px - toX(haze)) <= u(6)) return "haze";
    return null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;

    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    ctx.beginPath();
    for (let p = Y_MIN + 1; p <= Y_MAX; p++) {
      ctx.moveTo(plot.left, toY(Math.pow(10, p)));
      ctx.lineTo(plot.right, toY(Math.pow(10, p)));
    }
    for (let p = X_MIN + 1; p <= X_MAX; p++) {
      ctx.moveTo(toX(Math.pow(10, p)), plot.top);
      ctx.lineTo(toX(Math.pow(10, p)), plot.bottom);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, plot.bottom);
    ctx.lineTo(plot.right, plot.bottom);
    ctx.stroke();
    for (let p = Y_MIN; p <= Y_MAX; p++) {
      drawLabel(ctx, SUPERSCRIPT[p]!, plot.left - u(6), toY(Math.pow(10, p)), {
        ...small,
        align: "right",
      });
    }
    for (let p = X_MIN; p <= X_MAX; p++) {
      const text = String(Math.pow(10, p));
      drawLabel(ctx, p === X_MAX ? `${text} m` : text, toX(Math.pow(10, p)), plot.bottom + tickRow * 0.6, {
        ...small,
        align: "center",
      });
    }

    // Where each limit sets in
    const mark = (d: number, on: boolean, color: string) => {
      ctx.strokeStyle = on ? color : hexToRgba(color, 0.8);
      ctx.lineWidth = u(on ? 2.5 : 1.25);
      ctx.setLineDash([u(5), u(4)]);
      ctx.beginPath();
      ctx.moveTo(toX(d), plot.top);
      ctx.lineTo(toX(d), plot.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
    };
    const widthAt = WIDTHS * lampWidth;
    mark(widthAt, activeKey === "width", tokens.cyan);
    if (haze !== null) mark(haze, activeKey === "haze", tokens.magenta);

    // Curves
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top - u(2), plotW, plotH + u(2));
    ctx.clip();
    const curve = (value: (d: number) => number) => {
      ctx.beginPath();
      for (let i = 0; i <= 200; i++) {
        const x = plot.left + (i / 200) * plotW;
        const y = toY(value(toR(x)));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };
    ctx.strokeStyle = hexToRgba(tokens.textBright, activeKey === "real" ? 0.35 : 1);
    ctx.lineWidth = u(activeKey === "ideal" ? 2.5 : 1.25);
    ctx.setLineDash([u(2), u(3)]);
    curve((d) => idealIlluminance(d, INTENSITY));
    ctx.setLineDash([]);
    ctx.strokeStyle = hexToRgba(tokens.amber, activeKey === "ideal" ? 0.35 : 1);
    ctx.lineWidth = u(activeKey === "real" ? 3 : 2);
    curve((d) => lampIlluminance(d, lamp));

    // The card at distance r: the gap is the missing light
    const yIdeal = toY(idealIlluminance(r, INTENSITY));
    const yReal = toY(lampIlluminance(r, lamp));
    ctx.strokeStyle = tokens.red;
    ctx.lineWidth = u(activeKey === "missing" ? 4 : 2);
    ctx.beginPath();
    ctx.moveTo(toX(r), yIdeal);
    ctx.lineTo(toX(r), yReal);
    ctx.stroke();
    ctx.restore();
    if (yReal <= plot.bottom) {
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(toX(r), yReal, u(activeKey === "distance" ? 7 : 5), 0, Math.PI * 2);
      ctx.fill();
    }

    // Names of the two marks, in the empty corner above the curves
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
    drawLabel(ctx, t("widthMark"), toX(widthAt) + u(4), plot.top + u(8), {
      ...plate,
      color: tokens.cyan,
      direction: "inherit",
    });
    if (haze !== null) {
      drawLabel(ctx, t("hazeMark"), toX(haze) + u(4), plot.top + u(27), {
        ...plate,
        color: tokens.magenta,
        direction: "inherit",
      });
    }

    // Measurement at the pointer
    if (pointer && (activeKey === "real" || activeKey === "ideal") && inPlot(pointer.x, pointer.y)) {
      const at = toR(pointer.x);
      const lux = activeKey === "real" ? lampIlluminance(at, lamp) : idealIlluminance(at, INTENSITY);
      const y = toY(lux);
      const color = activeKey === "real" ? tokens.amber : tokens.textBright;
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(plot.left, y);
      ctx.lineTo(pointer.x, y);
      ctx.lineTo(pointer.x, plot.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, formatLux(lux), plot.left + u(3), Math.max(y, plot.top + u(8)), { ...plate, color });
      drawLabel(ctx, formatDistance(at), pointer.x, plot.bottom + tickRow * 0.6, {
        ...plate,
        color: tokens.textBright,
        align: "center",
      });
    }

    // Title and key
    drawLabel(ctx, t("axis"), u(8), titleRow / 2 + u(2), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    const keyY = titleRow + keyRow / 2;
    let x = u(8);
    for (const [text, color, dashed] of [
      ["1/r²", tokens.textBright, true],
      [t("thisLamp"), tokens.amber, false],
    ] as const) {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(dashed ? 1.5 : 2.5);
      ctx.setLineDash(dashed ? [u(2), u(3)] : []);
      ctx.beginPath();
      ctx.moveTo(x, keyY);
      ctx.lineTo(x + u(18), keyY);
      ctx.stroke();
      ctx.setLineDash([]);
      const box = drawLabel(ctx, text, x + u(24), keyY, {
        bounds,
        color,
        font: tokens.fontHud,
        direction: dashed ? "ltr" : "inherit",
      });
      x = box.x + box.width + u(20);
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
                label: t("ideal"),
                value: formatLux(idealIlluminance(r, INTENSITY)),
                guideKey: "ideal",
              },
              {
                label: t("real"),
                value: formatLux(lampIlluminance(r, lamp)),
                color: "var(--color-amber)",
                guideKey: "real",
              },
              {
                label: t("missing"),
                value: `${(shortfall(r, lamp) * 100).toFixed(1)}%`,
                color: "var(--color-red)",
                guideKey: "missing",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("distance")}
            guideKey="distance"
            value={position}
            min={X_MIN}
            max={X_MAX}
            step={0.01}
            onChange={setPosition}
            display={formatDistance(r)}
          />
          <SceneSlider
            label={t("width")}
            guideKey="width"
            value={lampWidth}
            min={0.1}
            max={2}
            step={0.1}
            onChange={setLampWidth}
            display={`${lampWidth.toFixed(1)} m`}
          />
          <SceneSlider
            label={t("haze")}
            guideKey="haze"
            value={hazeIndex}
            min={0}
            max={HAZE.length - 1}
            step={1}
            onChange={setHazeIndex}
            display={haze === null ? t("clear") : `${haze} m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
