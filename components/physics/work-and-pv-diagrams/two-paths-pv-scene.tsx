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
  drawFocusRing,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { PATH_A, PATH_B, PATH_D, pathLedger } from "@/lib/physics/thermodynamics/pv-paths";
import type { PvPoint } from "@/lib/physics/thermodynamics/pv-plot";
import {
  clamp,
  dot,
  drawHead,
  drawPvAxes,
  drawStateGuides,
  hatch,
  placeLabel,
  pvFrame,
  signedJoules,
  strokePath,
  traceUnder,
  useCanvasDrag,
} from "./pv-kit";

const V_MAX = 0.03;
const P_MAX = 400_000;
/** Where the corner may go: between the two end volumes, L, and at these pressures, kPa. */
const VOLUME = { min: PATH_A.V * 1000, max: PATH_B.V * 1000 };
const PRESSURE = { min: 60, max: 380 };
const TOP = Math.round(PATH_A.P / 1000);
const FLOOR = Math.round(PATH_B.P / 1000);

/** The sliders count whole kilopascals; at the pressure of A or B the corner takes it exactly. */
function cornerPressure(kPa: number): number {
  if (kPa === TOP) return PATH_A.P;
  if (kPa === FLOOR) return PATH_B.P;
  return kPa * 1000;
}

/** Distance from a point to a segment, in pixels. */
function toSegment(x: number, y: number, ax: number, ay: number, bx: number, by: number): number {
  const l2 = (bx - ax) ** 2 + (by - ay) ** 2;
  const f = l2 === 0 ? 0 : clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / l2, 0, 1);
  return Math.hypot(x - ax - f * (bx - ax), y - ay - f * (by - ay));
}

/**
 * FIG.07b — the same gas taken from state A to state B along two paths. One is
 * fixed: the pressure drops, then the gas expands. The other turns at a corner
 * C the reader moves. Work and heat differ, ΔU does not.
 */
