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
  type PlotRect,
  type PlotView,
} from "@/components/physics/kinetic-energy-plot";
import { kineticEnergy } from "@/lib/physics/energy";
import {
  DRY_BRAKING,
  WET_BRAKING,
  brakingDistance,
  kmhToMs,
  reactionDistance,
} from "@/lib/physics/kinetic-energy";

const SPEED_MIN = 40;
const SPEED_MAX = 120;
/** Tops of the fixed axes, above the largest values the sliders allow. */
const ENERGY_MAX = 1450; // kJ
const DISTANCE_MAX = 230; // m
/** Below this width the two graphs are stacked instead of side by side. */
const STACK_BELOW = 520;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Kinetic energy and stopping distance of a car against its speed. The
 * reaction part of the distance is a straight line, the braking part follows
 * the square, like the energy. Half the chosen speed is marked to compare.
 */
export function KineticEnergyStoppingScene() {
  const t = useTranslations("scenes.kineticEnergyStopping");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 430,
    // Room for both graphs when they are stacked on a phone.
    minHeight: 430,
    initialWidth: 640,
    fullView: "fill",
  });
  const [speed, setSpeed] = useState(100);
  const [mass, setMass] = useState(1500);
  const [reaction, setReaction] = useState(0.7);
  const [wet, setWet] = useState(false);

  const deceleration = wet ? WET_BRAKING : DRY_BRAKING;
  const energyAt = (kmh: number) => kineticEnergy(mass, kmhToMs(kmh)) / 1000;
  const reactionAt = (kmh: number) => reactionDistance(kmhToMs(kmh), reaction);
  const brakingAt = (kmh: number) => brakingDistance(kmhToMs(kmh), deceleration);
  const totalAt = (kmh: number) => reactionAt(kmh) + brakingAt(kmh);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout ---- the road on top, then the two graphs.
  const stacked = width < STACK_BELOW * scale;
  const barH = u(12);
  const barY = [u(36), u(60)] as const;
  const road = { left: u(78), right: width - u(48), bottom: u(80) };
  const roadX = (m: number) => road.left + (m / DISTANCE_MAX) * (road.right - road.left);
  const titleRow = u(20);
  const markRow = u(18);
  const tickRow = u(24);
  const bandH = (height - road.bottom) / (stacked ? 2 : 1);
  const gap = u(60);
  const colW = stacked ? width - u(64) : (width - u(64) - gap) / 2;
  const rect = (index: 0 | 1): PlotRect => {
    const left = u(44) + (stacked ? 0 : index * (colW + gap));
    const top = road.bottom + (stacked ? index * bandH : 0);
    return { left, right: left + colW, top: top + titleRow + markRow, bottom: top + bandH - tickRow };
  };
  const view = (index: 0 | 1, max: number): PlotView => {
    const r = rect(index);
    return {
      rect: r,
      bounds: { width, height },
      toX: (kmh) => r.left + (kmh / SPEED_MAX) * (r.right - r.left),
      toY: (y) => r.bottom - (y / max) * (r.bottom - r.top),
    };
  };
  const energyView = view(0, ENERGY_MAX);
  const distanceView = view(1, DISTANCE_MAX);
  const inside = ({ rect: r }: PlotView, x: number, y: number) =>
    x >= r.left && x <= r.right && y >= r.top - u(9) && y <= r.bottom;
  const speedAt = ({ rect: r }: PlotView, x: number) =>
    ((x - r.left) / (r.right - r.left)) * SPEED_MAX;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(energyView, x, y)) {
      return Math.abs(x - energyView.toX(speed)) <= u(6) ? "speed" : "energy";
    }
    if (inside(distanceView, x, y)) {
      const kmh = speedAt(distanceView, x);
      if (Math.abs(y - distanceView.toY(totalAt(kmh))) <= u(7)) return "total";
      if (y > distanceView.toY(reactionAt(kmh))) return "reaction";
      return y > distanceView.toY(totalAt(kmh)) ? "braking" : "total";
    }
    const row = barY.findIndex((top) => y >= top - u(6) && y <= top + barH + u(6));
    if (row >= 0 && x >= road.left) {
      const kmh = row === 0 ? speed : speed / 2;
      if (x <= roadX(reactionAt(kmh))) return "reaction";
      return x <= roadX(totalAt(kmh)) ? "braking" : "total";
    }
    return null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const marks = [
      ["v", speed],
      ["v/2", speed / 2],
    ] as const;
    // A control stands for the curve it changes.
    const focus =
      activeKey === "mass"
        ? "energy"
        : activeKey === "reactionTime"
          ? "reaction"
          : activeKey === "grip"
            ? "braking"
            : activeKey;
    const dim = (keys: readonly string[]) =>
      focus !== null &&
      ["energy", "reaction", "braking", "total"].includes(focus) &&
      !keys.includes(focus)
        ? 0.35
        : 1;

    // ---- The road: how far the car gets, at full and at half speed ----
    drawLabel(ctx, t("roadTitle"), u(10), u(14), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    marks.forEach(([, kmh], row) => {
      const top = barY[row]!;
      const x0 = roadX(0);
      const x1 = roadX(reactionAt(kmh));
      const x2 = roadX(totalAt(kmh));
      ctx.fillStyle = hexToRgba(tokens.amber, dim(["reaction", "total"]));
      ctx.fillRect(x0, top, x1 - x0, barH);
      ctx.fillStyle = hexToRgba(tokens.red, dim(["braking", "total"]));
      ctx.fillRect(x1, top, x2 - x1, barH);
      ctx.fillStyle = tokens.textBright;
      ctx.fillRect(x2, top - u(3), u(2), barH + u(6));
      drawLabel(ctx, `${kmh} km/h`, road.left - u(8), top + barH / 2, {
        bounds,
        color: tokens.textLabel,
        font: tokens.fontHudSmall,
        align: "right",
      });
      drawLabel(ctx, `${totalAt(kmh).toFixed(0)} m`, x2 + u(8), top + barH / 2, {
        bounds,
        color: tokens.textBright,
        font: tokens.fontHudSmall,
      });
    });

    // ---- The two graphs ----
    const xTicks = [0, 40, 80, 120];
    const frame = { xTicks, xUnit: "km/h", yFormat: String } as const;
    drawPlotFrame(ctx, tokens, energyView, {
      ...frame,
      title: t("energyAxis"),
      titleY: energyView.rect.top - markRow - titleRow / 2,
      yTicks: [0, 500, 1000],
    });
    drawPlotFrame(ctx, tokens, distanceView, {
      ...frame,
      title: t("distanceAxis"),
      titleY: distanceView.rect.top - markRow - titleRow / 2,
      yTicks: [0, 50, 100, 150, 200],
    });

    // Bands under the two distance lines
    const band = (lower: (kmh: number) => number, upper: (kmh: number) => number, fill: string) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const kmh = (i / 60) * SPEED_MAX;
        ctx.lineTo(distanceView.toX(kmh), distanceView.toY(upper(kmh)));
      }
      for (let i = 60; i >= 0; i--) {
        const kmh = (i / 60) * SPEED_MAX;
        ctx.lineTo(distanceView.toX(kmh), distanceView.toY(lower(kmh)));
      }
      ctx.closePath();
      ctx.fill();
    };
    band(() => 0, reactionAt, hexToRgba(tokens.amber, 0.28 * dim(["reaction", "total"])));
    band(reactionAt, totalAt, hexToRgba(tokens.red, 0.24 * dim(["braking", "total"])));

    const weight = (...keys: string[]) => u(focus !== null && keys.includes(focus) ? 3 : 2);
    drawCurve(ctx, energyView, energyAt, 0, SPEED_MAX, hexToRgba(tokens.cyan, dim(["energy"])), weight("energy"));
    drawCurve(ctx, distanceView, reactionAt, 0, SPEED_MAX, hexToRgba(tokens.amber, dim(["reaction", "total"])), weight("reaction"));
    drawCurve(ctx, distanceView, totalAt, 0, SPEED_MAX, hexToRgba(tokens.red, dim(["braking", "total"])), weight("total", "braking"));

    // The chosen speed and half of it, on both graphs
    const marksOn = activeKey === "speed";
    for (const [v, f, colors] of [
      [energyView, [energyAt], [tokens.cyan]],
      [distanceView, [reactionAt, totalAt], [tokens.amber, tokens.red]],
    ] as const) {
      for (const [name, kmh] of marks) {
        const x = v.toX(kmh);
        ctx.strokeStyle = marksOn ? tokens.cyan : tokens.textBright;
        ctx.lineWidth = u(marksOn ? 2 : 1);
        ctx.setLineDash([u(3), u(3)]);
        ctx.beginPath();
        ctx.moveTo(x, v.rect.top - u(3));
        ctx.lineTo(x, v.rect.bottom);
        ctx.stroke();
        ctx.setLineDash([]);
        f.forEach((fn, i) => drawDot(ctx, x, v.toY(fn(kmh)), u(4), colors[i]!));
        drawLabel(ctx, name, x, v.rect.top - markRow / 2 - u(1), {
          bounds,
          color: marksOn ? tokens.cyan : tokens.textBright,
          font: tokens.fontHudSmall,
          align: "center",
        });
      }
    }

    // Measurement at the pointer
    if (pointer) {
      if (inside(energyView, pointer.x, pointer.y)) {
        const kmh = speedAt(energyView, pointer.x);
        drawMeasurement(ctx, tokens, energyView, {
          x: kmh,
          y: energyAt(kmh),
          xText: `${kmh.toFixed(0)} km/h`,
          yText: energyAt(kmh).toFixed(0),
          color: tokens.cyan,
        });
      } else if (inside(distanceView, pointer.x, pointer.y)) {
        const kmh = speedAt(distanceView, pointer.x);
        const onReaction = activeKey === "reaction";
        const y = onReaction ? reactionAt(kmh) : totalAt(kmh);
        drawMeasurement(ctx, tokens, distanceView, {
          x: kmh,
          y,
          xText: `${kmh.toFixed(0)} km/h`,
          yText: y.toFixed(0),
          color: onReaction ? tokens.amber : tokens.red,
        });
      }
    }
  });

  const pair = (f: (kmh: number) => number, unit: string) =>
    `${f(speed).toFixed(0)} ${unit} (v/2: ${f(speed / 2).toFixed(0)} ${unit})`;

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
                label: t("energy"),
                value: pair(energyAt, "kJ"),
                color: "var(--color-cyan)",
                guideKey: "energy",
              },
              {
                label: t("reaction"),
                value: pair(reactionAt, "m"),
                color: "var(--color-amber)",
                guideKey: "reaction",
              },
              {
                label: t("braking"),
                value: pair(brakingAt, "m"),
                color: "var(--color-red)",
                guideKey: "braking",
              },
              { label: t("total"), value: pair(totalAt, "m"), guideKey: "total" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={speed}
            min={SPEED_MIN}
            max={SPEED_MAX}
            step={10}
            onChange={setSpeed}
            display={`${speed} km/h`}
          />
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={mass}
            min={1000}
            max={2500}
            step={100}
            onChange={setMass}
            display={`${mass} kg`}
          />
          <SceneSlider
            label={t("reactionTime")}
            guideKey="reactionTime"
            value={reaction}
            min={0.5}
            max={1.5}
            step={0.1}
            onChange={setReaction}
            display={`${reaction.toFixed(1)} s`}
          />
          <LinkedRow guideKey="grip">
            <Button active={!wet} aria-pressed={!wet} onClick={() => setWet(false)}>
              {t("dry")}
            </Button>
            <Button active={wet} aria-pressed={wet} onClick={() => setWet(true)}>
              {t("wet")}
            </Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
