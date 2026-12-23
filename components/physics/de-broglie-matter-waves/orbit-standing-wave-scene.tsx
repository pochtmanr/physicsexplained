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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { LinkRow } from "@/components/physics/the-photoelectric-effect/link-row";
import { orbitLapAverage } from "@/lib/physics/quantum/matter-scale";
import { orbitClosure, orbitWavelength } from "@/lib/physics/quantum/matter-waves";
import { formatLength } from "./format";

const LAPS = 12;
/** Scene seconds per lap. The first lap is already there at the start. */
const LAP_TIME = 0.6;
const W_MIN = 1;
const W_MAX = 6;
const EXAMPLES = [3, 3.1, 3.5] as const;
const TAU = 2 * Math.PI;

function lapsAt(time: number) {
  const progress = time / LAP_TIME + 1e-6;
  const done = Math.min(LAPS, 1 + Math.floor(progress));
  return { done, part: done < LAPS ? progress - Math.floor(progress) : 0 };
}

/**
 * FIG.06c — a wave wrapped round a circular orbit, lap after lap. Every lap is
 * drawn faintly and the average of the finished laps boldly; beside it, what is
 * left of the average for every number of waves per lap. Whole numbers survive,
 * everything else cancels, and more laps make the choice sharper.
 */
export function OrbitStandingWaveScene() {
  const t = useTranslations("scenes.orbitStandingWave");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 440,
    minHeight: 420,
    initialWidth: 640,
    fullView: "fill",
  });
  const [waves, setWaves] = useState(3.1);

  const u = (n: number) => n * tokens.scale;
  const pad = u(14);
  const wide = width >= 560;
  const zoneA = wide
    ? { x: pad, y: pad, w: width * 0.52 - pad * 1.5, h: height - pad * 2 }
    : { x: pad, y: pad, w: width - pad * 2, h: height * 0.6 - pad * 1.5 };
  const zoneB = wide
    ? { x: width * 0.52 + pad, y: pad, w: width * 0.48 - pad * 2, h: height - pad * 2 }
    : { x: pad, y: height * 0.6 + pad * 0.5, w: width - pad * 2, h: height * 0.4 - pad * 1.5 };
  const titleH = u(20);
  const cx = zoneA.x + zoneA.w / 2;
  const cy = zoneA.y + titleH + (zoneA.h - titleH) / 2;
  const outer = Math.min(zoneA.w, zoneA.h - titleH) / 2 - u(4);
  const R = outer / 1.3;
  const amp = R * 0.28;

  const gx = zoneB.x + u(36);
  const gw = zoneB.w - u(36) - u(6);
  const gy = zoneB.y + titleH + u(10);
  const gh = Math.min(zoneB.y + zoneB.h - u(34) - gy, gw * 1.1);
  const bx = (w: number) => gx + ((w - W_MIN) / (W_MAX - W_MIN)) * gw;
  const by = (left: number) => gy + (1 - left) * gh;

  const hover = useSceneHover(canvasRef, (px, py) => {
    const d = Math.hypot(px - cx, py - cy);
    if (d < outer + u(4) && d > R - amp - u(6)) {
      const theta = (Math.atan2(px - cx, cy - py) + TAU) % TAU;
      const { done } = lapsAt(playback.getTime());
      const line = R + amp * orbitLapAverage(waves, done, theta);
      return Math.abs(d - line) < u(8) ? "left" : "laps";
    }
    if (px >= gx && px <= gx + gw && py >= gy - u(6) && py <= gy + gh + u(6)) {
      return Math.abs(px - bx(waves)) < u(7) ? "waves" : "left";
    }
    return null;
  });
  const key = hover.activeKey;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: (LAPS - 1) * LAP_TIME,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = tokens.fontHudSmall;
      const { done, part } = lapsAt(time);

      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (wide) {
        ctx.moveTo(width * 0.52, pad);
        ctx.lineTo(width * 0.52, height - pad);
      } else {
        ctx.moveTo(pad, height * 0.6);
        ctx.lineTo(width - pad, height * 0.6);
      }
      ctx.stroke();

      // ── The orbit, clockwise from the top, where every lap begins.
      drawLabel(ctx, t("orbit"), zoneA.x, zoneA.y + u(6), {
        bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit",
      });
      ctx.strokeStyle = tokens.axes;
      ctx.setLineDash([u(3), u(4)]);
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.moveTo(cx, cy - R - amp);
      ctx.lineTo(cx, cy - R + amp);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(cx, cy, u(4), 0, TAU);
      ctx.fill();

      const point = (theta: number, value: number) => {
        const r = R + amp * value;
        return { x: cx + r * Math.sin(theta), y: cy - r * Math.cos(theta) };
      };
      const ring = (value: (theta: number) => number, end: number) => {
        ctx.beginPath();
        const n = Math.max(2, Math.ceil(240 * end));
        for (let i = 0; i <= n; i++) {
          const theta = (TAU * end * i) / n;
          const p = point(theta, value(theta));
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      };
      const lap = (j: number) => (theta: number) => Math.cos(waves * (theta + TAU * j));
      ctx.strokeStyle = hexToRgba(tokens.cyan, key === "laps" ? 0.75 : 0.35);
      ctx.lineWidth = u(1);
      for (let j = 0; j < done; j++) ring(lap(j), 1);
      if (part > 0.01) {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1.5);
        ring(lap(done), part);
        const head = point(TAU * part, lap(done)(TAU * part));
        ctx.fillStyle = tokens.cyan;
        ctx.beginPath();
        ctx.arc(head.x, head.y, u(3.5), 0, TAU);
        ctx.fill();
      }
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(key === "left" ? 3.5 : 2.5);
      ring((theta) => orbitLapAverage(waves, done, theta), 1);

      // ── What is left, for every number of waves per lap.
      drawLabel(ctx, t("graph", { laps: done }), zoneB.x, zoneB.y + u(6), {
        bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit",
      });
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let n = W_MIN; n <= W_MAX; n++) {
        ctx.moveTo(bx(n), gy);
        ctx.lineTo(bx(n), gy + gh);
      }
      for (const y of [0.5, 1]) {
        ctx.moveTo(gx, by(y));
        ctx.lineTo(gx + gw, by(y));
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();
      const wx = bx(waves);
      const left = orbitClosure(waves, done);
      ctx.strokeStyle = key === "waves" ? tokens.textBright : tokens.axes;
      ctx.lineWidth = u(key === "waves" ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(wx, gy + gh);
      ctx.lineTo(wx, gy);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(key === "left" ? 2.5 : 1.75);
      ctx.beginPath();
      for (let i = 0; i <= 600; i++) {
        const w = W_MIN + ((W_MAX - W_MIN) * i) / 600;
        const y = by(orbitClosure(w, done));
        if (i === 0) ctx.moveTo(bx(w), y);
        else ctx.lineTo(bx(w), y);
      }
      ctx.stroke();
      ctx.fillStyle = tokens.magenta;
      ctx.beginPath();
      ctx.arc(wx, by(left), u(5), 0, TAU);
      ctx.fill();
      if (key === "left") drawFocusRing(ctx, wx, by(left), u(10), tokens.magenta, tokens.scale);

      for (let n = W_MIN; n <= W_MAX; n++) {
        drawLabel(ctx, String(n), bx(n), gy + gh + u(11), { bounds, color: tokens.textLabel, font: small, align: "center" });
      }
      for (const [y, text] of [[0, "0"], [0.5, "50%"], [1, "100%"]] as const) {
        drawLabel(ctx, text, gx - u(5), by(y), { bounds, color: tokens.textLabel, font: small, align: "right" });
      }
      drawLabel(ctx, t("wavesAxis"), gx + gw, gy + gh + u(27), {
        bounds, color: tokens.textLabel, font: small, align: "right", direction: "inherit",
      });

      const p = hover.pointer;
      if (p && p.x >= gx && p.x <= gx + gw && p.y >= gy && p.y <= gy + gh) {
        const w = W_MIN + ((p.x - gx) / gw) * (W_MAX - W_MIN);
        const value = orbitClosure(w, done);
        ctx.strokeStyle = tokens.magenta;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(gx, by(value));
        ctx.lineTo(p.x, by(value));
        ctx.lineTo(p.x, gy + gh);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(p.x, by(value), u(4.5), 0, TAU);
        ctx.fill();
        ctx.stroke();
        drawLabel(ctx, `${(value * 100).toFixed(0)}%`, gx + u(4), by(value), {
          bounds, color: tokens.magenta, font: small, plate: tokens.bg1, scale: tokens.scale,
        });
        drawLabel(ctx, w.toFixed(2), p.x, gy + gh - u(10), {
          bounds, color: tokens.textBright, font: small, align: "center", plate: tokens.bg1, scale: tokens.scale,
        });
      }
    },
  });

  const { done } = lapsAt(playback.time);
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("laps"), value: done, color: "var(--color-cyan)", guideKey: "laps" },
              { label: t("left"), value: `${(orbitClosure(waves, done) * 100).toFixed(1)}%`, color: "var(--color-magenta)", guideKey: "left" },
              { label: "L", value: `${waves.toFixed(2)} h/2π`, guideKey: "momentum" },
              { label: "λ", value: formatLength(orbitWavelength(waves)), guideKey: "wavelength" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="n"
            ariaLabel={t("waves")}
            guideKey="waves"
            value={waves}
            min={W_MIN}
            max={W_MAX}
            step={0.01}
            onChange={setWaves}
            display={waves.toFixed(2)}
          />
          <LinkRow guideKey="examples">
            {EXAMPLES.map((w) => (
              <Button key={w} active={Math.abs(waves - w) < 0.005} onClick={() => setWaves(w)}>
                {`n = ${w}`}
              </Button>
            ))}
          </LinkRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
