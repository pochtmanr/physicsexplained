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
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ROAD_GRIP, type RoadSurface } from "@/lib/physics/bend-grip";
import { bankDesignSpeed, bankedCurve } from "@/lib/physics/circular-dynamics";

/** The bend of the challenge problem: 1000 kg on a radius of 120 m. */
const MASS = 1000;
const RADIUS = 120;
const BANK_MAX = 40; // degrees
const SPEED_MAX = 120; // km/h
/** Canvas width (at scale 1) from which the car and the graph fit in a row. */
const SIDE_BY_SIDE_WIDTH = 560;
const SURFACES: readonly RoadSurface[] = ["wet", "dry"];
/** Friction below this is shown as none, N. */
const NO_FRICTION = 30;

const kmh = (v: number) => v / 3.6;
const rad = (deg: number) => (deg * Math.PI) / 180;

/** Largest arrows any setting can ask for, kN: they fix the one force scale. */
const EXTREME = bankedCurve(MASS, kmh(SPEED_MAX), RADIUS, rad(BANK_MAX));
const DOWN_KN = EXTREME.weight / 1000;
const UP_KN = (EXTREME.normal * Math.cos(rad(BANK_MAX))) / 1000;
const IN_KN = EXTREME.net / 1000;

/** Distance from point (px, py) to the segment (x0, y0)–(x1, y1). */
function segmentDistance(px: number, py: number, x0: number, y0: number, x1: number, y1: number) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len2 = dx * dx + dy * dy || 1;
  const s = Math.min(1, Math.max(0, ((px - x0) * dx + (py - y0) * dy) / len2));
  return Math.hypot(px - (x0 + s * dx), py - (y0 + s * dy));
}

/**
 * FIG.04d — a car on a banked bend, seen from behind, with the centre of the
 * bend on the low side. Weight, normal force and friction are drawn to one
 * scale and add up to the horizontal m·v²/r. The graph gives the friction the
 * bend needs, as a share of the normal force, against speed: zero at the speed
 * the bank was built for.
 */
