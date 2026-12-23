"use client";

import { useRef, useState } from "react";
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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { CD, finalHeight, flaskAt, gammaFromHeights, ventedTemperature } from "@/lib/physics/thermodynamics/clement-desormes";
import { DIATOMIC, MONATOMIC } from "@/lib/physics/thermodynamics/processes";

/** γ of the gases to choose from; carbon dioxide at 20 °C. */
const GASES = { helium: MONATOMIC.gamma, air: DIATOMIC.gamma, carbonDioxide: 1.292 } as const;
type Gas = keyof typeof GASES;
const GAS_KEYS = Object.keys(GASES) as Gas[];

const H_MAX = 40;
const OPEN_MAX = 10;
const TIME_TICKS = [0, 20, 40, 60];
/** Scene seconds per real second: fast while the gas warms, slow while it rushes out. */
const RATE = { warm: 8, vent: 0.25 } as const;
const isVenting = (time: number) => time >= CD.wait - 0.2 && time < CD.wait + CD.vent;

/**
 * The Clément–Desormes experiment. Gas in a flask, a little above air
 * pressure, is let out for a moment; what stays has cooled, and warms up again
 * behind a closed valve. The two heights on the water gauge give γ.
 */
export function ClementDesormesScene() {
  const t = useTranslations("scenes.clementDesormes");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 420,
    minHeight: 400,
    fullView: "fill",
  });
  const [gas, setGas] = useState<Gas>("air");
  const [h1, setH1] = useState(20);
  const [open, setOpen] = useState(0.2);
  const [slow, setSlow] = useState(false);
  const gamma = GASES[gas];
  const h2 = finalHeight(h1, gamma, open);

  // ---- Layout: side by side, or the flask above the graph when narrow ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(560);
  const rig = wide ? { x: 0, y: 0, w: width * 0.42, h: height } : { x: 0, y: 0, w: width, h: height * 0.45 };
  const plot = wide
    ? { left: rig.w + u(40), right: width - u(14), top: u(30), bottom: height - u(42) }
    : { left: u(40), right: width - u(14), top: rig.h + u(26), bottom: height - u(42) };
  const radius = Math.min(rig.w * 0.19, rig.h * 0.3);
  const neckW = Math.max(u(14), radius * 0.28);
  // Room on the left for the words beside the valve.
  const flask = {
    x: rig.x + Math.max(rig.w * 0.3, neckW / 2 + u(76)),
    y: rig.y + rig.h * (wide ? 0.55 : 0.62),
  };
  const neckTop = flask.y - radius - u(28);
  const valveY = flask.y - radius - u(18);
  // The gauge: a U of water, its two levels h apart.
  const armL = rig.x + rig.w * 0.68;
  const armR = rig.x + rig.w * 0.84;
  const tubeW = Math.max(u(9), radius * 0.16);
  const gauge = { top: neckTop, bottom: Math.min(flask.y + radius, rig.h - u(14)) };
  const bend = (armR - armL) / 2;
  const straight = { top: gauge.top, bottom: gauge.bottom - bend - tubeW / 2 };
  const mid = (straight.top + straight.bottom) / 2;
  const perCm = ((straight.bottom - straight.top) * 0.9) / H_MAX;

  const top = Math.max(10, h1 * 1.2);
  const step = top > 30 ? 10 : top > 12 ? 5 : 2;
  const toX = (time: number) => plot.left + (time / CD.end) * (plot.right - plot.left);
  const toTime = (x: number) => ((x - plot.left) / (plot.right - plot.left)) * CD.end;
  const toY = (h: number) => plot.bottom - (h / top) * (plot.bottom - plot.top);
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) return toTime(x) < CD.wait + open ? "h1" : "h2";
    if (x > armL - u(14) && x < armR + u(26) && y > gauge.top - u(8) && y < gauge.bottom + u(6)) return "height";
    if (Math.hypot(x - flask.x, y - flask.y) < radius) return "temperature";
    if (Math.abs(x - flask.x) < u(24) && y >= neckTop - u(14) && y < flask.y - radius) return "open";
    return null;
  });

  const draw = (time: number) => {
    setSlow(isVenting(time));
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const now = flaskAt(time, h1, gamma, open);
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const glass = tokens.textDim;

    // ---- Flask ----
    const half = Math.asin(neckW / 2 / radius);
    const shoulder = flask.y - radius * Math.cos(half);
    const outline = () => {
      ctx.beginPath();
      ctx.moveTo(flask.x + neckW / 2, neckTop);
      ctx.lineTo(flask.x + neckW / 2, shoulder);
      ctx.arc(flask.x, flask.y, radius, -Math.PI / 2 + half, 1.5 * Math.PI - half);
      ctx.lineTo(flask.x - neckW / 2, neckTop);
    };
    // Colder gas is drawn in a stronger tint; the scale is the coldest it gets.
    const coldest = CD.room - ventedTemperature(H_MAX, MONATOMIC.gamma);
    const cold = (CD.room - now.temperature) / coldest;
    outline();
    ctx.fillStyle = hexToRgba(tokens.amber, 0.12 * (1 - cold));
    ctx.fill();
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.08 + 0.6 * Math.max(0, cold));
    ctx.fill();
    ctx.strokeStyle = on("temperature") || on("gas") ? tokens.cyan : glass;
    ctx.lineWidth = u(on("temperature") || on("gas") ? 3 : 2);
    ctx.stroke();

    // ---- Tube from the flask to the gauge, then the gauge ----
    const pipeY = gauge.top - u(2);
    const level = { left: mid + (now.height / 2) * perCm, right: mid - (now.height / 2) * perCm };
    const uShape = (from: number, to: number) => {
      ctx.beginPath();
      ctx.moveTo(armL, from);
      ctx.lineTo(armL, straight.bottom);
      ctx.arc((armL + armR) / 2, straight.bottom, bend, Math.PI, 0, true);
      ctx.lineTo(armR, to);
      ctx.stroke();
    };
    ctx.lineCap = "butt";
    ctx.strokeStyle = on("height") ? tokens.cyan : glass;
    ctx.lineWidth = tubeW + u(3);
    uShape(pipeY - tubeW / 2 - u(1.5), gauge.top - u(6));
    ctx.strokeStyle = tokens.bg;
    ctx.lineWidth = tubeW;
    uShape(pipeY - tubeW / 2, gauge.top - u(7));
    ctx.strokeStyle = tokens.blue;
    uShape(level.left, level.right);
    // The pipe leaves the shoulder of the flask, below the valve.
    const from = { x: flask.x + radius * 0.62, y: flask.y - radius * 0.785 };
    const pipe = () => {
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(from.x, pipeY);
      ctx.lineTo(armL + tubeW / 2, pipeY);
      ctx.stroke();
    };
    const pipeW = Math.max(u(5), tubeW * 0.6);
    ctx.strokeStyle = glass;
    ctx.lineWidth = pipeW + u(3);
    pipe();
    ctx.strokeStyle = tokens.bg;
    ctx.lineWidth = pipeW;
    pipe();
    // The two levels and the height between them.
    if (Math.abs(now.height) * perCm > u(3)) {
      const hx = armR + tubeW / 2 + u(8);
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      line(armL + tubeW / 2 + u(3), level.left, hx, level.left);
      ctx.setLineDash([]);
      ctx.strokeStyle = on("height") ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(on("height") ? 2 : 1.25);
      line(hx, level.left, hx, level.right);
      line(hx - u(3), level.right, hx + u(3), level.right);
      line(hx - u(3), level.left, hx + u(3), level.left);
      drawLabel(ctx, "h", hx + u(7), mid, { ...small, font: tokens.fontLabel, color: tokens.textBright });
    }

    // ---- Valve ----
    ctx.strokeStyle = on("open") ? tokens.cyan : now.valveOpen ? tokens.mint : tokens.amber;
    ctx.lineWidth = u(4);
    if (now.valveOpen) line(flask.x, valveY - u(8), flask.x, valveY + u(8));
    else line(flask.x - neckW / 2 - u(4), valveY, flask.x + neckW / 2 + u(4), valveY);
    drawLabel(ctx, t(now.valveOpen ? "valveOpen" : "valveShut"), flask.x - neckW / 2 - u(10), valveY, {
      ...prose,
      color: now.valveOpen ? tokens.mint : tokens.amber,
      align: "right",
    });
    if (now.valveOpen && now.height > 0) {
      for (const dx of [-0.8, 0, 0.8]) {
        drawArrow(
          ctx,
          flask.x + dx * u(6),
          neckTop - u(1),
          flask.x + dx * u(16),
          neckTop - u(14),
          tokens.mint,
          u(1.5),
          u(5),
        );
      }
    }

    // ---- Graph ----
    ctx.lineWidth = 1;
    for (let h = 0; h <= top; h += step) {
      ctx.strokeStyle = tokens.grid;
      line(plot.left, toY(h), plot.right, toY(h));
      drawLabel(ctx, String(h), plot.left - u(6), toY(h), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    for (const s of TIME_TICKS) {
      line(toX(s), plot.bottom, toX(s), plot.bottom + u(4));
      drawLabel(ctx, String(s), toX(s), plot.bottom + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, t("heightAxis"), (plot.left + plot.right) / 2, plot.top - u(14), { ...prose, align: "center" });
    drawLabel(ctx, t("timeAxis"), (plot.left + plot.right) / 2, plot.bottom + u(31), { ...prose, align: "center" });

    // The time the valve is open, and the two heights that give γ.
    ctx.fillStyle = hexToRgba(tokens.mint, on("open") ? 0.35 : 0.15);
    ctx.fillRect(toX(CD.wait), plot.top, Math.max(u(1), toX(CD.wait + open) - toX(CD.wait)), plot.bottom - plot.top);
    const plate = { plate: tokens.bg, scale: tokens.scale } as const;
    for (const [key, value, name] of [
      ["h1", h1, "h₁"],
      ["h2", h2, "h₂"],
    ] as const) {
      const lit = on(key) || on("gamma");
      ctx.strokeStyle = lit ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(lit ? 2 : 1);
      ctx.setLineDash([u(5), u(4)]);
      line(plot.left, toY(value), plot.right, toY(value));
      ctx.setLineDash([]);
      drawLabel(ctx, name, plot.right, toY(value) - u(12), {
        ...small,
        ...plate,
        font: tokens.fontLabel,
        color: tokens.textBright,
        align: "right",
      });
    }

    const curve = (until: number, color: string, w: number) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(h1));
      // The corners of the curve, so that a short opening is never stepped over.
      const corners = [CD.wait, CD.wait + CD.vent, CD.wait + open];
      const grid = Array.from({ length: 131 }, (_, i) => i / 2);
      for (const s of [...corners, ...grid].sort((a, b) => a - b)) {
        if (s > until) break;
        ctx.lineTo(toX(s), toY(flaskAt(s, h1, gamma, open).height));
      }
      ctx.lineTo(toX(until), toY(flaskAt(until, h1, gamma, open).height));
      ctx.stroke();
    };
    curve(CD.end, hexToRgba(tokens.cyan, 0.3), u(2));
    curve(time, tokens.cyan, u(on("height") ? 3 : 2));
    const dot = { x: toX(time), y: toY(now.height) };
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(dot.x, dot.y, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (on("height") || on("temperature")) drawFocusRing(ctx, dot.x, dot.y, u(10), tokens.cyan, tokens.scale);

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const s = toTime(pointer.x);
      const value = flaskAt(s, h1, gamma, open).height;
      const y = toY(value);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, y, pointer.x, y);
      line(pointer.x, y, pointer.x, plot.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const box = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, value.toFixed(1), plot.left - u(2), y, { ...box, color: tokens.cyan, align: "right" });
      drawLabel(ctx, s.toFixed(0), pointer.x, plot.bottom + u(13), {
        ...box,
        color: tokens.textBright,
        align: "center",
      });
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: CD.end, rate: slow ? RATE.vent : RATE.warm });
  const shown = flaskAt(playback.time, h1, gamma, open);
  const { props: gasLink } = useFigureLinkTarget("gas", "scene");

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
          <SceneControls playback={playback} scrub scrubKey="time" note={t(slow ? "speedSlow" : "speed")} noteKey="time" />
          <SceneReadout
            items={[
              {
                label: t("height"),
                value: `${shown.height.toFixed(1)} cm`,
                color: "var(--color-cyan)",
                guideKey: "height",
              },
              { label: t("temperature"), value: `${(shown.temperature - 273.15).toFixed(1)} °C`, guideKey: "temperature" },
              { label: "h₁", value: `${h1.toFixed(0)} cm`, guideKey: "h1" },
              { label: "h₂", value: `${h2.toFixed(1)} cm`, guideKey: "h2" },
              {
                label: t("gamma"),
                value: gammaFromHeights(h1, h2).toFixed(2),
                color: "var(--color-mint)",
                guideKey: "gamma",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("start")}
            guideKey="h1"
            value={h1}
            min={5}
            max={H_MAX}
            step={1}
            onChange={setH1}
            display={`${h1} cm`}
          />
          <SceneSlider
            label={t("open")}
            guideKey="open"
            value={open}
            min={CD.vent}
            max={OPEN_MAX}
            step={0.1}
            onChange={setOpen}
            display={`${open.toFixed(1)} s`}
          />
          <div className="figure-link flex flex-wrap items-center gap-2" {...gasLink}>
            {GAS_KEYS.map((key) => (
              <Button key={key} active={gas === key} aria-pressed={gas === key} onClick={() => setGas(key)}>
                {t(`gases.${key}`)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
