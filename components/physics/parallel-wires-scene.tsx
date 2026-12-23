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
import { siText } from "@/lib/physics/ampere-unit";
import { magneticForcePerLength } from "@/lib/physics/electromagnetism/relativistic-magnetism";
import { G_STANDARD } from "@/lib/physics/fluids";
import { LinkedRow, drawingAndGraph, inPanel } from "./ampere-figure-kit";

/** Distance slider and axis, as powers of ten of a metre: 2 cm to 2 m. */
const LOG_D = { min: -1.7, max: 0.3 };
/** Force axis, as powers of ten of a newton per metre. */
const LOG_F = { min: -8, max: -0.6 };
const FORCE_TICKS = [-7, -6, -5, -4, -3, -2, -1] as const;
const MAX_CURRENT = 100;
/** Settings to jump to: current in each wire (A) and log of the distance. */
const PRESETS = [
  ["definition", 1, 0],
  ["strong", 100, -1],
] as const;

const lengthText = (m: number) => (m < 0.995 ? `${Number((m * 100).toPrecision(3))} cm` : `${m.toFixed(2)} m`);

/**
 * Two long parallel wires pull together or push apart. The force on each
 * metre, 2 × 10⁻⁷ N for one ampere in each at one metre, was the definition
 * of the ampere from 1948 to 2019.
 */
