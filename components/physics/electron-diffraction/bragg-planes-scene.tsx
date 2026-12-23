"use client";

import { useEffect, useRef, useState } from "react";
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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { braggAngle, braggPathDifference, planesIntensity } from "@/lib/physics/quantum/electron-diffraction";
import { ROCK_SALT_PLANE_SPACING } from "@/lib/physics/quantum/crystal-figures";

const D = ROCK_SALT_PLANE_SPACING;
const RAD = Math.PI / 180;
const THETA_MIN = 5;
const THETA_MAX = 80;
const NARROW = 560;
/** Scene seconds, and waves passing a point per scene second. */
const DURATION = 8;
const WAVES_PER_SECOND = 0.8;
/** Orders offered as buttons. */
const ORDERS = [1, 2, 3] as const;
const SAMPLES = 1000;

const nm = (m: number) => `${(m * 1e9).toFixed(3)} nm`;

/**
 * FIG.07b — Bragg reflection. Two rays of one wave meet neighbouring planes of
 * rock salt at the glancing angle θ; the one that goes a plane deeper travels
 * 2d sin θ farther. Below or beside it, the intensity N planes reflect at
 * every angle. The geometry, the drawn wavelength and the graph are computed;
 * the wave's size on the ray and its speed are for the eye.
 */
