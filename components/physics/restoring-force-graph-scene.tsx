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
import { pendulumArcForce, springForce } from "@/lib/physics/restoring-force";

/** Bob and rod of the pendulum. With 1 m, metres along the arc are radians. */
const BOB_MASS = 1; // kg
const ROD = 1; // m
/** Displacements shown, m. */
const S_MAX = 2;
/** Forces shown, N: room for the stiffest spring at the farthest point. */
const F_MAX = 25;
const K_MAX = 12;
const MAX_HEIGHT = 480;

const SYSTEMS = ["spring", "pendulum", "table"] as const;
type System = (typeof SYSTEMS)[number];

const signed = (n: number, digits: number) => (Number(n.toFixed(digits)) || 0).toFixed(digits);

/**
 * Force against displacement for a spring, a pendulum and a ball on a level
 * table. Above the graph the three are drawn at the chosen displacement, each
 * at its own length scale, with force arrows on one common scale.
 */
export function RestoringForceGraphScene() {
  const t = useTranslations("scenes.restoringForceGraph");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.75,
    maxHeight: MAX_HEIGHT,
    minHeight: 420,
    initialWidth: 640,
    fullView: "fill",
  });
  const [s, setS] = useState(1);
  const [k, setK] = useState(9.8);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;

  const forceOf = (system: System, at: number) =>
    system === "spring"
      ? springForce(at, k)
      : system === "pendulum"
        ? pendulumArcForce(at, BOB_MASS, ROD)
        : 0;

  // ---- Layout: three cells in a row, the graph below ----
  const nameRow = u(22);
  const stripH = Math.max(u(114), height * 0.27);
  const cellW = width / 3;
  const size = Math.min(o(9), cellW * 0.07); // half a block, or a ball's radius
  const floorY = stripH - u(10);
  /** Middle and pixels per metre of the two flat systems. */
  const flat = {
    left: u(6) + o(8) + size,
    right: cellW - u(6) - size,
  };
  const perMetre = (flat.right - flat.left) / (2 * S_MAX);
  const flatMiddle = (flat.left + flat.right) / 2;
  // The bob swings to 2 rad: cos 2 = −0.42, so it rises above the pivot.
  const rod = Math.max(
    1,
    Math.min(cellW / 2 - size - u(6), (stripH - nameRow - u(8) - 2 * size) / 1.42),
  );
  const pivot = { x: cellW * 1.5, y: nameRow + u(2) + size + 0.42 * rod };
  const bob = {
    x: pivot.x + rod * Math.sin(s / ROD),
    y: pivot.y + rod * Math.cos(s / ROD),
  };
  /** One force scale for all arrows; none reaches past its middle or its cell. */
  const perNewton = Math.min(perMetre, rod * 1.2) / K_MAX;

  const titleRow = u(26);
  const tickRow = u(24);
  const plot = {
    left: u(40),
    right: width - u(18),
    top: stripH + titleRow,
    bottom: height - tickRow,
  };
  const plotW = plot.right - plot.left;
  const plotH = plot.bottom - plot.top;
  const zeroX = plot.left + plotW / 2;
  const zeroY = plot.top + plotH / 2;
  const toX = (at: number) => zeroX + (at / S_MAX) * (plotW / 2);
  const toY = (newtons: number) => zeroY - (newtons / F_MAX) * (plotH / 2);
  const toS = (px: number) => ((px - zeroX) / (plotW / 2)) * S_MAX;
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (py < stripH) return SYSTEMS[Math.min(2, Math.max(0, Math.floor(px / cellW)))]!;
    if (!inPlot(px, py)) return null;
    const near = SYSTEMS.map((system) => ({
      system,
      d: Math.abs(py - toY(forceOf(system, toS(px)))),
    })).sort((a, b) => a.d - b.d)[0]!;
    if (near.d <= u(9)) return near.system;
    if (Math.abs(px - toX(s)) <= u(5)) return "displacement";
    return px < zeroX === py < zeroY ? "back" : "away";
  });
  const { activeKey, pointer } = hover;
  const focus: System | null =
    activeKey === "stiffness" ? "spring" : (SYSTEMS.find((x) => x === activeKey) ?? null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const colors: Record<System, string> = {
      spring: tokens.cyan,
      pendulum: tokens.amber,
      table: tokens.purple,
    };
    const alphaOf = (system: System) => (focus !== null && focus !== system ? 0.35 : 1);

    // ---- The three systems ----
    SYSTEMS.forEach((system, i) => {
      drawLabel(ctx, t(system), cellW * (i + 0.5), nameRow / 2 + u(1), {
        bounds,
        color: colors[system],
        align: "center",
        font: tokens.fontLabel,
        direction: "inherit",
      });
    });
    const dashed = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
      ctx.setLineDash([]);
    };
    const forceArrow = (system: System, x: number, y: number, dx: number, dy: number) => {
      const length = Math.abs(forceOf(system, s)) * perNewton;
      if (length < u(1.5)) return;
      const line = focus === system ? 4 : 3;
      ctx.globalAlpha = alphaOf(system);
      drawArrow(
        ctx,
        x,
        y,
        x + dx * length,
        y + dy * length,
        colors[system],
        u(line),
        Math.min(u(line * 2 + 3), length * 0.6),
      );
      ctx.globalAlpha = 1;
    };

    // Floors of the spring and the table, with their middles
    for (const cell of [0, 2]) {
      const left = cell * cellW;
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(left + u(6), floorY);
      ctx.lineTo(left + cellW - u(6), floorY);
      ctx.stroke();
      dashed(left + flatMiddle, floorY - 2 * size - u(26), left + flatMiddle, floorY);
    }
    const back = s > 0 ? -1 : 1;

    // Spring and block
    const blockX = flatMiddle + s * perMetre;
    const wallX = u(6);
    ctx.globalAlpha = alphaOf("spring");
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.moveTo(wallX, floorY - 2 * size - u(5));
    ctx.lineTo(wallX, floorY);
    ctx.stroke();
    ctx.lineWidth = u(1.25);
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(wallX, floorY - size);
    const springEnd = blockX - size;
    for (let i = 0; i < 14; i++) {
      ctx.lineTo(
        wallX + ((springEnd - wallX) * (i + 0.5)) / 14,
        floorY - size + (i % 2 === 0 ? -1 : 1) * size * 0.6,
      );
    }
    ctx.lineTo(springEnd, floorY - size);
    ctx.stroke();
    ctx.fillStyle = tokens.bg1;
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.rect(blockX - size, floorY - 2 * size, 2 * size, 2 * size);
    ctx.fill();
    ctx.stroke();
    ctx.globalAlpha = 1;
    forceArrow("spring", blockX, floorY - 2 * size - u(12), back, 0);

    // Pendulum on a rigid rod
    dashed(pivot.x, pivot.y, pivot.x, pivot.y + rod);
    ctx.globalAlpha = alphaOf("pendulum");
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.moveTo(pivot.x, pivot.y);
    ctx.lineTo(bob.x, bob.y);
    ctx.stroke();
    ctx.fillStyle = tokens.textDim;
    ctx.beginPath();
    ctx.arc(pivot.x, pivot.y, u(2.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = tokens.bg1;
    ctx.strokeStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(bob.x, bob.y, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.globalAlpha = 1;
    // Along the arc: the direction of growing angle is (cos θ, −sin θ) on screen.
    forceArrow(
      "pendulum",
      bob.x,
      bob.y,
      back * Math.cos(s / ROD),
      -back * Math.sin(s / ROD),
    );

    // Ball on the level table
    const ballX = 2 * cellW + flatMiddle + s * perMetre;
    ctx.globalAlpha = alphaOf("table");
    ctx.fillStyle = tokens.bg1;
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.arc(ballX, floorY - size, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.globalAlpha = 1;
    drawLabel(ctx, "F = 0", ballX, floorY - 2 * size - u(12), {
      bounds,
      color: colors.table,
      align: "center",
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale,
    });

    // ---- The graph ----
    const tint = (color: string, focused: boolean) => hexToRgba(color, focused ? 0.2 : 0.07);
    const halfW = plotW / 2;
    const halfH = plotH / 2;
    ctx.fillStyle = tint(tokens.mint, activeKey === "back");
    ctx.fillRect(plot.left, plot.top, halfW, halfH);
    ctx.fillRect(zeroX, zeroY, halfW, halfH);
    ctx.fillStyle = tint(tokens.red, activeKey === "away");
    ctx.fillRect(zeroX, plot.top, halfW, halfH);
    ctx.fillRect(plot.left, zeroY, halfW, halfH);

    const forceTicks = [-20, -10, 0, 10, 20];
    const placeTicks = [-2, -1, 0, 1, 2];
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const f of forceTicks) {
      ctx.moveTo(plot.left, toY(f));
      ctx.lineTo(plot.right, toY(f));
    }
    for (const at of placeTicks) {
      ctx.moveTo(toX(at), plot.top);
      ctx.lineTo(toX(at), plot.bottom);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(plot.left, zeroY);
    ctx.lineTo(plot.right, zeroY);
    ctx.moveTo(zeroX, plot.top);
    ctx.lineTo(zeroX, plot.bottom);
    ctx.stroke();

    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    for (const f of forceTicks) {
      drawLabel(ctx, String(f), plot.left - u(6), toY(f), { ...small, align: "right" });
    }
    const tickY = plot.bottom + tickRow / 2 + u(1);
    for (const at of placeTicks) {
      drawLabel(ctx, at === S_MAX ? `${at} m` : String(at), toX(at), tickY, {
        ...small,
        align: "center",
      });
    }
    drawLabel(ctx, t("title"), plot.left, plot.top - titleRow / 2, {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });

    // Curves; the level line of the table lies on the axis.
    for (const system of SYSTEMS) {
      ctx.globalAlpha = alphaOf(system);
      ctx.strokeStyle = colors[system];
      ctx.lineWidth = u(focus === system ? 3 : 2);
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const at = -S_MAX + (2 * S_MAX * i) / 80;
        const y = toY(forceOf(system, at));
        if (i === 0) ctx.moveTo(toX(at), y);
        else ctx.lineTo(toX(at), y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // The chosen displacement
    const placeFocused = activeKey === "displacement";
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(placeFocused ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.moveTo(toX(s), plot.top);
    ctx.lineTo(toX(s), plot.bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    for (const system of SYSTEMS) {
      const y = toY(forceOf(system, s));
      ctx.globalAlpha = alphaOf(system);
      ctx.fillStyle = colors[system];
      ctx.beginPath();
      ctx.arc(toX(s), y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      if (focus === system) drawFocusRing(ctx, toX(s), y, u(9), colors[system], scale);
    }

    // Names of the regions, beside the force axis where no curve comes near.
    const region = (key: "back" | "away", side: 1 | -1, y: number) =>
      drawLabel(ctx, t(key), zeroX + side * u(5), y, {
        bounds,
        color: activeKey === key ? tokens.textBright : tokens.textLabel,
        align: side > 0 ? "left" : "right",
        font: tokens.fontHudSmall,
        direction: "inherit",
        plate: tokens.bg,
        scale,
      });
    region("back", -1, plot.top + u(12));
    region("away", 1, plot.top + u(12));
    region("away", -1, plot.bottom - u(12));
    region("back", 1, plot.bottom - u(12));

    // Measurement on the curve that is pointed at
    if (pointer && focus !== null && inPlot(pointer.x, pointer.y)) {
      const at = toS(pointer.x);
      const force = forceOf(focus, at);
      const y = toY(force);
      ctx.strokeStyle = colors[focus];
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(plot.left, y);
      ctx.lineTo(pointer.x, y);
      ctx.lineTo(pointer.x, plot.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const plate = {
        bounds,
        color: colors[focus],
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale,
      } as const;
      drawLabel(ctx, `${signed(force, 1)} N`, plot.left + u(3), y, plate);
      drawLabel(ctx, `${signed(at, 2)} m`, pointer.x, tickY, { ...plate, align: "center" });
    }
  });

  const newtons = (system: System) => `${signed(forceOf(system, s), 1)} N`;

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
                label: t("spring"),
                value: newtons("spring"),
                color: "var(--color-cyan)",
                guideKey: "spring",
              },
              {
                label: t("pendulum"),
                value: newtons("pendulum"),
                color: "var(--color-amber)",
                guideKey: "pendulum",
              },
              {
                label: t("table"),
                value: newtons("table"),
                color: "var(--color-purple)",
                guideKey: "table",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("displacement")}
            guideKey="displacement"
            value={s}
            min={-S_MAX}
            max={S_MAX}
            step={0.05}
            onChange={setS}
            display={`${signed(s, 2)} m`}
          />
          <SceneSlider
            label={t("stiffness")}
            guideKey="stiffness"
            value={k}
            min={2}
            max={K_MAX}
            step={0.1}
            onChange={setK}
            display={`${k.toFixed(1)} N/m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