export function ParallelWiresScene() {
  const t = useTranslations("scenes.parallelWires");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 420,
    minHeight: 400,
    initialWidth: 640,
    fullView: "fill",
  });
  const [current, setCurrent] = useState(1);
  const [logD, setLogD] = useState(0);
  const [same, setSame] = useState(true);

  const d = 10 ** logD;
  const force = magneticForcePerLength(current, current, d);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const { drawing, graph } = drawingAndGraph(width, height, tokens.scale, { across: 0.44, down: 0.46 });
  // The gap follows the logarithm of the distance, as the axis does: at 2 cm
  // there is still room for the arrows between the wires.
  const room = Math.min(drawing.w, u(420));
  const gap = room * (0.24 + (0.32 * (logD - LOG_D.min)) / (LOG_D.max - LOG_D.min));
  const mid = drawing.x + drawing.w / 2;
  const wires = [mid - gap / 2, mid + gap / 2] as const;
  const wireTop = drawing.y + u(28);
  const wireBottom = drawing.y + drawing.h - u(36);
  const plot = {
    left: graph.x + u(56),
    right: graph.x + graph.w - u(18),
    top: graph.y + u(26),
    bottom: graph.y + graph.h - u(40),
  };
  const toX = (l: number) => plot.left + ((l - LOG_D.min) / (LOG_D.max - LOG_D.min)) * (plot.right - plot.left);
  const toLog = (x: number) => LOG_D.min + ((x - plot.left) / (plot.right - plot.left)) * (LOG_D.max - LOG_D.min);
  const toY = (f: number) =>
    plot.bottom - ((Math.log10(f) - LOG_F.min) / (LOG_F.max - LOG_F.min)) * (plot.bottom - plot.top);
  const old = { x: toX(0), y: toY(2e-7) };
  const inPlot = (x: number, y: number) => x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) return Math.hypot(x - old.x, y - old.y) <= u(12) ? "definition" : "force";
    if (!inPanel(drawing, x, y)) return null;
    if (y > wireBottom) return "distance";
    return wires.some((w) => Math.abs(x - w) <= u(8)) ? "current" : "force";
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- The wires and their currents ----
    const span = wireBottom - wireTop;
    wires.forEach((x, i) => {
      const up = i === 0 || same;
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(3);
      line(x, wireTop, x, wireBottom);
      for (const f of [0.16, 0.88]) {
        const y = wireTop + span * f;
        const half = u(9) * (up ? 1 : -1);
        drawArrow(ctx, x, y + half, x, y - half, tokens.magenta, u(on("current") || on("direction") ? 4 : 3), u(10));
      }
      drawLabel(ctx, i === 0 ? "I₁" : "I₂", x, wireTop - u(12), {
        bounds,
        color: tokens.magenta,
        font: tokens.fontHudLarge,
        align: "center",
      });
    });

    // ---- The force on each wire ----
    const reach = same ? Math.min(u(30), gap * 0.4) : u(30);
    for (const f of [0.36, 0.52, 0.68]) {
      const y = wireTop + span * f;
      wires.forEach((x, i) => {
        const inward = i === 0 ? 1 : -1;
        const sign = same ? inward : -inward;
        drawArrow(ctx, x + sign * u(3), y, x + sign * reach, y, tokens.amber, u(on("force") ? 3 : 2), u(7));
      });
    }

    // ---- The distance ----
    const dy = wireBottom + u(12);
    ctx.strokeStyle = on("distance") ? tokens.cyan : tokens.axes;
    ctx.lineWidth = u(on("distance") ? 2 : 1);
    line(wires[0], dy, wires[1], dy);
    for (const x of wires) line(x, dy - u(4), x, dy + u(4));
    drawLabel(ctx, `d = ${lengthText(d)}`, mid, dy + u(13), {
      ...small,
      color: on("distance") ? tokens.cyan : tokens.textLabel,
      align: "center",
    });

    // ---- Graph, both axes in powers of ten ----
    ctx.lineWidth = 1;
    const decade = (plot.bottom - plot.top) / (LOG_F.max - LOG_F.min);
    FORCE_TICKS.forEach((l, i) => {
      ctx.strokeStyle = tokens.grid;
      line(plot.left, toY(10 ** l), plot.right, toY(10 ** l));
      if (decade < u(13.5) && i % 2 === 1) return;
      drawLabel(ctx, siText(10 ** l, "N"), plot.left - u(6), toY(10 ** l), { ...small, align: "right" });
    });
    for (const m of [0.05, 0.1, 0.2, 0.5, 1]) {
      ctx.strokeStyle = tokens.grid;
      line(toX(Math.log10(m)), plot.top, toX(Math.log10(m)), plot.bottom);
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    for (const [m, name] of [
      [0.02, "2 cm"],
      [0.1, "10 cm"],
      [1, "1 m"],
    ] as const) {
      const x = toX(Math.max(LOG_D.min, Math.log10(m)));
      line(x, plot.bottom, x, plot.bottom + u(4));
      drawLabel(ctx, name, x, plot.bottom + u(12), { ...small, align: "center" });
    }
    drawLabel(ctx, t("forceAxis"), graph.x + u(6), plot.top - u(14), prose);
    drawLabel(ctx, t("distanceAxis"), (plot.left + plot.right) / 2, plot.bottom + u(29), {
      ...prose,
      align: "center",
    });

    const drawForce = (amps: number, color: string, w: number) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      line(
        plot.left,
        toY(magneticForcePerLength(amps, amps, 10 ** LOG_D.min)),
        plot.right,
        toY(magneticForcePerLength(amps, amps, 10 ** LOG_D.max)),
      );
    };
    if (current !== 1) {
      ctx.setLineDash([u(4), u(4)]);
      drawForce(1, hexToRgba(tokens.amber, 0.5), u(1.25));
      ctx.setLineDash([]);
    }
    drawForce(current, tokens.amber, u(on("force") ? 3 : 2));

    // The point that defined the ampere
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(on("definition") ? 3 : 2);
    ctx.beginPath();
    ctx.arc(old.x, old.y, u(7), 0, Math.PI * 2);
    ctx.stroke();
    if (on("definition")) drawFocusRing(ctx, old.x, old.y, u(12), tokens.mint, tokens.scale);
    drawLabel(ctx, t("oldDefinition"), old.x - u(12), old.y + u(9), {
      ...prose,
      color: tokens.mint,
      align: "right",
      plate: tokens.bg,
      scale: tokens.scale,
    });

    const x = toX(logD);
    const y = toY(force);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(3), u(3)]);
    line(x, y, x, plot.bottom);
    line(plot.left, y, x, y);
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(x, y, u(4.5), 0, Math.PI * 2);
    ctx.fill();

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const at = 10 ** toLog(pointer.x);
      const value = magneticForcePerLength(current, current, at);
      const py = toY(value);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, py, pointer.x, py);
      line(pointer.x, py, pointer.x, plot.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, py, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, siText(value, "N"), plot.left - u(2), py, { ...plate, color: tokens.amber, align: "right" });
      drawLabel(ctx, lengthText(at), pointer.x, plot.bottom + u(12), {
        ...plate,
        color: tokens.textBright,
        align: "center",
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
                label: t("force"),
                value: siText(force, "N"),
                color: "var(--color-amber)",
                guideKey: "force",
              },
              { label: t("weight"), value: siText((force / G_STANDARD) * 1000, "g"), guideKey: "weight" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("current")}
            guideKey="current"
            value={current}
            min={1}
            max={MAX_CURRENT}
            step={1}
            onChange={setCurrent}
            display={`${current} A`}
          />
          <SceneSlider
            label={t("distance")}
            guideKey="distance"
            value={logD}
            min={LOG_D.min}
            max={LOG_D.max}
            step={0.01}
            onChange={(v) => setLogD(Number(v.toFixed(2)))}
            display={lengthText(d)}
          />
          <LinkedRow guideKey="direction">
            <Button active={same} aria-pressed={same} onClick={() => setSame(true)}>
              {t("same")}
            </Button>
            <Button active={!same} aria-pressed={!same} onClick={() => setSame(false)}>
              {t("opposite")}
            </Button>
          </LinkedRow>
          <LinkedRow guideKey="presets">
            {PRESETS.map(([key, amps, log]) => {
              const active = current === amps && logD === log;
              return (
                <Button
                  key={key}
                  active={active}
                  aria-pressed={active}
                  onClick={() => {
                    setCurrent(amps);
                    setLogD(log);
                  }}
                >
                  {t(`presets.${key}`)}
                </Button>
              );
            })}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
