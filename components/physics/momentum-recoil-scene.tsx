"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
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
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { afterRelease, beforeRelease } from "@/lib/physics/momentum-recoil";

const MASS_A = 1; // kg
const MASS_B_MAX = 5; // kg
const SPRING_ENERGY = 6; // J
/** The spring is released at this moment; the run ends one second later, s. */
const RELEASE = 1;
const DURATION = 2;
/** Half the length of the track, m. The release happens in its middle. */
const HALF_TRACK = 4.6;
/** Momentum axis, kg·m/s, and energy axis, J: wide enough for every setting. */
const P_MIN = -4;
const P_MAX = 9;
const P_TICKS = [-4, -2, 0, 2, 4, 6, 8] as const;
const K_MAX = 10;
const K_TICKS = [0, 2, 4, 6, 8, 10] as const;
const MAX_HEIGHT = 380;

const signed = (v: number, digits = 1) => {
  const text = Math.abs(v).toFixed(digits);
  return v < 0 && Number(text) !== 0 ? `−${text}` : text;
};

/**
 * Two carts pushed apart by a spring. The momentum arrows, laid tip to tail,
 * always add up to the same total; the kinetic energy jumps.
 */
export function MomentumRecoilScene() {
  const t = useTranslations("scenes.momentumRecoil");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: MAX_HEIGHT,
    minHeight: 330,
    initialWidth: 640,
    fullView: "fill",
  });
  const [massB, setMassB] = useState(3);
  const [velocity, setVelocity] = useState(0);
  const setup = { massA: MASS_A, massB, velocity, springEnergy: SPRING_ENERGY };
  const before = beforeRelease(setup);
  const after = afterRelease(setup);
  const stateAt = (time: number) => (time < RELEASE ? before : after);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;

  // ---- Layout ---- the track, the momentum arrows, the energy bar.
  const titleRow = u(24);
  const tickRow = u(22);
  const rowH = Math.min(o(34), Math.max(u(20), (height * 0.62 - 2 * (titleRow + tickRow)) / 4));
  const left = u(52);
  const right = width - u(18);
  const energyBottom = height - tickRow;
  const energyTop = energyBottom - rowH;
  const arrowsBottom = energyTop - titleRow - tickRow;
  const arrowsTop = arrowsBottom - 3 * rowH;
  const rowY = (row: number) => arrowsTop + (row + 0.5) * rowH;
  const toP = (p: number) => left + ((p - P_MIN) / (P_MAX - P_MIN)) * (right - left);
  const toK = (k: number) => left + (k / K_MAX) * (right - left);
  const pxPerMetre = (width - u(16)) / (2 * HALF_TRACK);
  const toPx = (x: number) => width / 2 + x * pxPerMetre;
  // Side of a cart: the cube root of its mass, and never wider than 0.95 m.
  const unitSide = Math.min(o(20), (0.95 * pxPerMetre) / Math.cbrt(MASS_B_MAX));
  const sideA = unitSide * Math.cbrt(MASS_A);
  const sideB = unitSide * Math.cbrt(massB);
  const springGap = unitSide * 0.45;
  // The carts stand in the middle of the space left above the arrows.
  const floorY = (arrowsTop - titleRow + unitSide * Math.cbrt(MASS_B_MAX)) / 2;

  /** Left edge of each cart, px. */
  const cartsAt = (time: number) => {
    const s = stateAt(time);
    const dt = time - RELEASE;
    return {
      a: toPx(s.vA * dt) - springGap / 2 - sideA,
      b: toPx(s.vB * dt) + springGap / 2,
    };
  };

  const getTimeRef = useRef<() => number>(() => 0);
  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    const { a, b } = cartsAt(getTimeRef.current());
    if (py <= floorY + reach) {
      if (px >= a - reach && px <= a + sideA && py >= floorY - sideA - reach) return "partA";
      if (px >= b && px <= b + sideB + reach && py >= floorY - sideB - reach) return "partB";
      return null;
    }
    if (px < left - u(44) || px > right) return null;
    if (py >= arrowsTop && py < arrowsBottom) {
      return (["partA", "partB", "total"] as const)[Math.floor((py - arrowsTop) / rowH)] ?? null;
    }
    if (py >= energyTop - titleRow && py <= energyBottom) return "energy";
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    rate: 0.7,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const s = stateAt(time);
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const title = {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      } as const;

      // ---- Track and carts ----
      const { a, b } = cartsAt(time);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(u(8), floorY + 0.5);
      ctx.lineTo(width - u(8), floorY + 0.5);
      ctx.stroke();

      // The spring stays on cart A and reaches its full length once released.
      const springY = floorY - sideA / 2;
      const from = a + sideA;
      const to = time < RELEASE ? b : Math.min(b, from + springGap * 2.4);
      const springFocus = activeKey === "energy";
      ctx.strokeStyle = springFocus ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(springFocus ? 2.5 : 1.5);
      ctx.beginPath();
      ctx.moveTo(from, springY);
      const coils = 6;
      for (let i = 1; i < coils; i++) {
        ctx.lineTo(from + ((to - from) * i) / coils, springY + (i % 2 ? -1 : 1) * unitSide * 0.2);
      }
      ctx.lineTo(to, springY);
      ctx.stroke();

      for (const [name, x, side, color, key] of [
        ["A", a, sideA, tokens.amber, "partA"],
        ["B", b, sideB, tokens.cyan, "partB"],
      ] as const) {
        ctx.fillStyle = color;
        ctx.fillRect(x, floorY - side, side, side);
        drawLabel(ctx, name, x + side / 2, floorY - side / 2, {
          bounds,
          color: tokens.bg1,
          font: tokens.fontHud,
          align: "center",
          margin: 0,
        });
        if (activeKey === key || (activeKey === "massB" && name === "B")) {
          drawFocusRing(ctx, x + side / 2, floorY - side / 2, side * 0.75 + u(4), color, scale);
        }
      }

      // ---- Momentum, tip to tail ----
      drawLabel(ctx, t("momentumAxis"), u(8), arrowsTop - titleRow / 2, title);
      ctx.lineWidth = 1;
      for (const tick of P_TICKS) {
        ctx.strokeStyle = tick === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.3);
        ctx.beginPath();
        ctx.moveTo(toP(tick), arrowsTop);
        ctx.lineTo(toP(tick), arrowsBottom);
        ctx.stroke();
        drawLabel(ctx, signed(tick, 0), toP(tick), arrowsBottom + tickRow / 2, {
          ...small,
          align: "center",
        });
      }
      const tip = s.pA;
      const rows = [
        { key: "partA", name: "A", start: 0, end: s.pA, color: tokens.amber },
        { key: "partB", name: "B", start: tip, end: tip + s.pB, color: tokens.cyan },
        { key: "total", name: "A + B", start: 0, end: s.total, color: tokens.textBright },
      ] as const;
      // B's arrow starts where A's ends.
      if (Math.abs(tip) > 0.05) {
        ctx.strokeStyle = tokens.textLabel;
        ctx.setLineDash([u(2), u(3)]);
        ctx.beginPath();
        ctx.moveTo(toP(tip), rowY(0));
        ctx.lineTo(toP(tip), rowY(1));
        ctx.stroke();
        ctx.setLineDash([]);
      }
      rows.forEach(({ key, name, start, end, color }, i) => {
        const focused = activeKey === key;
        drawLabel(ctx, name, u(8), rowY(i), {
          bounds,
          color,
          font: focused ? tokens.fontHud : tokens.fontHudSmall,
        });
        if (Math.abs(end - start) < 0.05) {
          // No momentum: a dot on the spot.
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(toP(end), rowY(i), u(focused ? 5 : 4), 0, Math.PI * 2);
          ctx.fill();
          return;
        }
        const length = Math.abs(toP(end) - toP(start));
        drawArrow(
          ctx,
          toP(start),
          rowY(i),
          toP(end),
          rowY(i),
          color,
          u(focused ? 4 : 2.5),
          Math.min(u(11), length),
        );
      });

      // ---- Kinetic energy ----
      drawLabel(ctx, t("energyAxis"), u(8), energyTop - titleRow / 2, title);
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
      ctx.lineWidth = 1;
      for (const tick of K_TICKS) {
        ctx.beginPath();
        ctx.moveTo(toK(tick), energyTop);
        ctx.lineTo(toK(tick), energyBottom);
        ctx.stroke();
        drawLabel(ctx, String(tick), toK(tick), energyBottom + tickRow / 2, {
          ...small,
          align: "center",
        });
      }
      const inset = rowH * 0.18;
      const barH = rowH - 2 * inset;
      for (const [start, size, color, key] of [
        [0, s.kA, tokens.amber, "partA"],
        [s.kA, s.kB, tokens.cyan, "partB"],
      ] as const) {
        const dim = activeKey !== null && activeKey !== key && /^part/.test(activeKey);
        ctx.fillStyle = hexToRgba(color, dim ? 0.35 : 0.85);
        ctx.fillRect(toK(start), energyTop + inset, toK(size) - toK(0), barH);
      }
      ctx.strokeStyle = tokens.axes;
      ctx.beginPath();
      ctx.moveTo(toK(0), energyTop);
      ctx.lineTo(toK(0), energyBottom);
      ctx.stroke();
      // What the pair had before the release.
      if (before.kA + before.kB > 0.01) {
        const x = toK(before.kA + before.kB);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(3), u(2)]);
        ctx.beginPath();
        ctx.moveTo(x, energyTop);
        ctx.lineTo(x, energyBottom);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    },
  });
  getTimeRef.current = playback.getTime;

  const now = stateAt(playback.getTime());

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
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              {
                label: "A",
                value: `${signed(now.pA)} kg·m/s`,
                color: "var(--color-amber)",
                guideKey: "partA",
              },
              {
                label: "B",
                value: `${signed(now.pB)} kg·m/s`,
                color: "var(--color-cyan)",
                guideKey: "partB",
              },
              { label: "A + B", value: `${signed(now.total)} kg·m/s`, guideKey: "total" },
              {
                label: t("energy"),
                value: `${now.kA.toFixed(1)} + ${now.kB.toFixed(1)} J`,
                guideKey: "energy",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("massB")}
            guideKey="massB"
            value={massB}
            min={1}
            max={MASS_B_MAX}
            step={0.5}
            onChange={setMassB}
            display={`${massB.toFixed(1)} kg`}
          />
          <SceneSlider
            label={t("velocity")}
            guideKey="velocity"
            value={velocity}
            min={0}
            max={1}
            step={0.1}
            onChange={setVelocity}
            display={`${velocity.toFixed(1)} m/s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