export function TwoPathsPvScene() {
  const t = useTranslations("scenes.twoPathsPv");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 290,
    initialWidth: 600,
    fullView: "fill",
  });
  const [volume, setVolume] = useState(VOLUME.max);
  const [pressure, setPressure] = useState(TOP);
  const corner: PvPoint = { V: volume / 1000, P: cornerPressure(pressure) };
  const pathC = [PATH_A, corner, PATH_B];
  const pathD = [PATH_A, PATH_D, PATH_B];
  const c = pathLedger(pathC);
  const d = pathLedger(pathD);

  const u = (n: number) => n * tokens.scale;
  const frame = pvFrame(
    { left: u(40), top: u(28), width: width - u(40) - u(14), height: height - u(28) - u(28) },
    V_MAX,
    P_MAX,
  );
  const px = (p: PvPoint) => ({ x: frame.x(p.V), y: frame.y(p.P) });
  const C = px(corner);

  const drag = useCanvasDrag(
    (x, y) => Math.hypot(x - C.x, y - C.y) < u(22),
    (x, y) => {
      const V = clamp(frame.V(x) * 1000, VOLUME.min, VOLUME.max);
      const P = clamp(frame.P(y) / 1000, PRESSURE.min, PRESSURE.max);
      setVolume(Math.round(V * 2) / 2);
      // Within 4 kPa of A or B the corner snaps to that pressure.
      setPressure(Math.abs(P - TOP) < 4 ? TOP : Math.abs(P - FLOOR) < 4 ? FLOOR : Math.round(P));
    },
  );

  const near = (path: PvPoint[], x: number, y: number) =>
    path.slice(1).some((p, i) => {
      const a = px(path[i]);
      const b = px(p);
      return toSegment(x, y, a.x, a.y, b.x, b.y) < u(9);
    });
  const hover = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - C.x, y - C.y) < u(14)) return "corner";
    if (near(pathC, x, y)) return "pathC";
    if (near(pathD, x, y)) return "pathD";
    const A = px(PATH_A);
    const B = px(PATH_B);
    if (Math.hypot(x - A.x, y - A.y) < u(18) || Math.hypot(x - B.x, y - B.y) < u(18)) return "energy";
    return null;
  });
  const { activeKey, pointer } = hover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawPvAxes(ctx, tokens, frame, bounds);

    // Work of each path: a plain area for C, a hatched one for D.
    const dim = (key: string) => (activeKey === "pathC" || activeKey === "pathD") && activeKey !== key;
    traceUnder(ctx, frame, pathC);
    ctx.fillStyle = hexToRgba(tokens.cyan, dim("pathC") ? 0.07 : 0.2);
    ctx.fill();
    if (!dim("pathD")) {
      traceUnder(ctx, frame, pathD);
      hatch(ctx, frame, tokens.amber, tokens.scale);
    }
    if (activeKey === "difference") {
      ctx.beginPath();
      [PATH_A, corner, PATH_B, PATH_D].forEach((p, i) => {
        const q = px(p);
        if (i === 0) ctx.moveTo(q.x, q.y);
        else ctx.lineTo(q.x, q.y);
      });
      ctx.closePath();
      ctx.fillStyle = hexToRgba(tokens.textBright, 0.3);
      ctx.fill();
    }

    ctx.lineJoin = "round";
    const line = (path: PvPoint[], color: string, key: string, dashed: boolean) => {
      ctx.strokeStyle = hexToRgba(color, dim(key) ? 0.35 : 1);
      ctx.lineWidth = u(activeKey === key ? 4 : 2.5);
      ctx.setLineDash(dashed ? [u(7), u(5)] : []);
      strokePath(ctx, frame, path);
      ctx.setLineDash([]);
      for (let i = 1; i < path.length; i++) {
        const a = px(path[i - 1]);
        const b = px(path[i]);
        if (Math.hypot(b.x - a.x, b.y - a.y) < u(34)) continue;
        drawHead(ctx, (a.x + b.x) / 2, (a.y + b.y) / 2, Math.atan2(b.y - a.y, b.x - a.x), u(11), hexToRgba(color, dim(key) ? 0.35 : 1));
      }
    };
    line(pathD, tokens.amber, "pathD", true);
    line(pathC, tokens.cyan, "pathC", false);

    const A = px(PATH_A);
    const B = px(PATH_B);
    const D = px(PATH_D);
    dot(ctx, D.x, D.y, u(4), tokens.amber);
    dot(ctx, A.x, A.y, u(5), tokens.textBright);
    dot(ctx, B.x, B.y, u(5), tokens.textBright);
    dot(ctx, C.x, C.y, u(7), tokens.cyan);
    dot(ctx, C.x, C.y, u(3), tokens.bg);
    if (activeKey === "corner") drawFocusRing(ctx, C.x, C.y, u(13), tokens.textBright, tokens.scale);
    if (activeKey === "energy") {
      drawFocusRing(ctx, A.x, A.y, u(12), tokens.textBright, tokens.scale);
      drawFocusRing(ctx, B.x, B.y, u(12), tokens.textBright, tokens.scale);
    }

    const plate = { bounds, font: tokens.fontHudLarge, plate: tokens.bg, scale: tokens.scale };
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    placeLabel(ctx, "A", [{ x: A.x - u(9), y: A.y - u(12), align: "right" }], { ...plate, color: tokens.textBright }, taken);
    placeLabel(ctx, "B", [{ x: B.x + u(9), y: B.y + u(13) }], { ...plate, color: tokens.textBright }, taken);
    placeLabel(ctx, "D", [{ x: D.x - u(9), y: D.y + u(13), align: "right" }], { ...plate, color: tokens.amber }, taken);
    placeLabel(
      ctx,
      "C",
      [
        { x: C.x + u(10), y: C.y - u(13) },
        { x: C.x + u(10), y: C.y + u(14) },
        { x: C.x - u(10), y: C.y - u(13), align: "right" },
        { x: C.x - u(10), y: C.y + u(14), align: "right" },
      ],
      { ...plate, color: tokens.cyan },
      taken,
    );
    drawStateGuides(ctx, tokens, frame, pointer, bounds);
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
            style={{ width, height, ...drag.style }}
            {...drag.handlers}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              {
                label: t("viaC"),
                value: `W ${signedJoules(c.W)}, Q ${signedJoules(c.Q)}`,
                color: "var(--color-cyan)",
                guideKey: "pathC",
              },
              {
                label: t("viaD"),
                value: `W ${signedJoules(d.W)}, Q ${signedJoules(d.Q)}`,
                color: "var(--color-amber)",
                guideKey: "pathD",
              },
              { label: t("energy"), value: signedJoules(c.dU), guideKey: "energy" },
              { label: t("difference"), value: signedJoules(c.W - d.W), guideKey: "difference" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("cornerV")}
            guideKey="corner"
            value={volume}
            min={VOLUME.min}
            max={VOLUME.max}
            step={0.5}
            onChange={setVolume}
            display={`${volume.toFixed(1)} L`}
          />
          <SceneSlider
            label={t("cornerP")}
            guideKey="corner"
            value={pressure}
            min={PRESSURE.min}
            max={PRESSURE.max}
            step={1}
            onChange={setPressure}
            display={`${pressure} kPa`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