export function BankedCurveScene() {
  const t = useTranslations("scenes.bankedCurve");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.4 : 0.5,
    maxHeight: tall ? 520 : 350,
    minHeight: tall ? 450 : 290,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const stacked = width < u(SIDE_BY_SIDE_WIDTH);
  useEffect(() => setTall(stacked), [stacked]);

  const [bank, setBank] = useState(15);
  const [speed, setSpeed] = useState(90);
  const theta = rad(bank);
  const forces = bankedCurve(MASS, kmh(speed), RADIUS, theta);
  const design = 3.6 * bankDesignSpeed(RADIUS, theta);
  const gripAt = (v: number) => bankedCurve(MASS, kmh(v), RADIUS, theta).grip;

  // ---- The car ---- low side of the road towards the centre of the bend.
  const planW = stacked ? width : width * 0.48;
  const planH = stacked ? height * 0.56 : height;
  const car = { x: planW * 0.56, y: 0 };
  const perKN = Math.max(
    1,
    Math.min((planH - u(44)) / (DOWN_KN + UP_KN), (car.x - u(26)) / IN_KN),
  );
  const o = (n: number) => n * Math.min(2.6, Math.max(0.85, perKN / 12));
  const spare = planH - u(44) - (DOWN_KN + UP_KN) * perKN;
  car.y = u(22) + UP_KN * perKN + spare / 2;
  const inward = { x: -1, y: 0 };
  const outOfRoad = { x: -Math.sin(theta), y: -Math.cos(theta) };
  const downBank = { x: -Math.cos(theta), y: Math.sin(theta) };
  const tipOf = (dir: { x: number; y: number }, force: number) => ({
    x: car.x + (dir.x * force * perKN) / 1000,
    y: car.y + (dir.y * force * perKN) / 1000,
  });
  const tips = {
    weight: tipOf({ x: 0, y: 1 }, forces.weight),
    normal: tipOf(outOfRoad, forces.normal),
    friction: tipOf(downBank, forces.friction),
    net: tipOf(inward, forces.net),
  };
  const hasFriction = Math.abs(forces.friction) >= NO_FRICTION;
  // The road passes under the wheels.
  const wheel = { x: car.x - outOfRoad.x * o(19), y: car.y - outOfRoad.y * o(19) };
  const roadHalf = Math.min(
    planW * 0.42,
    (DOWN_KN * perKN + spare / 2 + u(4) - o(15)) / Math.sin(rad(BANK_MAX)),
  );
  const low = { x: wheel.x + downBank.x * roadHalf, y: wheel.y + downBank.y * roadHalf };
  const high = { x: wheel.x - downBank.x * roadHalf, y: wheel.y - downBank.y * roadHalf };

  // ---- The graph ----
  const graphX = stacked ? 0 : planW;
  const graphY = stacked ? planH : 0;
  const plot = {
    left: graphX + u(36),
    right: width - u(18),
    top: graphY + u(34),
    bottom: height - u(44),
  };
  const toX = (v: number) => plot.left + (v / SPEED_MAX) * (plot.right - plot.left);
  const toY = (grip: number) => plot.bottom - grip * (plot.bottom - plot.top);
  const point = { x: toX(speed), y: toY(forces.grip) };
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom + u(6);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) {
      if (Math.hypot(x - toX(design), y - plot.bottom) <= u(10)) return "design";
      if (SURFACES.some((s) => Math.abs(y - toY(ROAD_GRIP[s])) <= u(6))) return "surfaces";
      if (Math.abs(x - point.x) <= u(6) && y > point.y + u(9)) return "speed";
      return "grip";
    }
    if (x > planW || y > planH) return null;
    const onArrow = (tip: { x: number; y: number }) =>
      segmentDistance(x, y, car.x, car.y, tip.x, tip.y) <= u(7);
    if (Math.hypot(x - car.x, y - car.y) > o(12)) {
      if (hasFriction && onArrow(tips.friction)) return "friction";
      if (onArrow(tips.normal)) return "normal";
      if (onArrow(tips.weight)) return "weight";
      if (onArrow(tips.net)) return "net";
    }
    if (Math.hypot(x - car.x, y - car.y) <= o(24)) return "speed";
    if (segmentDistance(x, y, low.x, low.y, high.x, high.y) <= u(9)) return "bank";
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
    const line = (points: readonly { x: number; y: number }[]) => {
      ctx.beginPath();
      points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
    };

    // ---- Road, with its angle to the horizontal ----
    const bankOn = activeKey === "bank";
    ctx.strokeStyle = bankOn ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(bankOn ? 4 : 3);
    line([low, high]);
    ctx.lineWidth = 1;
    ctx.strokeStyle = bankOn ? tokens.textBright : hexToRgba(tokens.axes, 0.7);
    ctx.setLineDash([u(3), u(3)]);
    line([low, { x: low.x + roadHalf * 1.1, y: low.y }]);
    ctx.setLineDash([]);
    if (bank > 0) {
      ctx.lineWidth = u(bankOn ? 2 : 1);
      ctx.beginPath();
      ctx.arc(low.x, low.y, u(32), -theta, 0);
      ctx.stroke();
      ctx.lineWidth = 1;
    }
    drawLabel(ctx, bankOn ? `θ = ${bank}°` : "θ", low.x + u(38), low.y + u(11), {
      bounds,
      color: bankOn ? tokens.textBright : tokens.textLabel,
      align: "center",
      font: tokens.fontHud,
    });

    // ---- The car, from behind ----
    ctx.save();
    ctx.translate(car.x, car.y);
    ctx.rotate(-theta);
    ctx.fillStyle = hexToRgba(tokens.axes, 0.5);
    ctx.fillRect(-o(20), o(10), o(8), o(9));
    ctx.fillRect(o(12), o(10), o(8), o(9));
    ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "speed" ? 0.5 : 0.28);
    ctx.fillRect(-o(22), -o(4), o(44), o(16));
    ctx.fillRect(-o(15), -o(15), o(30), o(11));
    ctx.restore();

    // ---- Forces, one scale. The net force lies under the others: a broad
    // pale arrow, because it is their sum and not one more force. ----
    const width2 = (key: string) => u(activeKey === key ? 4 : 2.5);
    if (forces.net >= NO_FRICTION) {
      drawArrow(
        ctx,
        car.x,
        car.y,
        tips.net.x,
        tips.net.y,
        hexToRgba(tokens.mint, activeKey === "net" ? 0.9 : 0.45),
        u(7),
        Math.min(u(14), (forces.net * perKN) / 1000),
      );
    }
    drawArrow(ctx, car.x, car.y, tips.weight.x, tips.weight.y, tokens.amber, width2("weight"), u(8));
    drawArrow(ctx, car.x, car.y, tips.normal.x, tips.normal.y, tokens.cyan, width2("normal"), u(8));
    if (hasFriction) {
      const length = (Math.abs(forces.friction) * perKN) / 1000;
      drawArrow(
        ctx,
        car.x,
        car.y,
        tips.friction.x,
        tips.friction.y,
        tokens.magenta,
        width2("friction"),
        Math.min(u(8), length),
      );
    }
    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(car.x, car.y, u(2.5), 0, Math.PI * 2);
    ctx.fill();

    const name = { bounds, align: "center", font: tokens.fontHud, plate: tokens.bg1, scale } as const;
    drawLabel(ctx, "mg", tips.weight.x, tips.weight.y + u(11), { ...name, color: tokens.amber });
    drawLabel(
      ctx,
      "N",
      tips.normal.x + outOfRoad.x * u(11),
      tips.normal.y + outOfRoad.y * u(11),
      { ...name, color: tokens.cyan },
    );
    if (hasFriction) {
      // Beyond the arrow, and beyond the car when the arrow is short
      const way = Math.sign(forces.friction);
      const at = Math.max((Math.abs(forces.friction) * perKN) / 1000, o(28)) + u(12);
      drawLabel(ctx, "f", car.x + downBank.x * way * at, car.y + downBank.y * way * at, {
        ...name,
        color: tokens.magenta,
      });
    }
    if (forces.net >= 300) {
      const at = Math.max((forces.net * perKN) / 1000, o(30));
      drawLabel(ctx, "mv²/r", car.x - at, car.y - u(17), { ...name, color: tokens.mint });
    }
    // Which side the centre of the bend is on
    const sign = drawLabel(ctx, t("centre"), planW - u(8), u(11), {
      bounds,
      color: tokens.textDim,
      align: "right",
      direction: "inherit",
      font: tokens.fontHudSmall,
    });
    drawArrow(ctx, sign.x - u(5), u(11), sign.x - u(17), u(11), tokens.textDim, u(1.5), u(6));

    // ---- Graph: friction needed, as a share of the normal force ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
    const ticks = [0, 0.2, 0.4, 0.6, 0.8, 1];
    for (const g of ticks) line([{ x: plot.left, y: toY(g) }, { x: plot.right, y: toY(g) }]);
    ctx.strokeStyle = tokens.axes;
    line([
      { x: plot.left, y: plot.top },
      { x: plot.left, y: plot.bottom },
      { x: plot.right, y: plot.bottom },
    ]);
    for (const g of ticks) {
      drawLabel(ctx, g.toFixed(1), plot.left - u(6), toY(g), { ...small, align: "right" });
    }
    for (let v = 0; v <= SPEED_MAX; v += 30) {
      line([{ x: toX(v), y: plot.bottom }, { x: toX(v), y: plot.bottom + u(4) }]);
      drawLabel(ctx, String(v), toX(v), plot.bottom + u(13), { ...small, align: "center" });
    }

    const colors: Record<RoadSurface, string> = { dry: tokens.orange, wet: tokens.blue };
    for (const s of SURFACES) {
      ctx.strokeStyle = colors[s];
      ctx.lineWidth = u(activeKey === "surfaces" ? 2.5 : 1.5);
      ctx.setLineDash([u(7), u(4)]);
      line([{ x: plot.left, y: toY(ROAD_GRIP[s]) }, { x: plot.right, y: toY(ROAD_GRIP[s]) }]);
      ctx.setLineDash([]);
    }

    const speedOn = activeKey === "speed";
    ctx.strokeStyle = speedOn ? tokens.textBright : hexToRgba(tokens.textBright, 0.5);
    ctx.lineWidth = u(speedOn ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    line([point, { x: point.x, y: plot.bottom }]);
    ctx.setLineDash([]);

    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "grip" ? 3.5 : 2.5);
    // The corner at the design speed is drawn exactly
    const speeds = Array.from({ length: 121 }, (_, i) => (i / 120) * SPEED_MAX);
    if (design < SPEED_MAX) speeds.push(design);
    speeds.sort((a, b) => a - b);
    line(speeds.map((v) => ({ x: toX(v), y: toY(gripAt(v)) })));

    // Names of the two roads, at the end where the curve is below them
    const atStart = bank <= 20;
    for (const s of SURFACES) {
      drawLabel(
        ctx,
        `${t(s)} ${ROAD_GRIP[s].toFixed(1)}`,
        atStart ? plot.left + u(5) : plot.right - u(4),
        toY(ROAD_GRIP[s]) - u(10),
        {
          bounds,
          align: atStart ? "left" : "right",
          color: colors[s],
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale,
          direction: "inherit",
        },
      );
    }

    if (design <= SPEED_MAX) {
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(toX(design), plot.bottom, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (activeKey === "design") {
        drawFocusRing(ctx, toX(design), plot.bottom, u(10), tokens.mint, scale);
      }
    }
    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.arc(point.x, point.y, u(5), 0, Math.PI * 2);
    ctx.fill();

    // Measurement at the pointer
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const v = ((pointer.x - plot.left) / (plot.right - plot.left)) * SPEED_MAX;
      const g = gripAt(v);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line([
        { x: plot.left, y: toY(g) },
        { x: pointer.x, y: toY(g) },
        { x: pointer.x, y: plot.bottom },
      ]);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, toY(g), u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
      drawLabel(ctx, g.toFixed(2), plot.left - u(2), toY(g), {
        ...plate,
        color: tokens.magenta,
        align: "right",
      });
      drawLabel(ctx, v.toFixed(0), pointer.x, plot.bottom + u(13), {
        ...plate,
        color: tokens.textBright,
        align: "center",
      });
    }

    drawLabel(ctx, t("gripAxis"), graphX + u(8), graphY + u(14), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontHudSmall,
      direction: "inherit",
    });
    drawLabel(ctx, t("speedAxis"), (plot.left + plot.right) / 2, plot.bottom + u(31), {
      ...small,
      align: "center",
      direction: "inherit",
    });
  });

  const verdict =
    forces.grip <= ROAD_GRIP.wet
      ? "holdsBoth"
      : forces.grip <= ROAD_GRIP.dry
        ? "holdsDry"
        : forces.friction > 0
          ? "slidesOut"
          : "slidesIn";
  const frictionWay = !hasFriction ? "" : ` ${t(forces.friction > 0 ? "downBank" : "upBank")}`;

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
                label: "N",
                value: `${(forces.normal / 1000).toFixed(2)} kN`,
                color: "var(--color-cyan)",
                guideKey: "normal",
              },
              {
                label: "f",
                value: (
                  <>
                    {(hasFriction ? Math.abs(forces.friction) / 1000 : 0).toFixed(2)} kN
                    <bdi>{frictionWay}</bdi>
                  </>
                ),
                color: "var(--color-magenta)",
                guideKey: "friction",
              },
              {
                label: "mv²/r",
                value: `${(forces.net / 1000).toFixed(2)} kN`,
                color: "var(--color-mint)",
                guideKey: "net",
              },
              { label: "f/N", value: forces.grip.toFixed(2), guideKey: "grip" },
              { label: t("design"), value: `${design.toFixed(1)} km/h`, guideKey: "design" },
            ]}
          />
          <p aria-live="polite" className="mt-1 px-2 text-xs text-[var(--color-fg-1)]">
            {t(verdict)}
          </p>
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("bank")}
            guideKey="bank"
            value={bank}
            min={0}
            max={BANK_MAX}
            step={1}
            onChange={setBank}
            display={`θ = ${bank}°`}
          />
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={speed}
            min={0}
            max={SPEED_MAX}
            step={1}
            onChange={setSpeed}
            display={`v = ${speed} km/h`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