export function BraggPlanesScene() {
  const t = useTranslations("scenes.braggPlanes");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [stacked, setStacked] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.52,
    maxHeight: 420,
    minHeight: stacked ? 430 : 290,
    initialWidth: 640,
    fullView: "fill",
  });
  useEffect(() => setStacked(width < NARROW), [width]);
  const [thetaDeg, setThetaDeg] = useState(16);
  const [lambdaNm, setLambdaNm] = useState(0.154);
  const [planes, setPlanes] = useState(6);

  const theta = thetaDeg * RAD;
  const lambda = lambdaNm * 1e-9;
  const extra = braggPathDifference(D, theta);
  const intensity = planesIntensity(D, theta, lambda, planes);

  const u = (n: number) => n * tokens.scale;
  const wide = width >= NARROW;
  const pad = u(8);
  const split = wide ? width * 0.52 : height * 0.55;
  const crystal = wide
    ? { x: pad, y: pad, w: split - pad * 2, h: height - pad * 2 }
    : { x: pad, y: pad, w: width - pad * 2, h: split - pad * 1.5 };
  const graph = wide
    ? { x: split + pad, y: pad, w: width - split - pad * 2, h: height - pad * 2 }
    : { x: pad, y: split + pad * 0.5, w: width - pad * 2, h: height - split - pad * 1.5 };

  // ── Rays. P is the atom in the top plane, Q the one below it.
  const dPx = Math.min(crystal.h * 0.27, u(110));
  const P = { x: crystal.x + crystal.w / 2, y: crystal.y + crystal.h - dPx * 1.75 };
  const Q = { x: P.x, y: P.y + dPx };
  const inDir = { x: Math.cos(theta), y: Math.sin(theta) };
  const outDir = { x: inDir.x, y: -inDir.y };
  const topRoom = P.y - crystal.y - u(24);
  const sideRoom = crystal.w / 2 - dPx / 2 - u(4);
  const rayL = Math.min(topRoom / inDir.y, sideRoom / inDir.x);
  const halfExtra = dPx * Math.sin(theta); // one of the two legs, drawn
  const inFoot = { x: Q.x - inDir.x * halfExtra, y: Q.y - inDir.y * halfExtra };
  const outFoot = { x: Q.x + outDir.x * halfExtra, y: Q.y + outDir.y * halfExtra };
  const lambdaPx = (lambda / D) * dPx;

  // ── Graph
  const gx = graph.x + u(34);
  const gy = graph.y + u(40);
  const gw = graph.w - u(34) - u(12);
  const gh = graph.y + graph.h - u(34) - gy;
  const toPx = (deg: number, y: number) => ({ x: gx + (deg / 90) * gw, y: gy + gh * (1 - y) });
  const allOrders: { n: number; deg: number }[] = [];
  for (let n = 1; ; n++) {
    const a = braggAngle(lambda, D, n);
    if (a === null) break;
    allOrders.push({ n, deg: a / RAD });
  }

  const nearSegment = (px: number, py: number, a: { x: number; y: number }, b: { x: number; y: number }) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const s = Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(px - a.x - s * dx, py - a.y - s * dy);
  };
  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px >= gx && px <= gx + gw && py >= gy - u(16) && py <= gy + gh + u(6)) {
      if (Math.abs(px - toPx(thetaDeg, 0).x) < u(8)) return "angle";
      return allOrders.some((o) => Math.abs(px - toPx(o.deg, 0).x) < u(8)) ? "order" : "intensity";
    }
    if (nearSegment(px, py, inFoot, Q) < u(9) || nearSegment(px, py, Q, outFoot) < u(9)) return "extra";
    if (Math.hypot(px - P.x, py - P.y) < u(26)) return "angle";
    const startIn = { x: P.x - inDir.x * rayL, y: P.y - inDir.y * rayL };
    const endOut = { x: P.x + outDir.x * rayL, y: P.y + outDir.y * rayL };
    if (nearSegment(px, py, startIn, P) < u(9) || nearSegment(px, py, P, endOut) < u(9)) return "wavelength";
    if (Math.abs(py - P.y) < u(7) || Math.abs(py - Q.y) < u(7)) return "planes";
    return null;
  });
  const key = hover.activeKey;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };

      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (wide) {
        ctx.moveTo(split, pad);
        ctx.lineTo(split, height - pad);
      } else {
        ctx.moveTo(pad, split);
        ctx.lineTo(width - pad, split);
      }
      ctx.stroke();

      // Planes, with atoms
      const planesFocus = key === "planes";
      for (const y of [P.y, Q.y]) {
        ctx.strokeStyle = planesFocus ? tokens.textBright : tokens.axes;
        ctx.lineWidth = u(planesFocus ? 1.5 : 1);
        ctx.beginPath();
        ctx.moveTo(crystal.x, y);
        ctx.lineTo(crystal.x + crystal.w, y);
        ctx.stroke();
        ctx.fillStyle = planesFocus ? tokens.textBright : tokens.textDim;
        for (let k = -8; k <= 8; k++) {
          const x = P.x + k * dPx;
          if (x < crystal.x + u(4) || x > crystal.x + crystal.w - u(4)) continue;
          ctx.beginPath();
          ctx.arc(x, y, u(4), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Feet of the two perpendiculars from P: up to there both rays are equal.
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(inFoot.x, inFoot.y);
      ctx.lineTo(P.x, P.y);
      ctx.lineTo(outFoot.x, outFoot.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = hexToRgba(tokens.amber, key === "extra" ? 0.9 : 0.5);
      ctx.lineWidth = u(key === "extra" ? 9 : 6);
      ctx.beginPath();
      ctx.moveTo(inFoot.x, inFoot.y);
      ctx.lineTo(Q.x, Q.y);
      ctx.lineTo(outFoot.x, outFoot.y);
      ctx.stroke();

      // One wave on two rays. `s` is the distance from a common wavefront, so
      // the deeper ray's wave is behind by exactly the extra path.
      const amp = u(4.5);
      const waveFocus = key === "wavelength";
      const wave = (
        from: { x: number; y: number },
        dir: { x: number; y: number },
        len: number,
        s0: number,
        color: string,
      ) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = u(waveFocus ? 2.4 : 1.6);
        ctx.beginPath();
        const steps = Math.max(24, Math.ceil((len / lambdaPx) * 20));
        for (let i = 0; i <= steps; i++) {
          const s = (len * i) / steps;
          const off = amp * Math.cos(2 * Math.PI * ((s0 + s) / lambdaPx - WAVES_PER_SECOND * time));
          const x = from.x + dir.x * s + dir.y * off;
          const y = from.y + dir.y * s - dir.x * off;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      };
      const long = rayL + halfExtra;
      wave({ x: P.x - inDir.x * rayL, y: P.y - inDir.y * rayL }, inDir, rayL, 0, tokens.cyan);
      wave({ x: Q.x - inDir.x * long, y: Q.y - inDir.y * long }, inDir, long, 0, tokens.magenta);
      wave(P, outDir, rayL, rayL, tokens.cyan);
      wave(Q, outDir, long, long, tokens.magenta);

      // θ between the plane and the incoming ray
      const angleFocus = key === "angle";
      ctx.strokeStyle = angleFocus ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(angleFocus ? 2.5 : 1.25);
      ctx.beginPath();
      ctx.arc(P.x, P.y, u(30), Math.PI, Math.PI + theta);
      ctx.stroke();
      drawLabel(ctx, "θ", P.x - u(42), P.y + (theta < 0.5 ? u(12) : -u(9)), {
        bounds, color: angleFocus ? tokens.textBright : tokens.textDim, align: "center", font: tokens.fontHud,
      });

      // d, at the edge of the crystal
      const dx = crystal.x + u(5);
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1);
      ctx.beginPath();
      ctx.moveTo(dx, P.y);
      ctx.lineTo(dx, Q.y);
      ctx.stroke();
      drawLabel(ctx, `d = ${nm(D)}`, crystal.x, Q.y + u(17), {
        bounds, color: planesFocus ? tokens.textBright : tokens.textDim, font: tokens.fontHudSmall,
      });
      drawLabel(ctx, `2d sin θ = ${(extra / lambda).toFixed(2)} λ`, crystal.x + crystal.w, Q.y + u(17), {
        bounds, color: key === "extra" ? tokens.textBright : tokens.amber, align: "right", font: tokens.fontHudSmall,
      });
      drawLabel(ctx, t("rays"), crystal.x, crystal.y + u(8), {
        bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit",
      });

      // ── Graph
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const deg of [30, 60, 90]) {
        const p = toPx(deg, 0);
        ctx.moveTo(p.x, gy);
        ctx.lineTo(p.x, gy + gh);
      }
      for (const y of [0.5, 1]) {
        const p = toPx(0, y);
        ctx.moveTo(gx, p.y);
        ctx.lineTo(gx + gw, p.y);
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(key === "intensity" || planesFocus ? 2.6 : 1.6);
      ctx.beginPath();
      for (let i = 0; i <= SAMPLES; i++) {
        const deg = (90 * i) / SAMPLES;
        const p = toPx(deg, planesIntensity(D, deg * RAD, lambda, planes));
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();

      const here = toPx(thetaDeg, intensity);
      ctx.strokeStyle = angleFocus ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(angleFocus ? 1.5 : 1);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(here.x, gy);
      ctx.lineTo(here.x, gy + gh);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(here.x, here.y, u(4.5), 0, Math.PI * 2);
      ctx.fill();

      // Order numbers over the peaks, skipped where they would touch
      let lastX = -Infinity;
      for (const o of allOrders) {
        const x = toPx(o.deg, 0).x;
        if (x - lastX < u(16)) continue;
        lastX = x;
        drawLabel(ctx, String(o.n), x, gy - u(9), {
          bounds, color: key === "order" ? tokens.magenta : tokens.textDim, align: "center", font: tokens.fontHudSmall,
        });
      }
      for (const deg of [0, 30, 60, 90]) {
        drawLabel(ctx, `${deg}°`, toPx(deg, 0).x, gy + gh + u(12), {
          bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall,
        });
      }
      for (const y of [0, 0.5, 1]) {
        drawLabel(ctx, String(y), gx - u(6), toPx(0, y).y, {
          bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall,
        });
      }
      drawLabel(ctx, "θ", gx + gw * 0.83, gy + gh + u(12), {
        bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall,
      });
      drawLabel(ctx, t("reflected"), graph.x, graph.y + u(8), {
        bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit",
      });

      // Measurement guidelines while the pointer is on the graph
      const pt = hover.pointer;
      if (pt && pt.x >= gx && pt.x <= gx + gw && pt.y >= gy && pt.y <= gy + gh) {
        const deg = ((pt.x - gx) / gw) * 90;
        const val = planesIntensity(D, deg * RAD, lambda, planes);
        const p = toPx(deg, val);
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(gx, p.y);
        ctx.lineTo(p.x, p.y);
        ctx.lineTo(p.x, gy + gh);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(2);
        ctx.stroke();
        const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale };
        drawLabel(ctx, `${deg.toFixed(1)}°`, p.x, gy + gh - u(10), { ...plate, color: tokens.textBright, align: "center" });
        drawLabel(ctx, val.toFixed(2), gx + u(4), p.y - u(10), { ...plate, color: tokens.cyan });
      }
    },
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
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              { label: "2d sin θ", value: nm(extra), color: "var(--color-amber)", guideKey: "extra" },
              { label: "2d sin θ / λ", value: (extra / lambda).toFixed(2), guideKey: "order" },
              { label: t("intensity"), value: intensity.toFixed(2), color: "var(--color-cyan)", guideKey: "intensity" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="θ"
            ariaLabel={t("angle")}
            guideKey="angle"
            value={thetaDeg}
            min={THETA_MIN}
            max={THETA_MAX}
            step={0.1}
            onChange={setThetaDeg}
            display={`${thetaDeg.toFixed(1)}°`}
          />
          <SceneSlider
            label="λ"
            ariaLabel={t("wavelength")}
            guideKey="wavelength"
            value={lambdaNm}
            min={0.05}
            max={0.3}
            step={0.001}
            onChange={setLambdaNm}
            display={nm(lambda)}
          />
          <SceneSlider
            label="N"
            ariaLabel={t("planes")}
            guideKey="planes"
            value={planes}
            min={2}
            max={12}
            step={1}
            onChange={setPlanes}
            display={String(planes)}
          />
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[var(--color-fg-2)]">{t("goTo")}</span>
            {ORDERS.map((n) => {
              const deg = allOrders[n - 1]?.deg;
              const inRange = deg !== undefined && deg >= THETA_MIN && deg <= THETA_MAX;
              const target = inRange ? Math.round(deg * 10) / 10 : null;
              return (
                <Button
                  key={n}
                  disabled={target === null}
                  active={target !== null && Math.abs(thetaDeg - target) < 0.05}
                  onClick={() => target !== null && setThetaDeg(target)}
                >
                  {`n = ${n}`}
                </Button>
              );
            })}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
