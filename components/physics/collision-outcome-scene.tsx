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
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { headOnOutcome } from "@/lib/physics/elastic-scattering";

const MAX_HEIGHT = 500;
/** The ratio axis runs over 10^−2 … 10^2. */
const LOG_MIN = -2;
const LOG_MAX = 2;
/** Track length in units of the projectile's incoming speed × 1 s. */
const TRACK = 6;
/** Seconds shown after the hit, at most. */
const AFTER = 2.5;

const CURVES = ["projectile", "target", "share"] as const;
type CurveKey = (typeof CURVES)[number];

/** Mass of the target over mass of the projectile. */
const PRESETS = [
  // 45.93 g ball, 200 g driver head
  { key: "golf", ratio: 0.23 },
  { key: "equal", ratio: 1 },
  { key: "carbon", ratio: 12 },
] as const;

const signed = (v: number) =>
  Math.abs(v) < 0.005 ? "0.00" : `${v < 0 ? "−" : ""}${Math.abs(v).toFixed(2)}`;
const ratioText = (r: number) => (r < 1 ? r.toFixed(2) : r < 10 ? r.toFixed(1) : r.toFixed(0));

/**
 * Head-on elastic collision with a target at rest: what comes out for every
 * mass ratio from 1:100 to 100:1, with the collision itself played above.
 */
export function CollisionOutcomeScene() {
  const t = useTranslations("scenes.collisionOutcome");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.85,
    maxHeight: MAX_HEIGHT,
    minHeight: 400,
    initialWidth: 600,
    fullView: "fill",
  });
  /** log₁₀ of the mass ratio, so the slider runs like the axis. */
  const [logRatio, setLogRatio] = useState(0);
  const ratio = 10 ** logRatio;
  const outcome = headOnOutcome(ratio);
  const reducedMotion = useReducedMotion();
  /** The ratio was changed after the run ended and it has not been replayed. */
  const staleRunRef = useRef(false);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;

  // ---- Layout: the collision, two graphs, one ratio axis ----
  const left = u(46);
  const right = width - u(20);
  const plotW = right - left;
  const titleRow = u(22);
  const axisRow = u(40);
  const stripH = height * 0.23;
  const graphSpace = height - stripH - axisRow - 2 * titleRow;
  const velocity = { top: stripH + titleRow, h: graphSpace * 0.6, lo: -1.2, hi: 2.2 };
  const share = {
    top: velocity.top + velocity.h + titleRow,
    h: graphSpace * 0.4,
    lo: 0,
    hi: 1.1,
  };
  const panelOf = (key: CurveKey) => (key === "share" ? share : velocity);
  const toX = (log: number) => left + ((log - LOG_MIN) / (LOG_MAX - LOG_MIN)) * plotW;
  const toLog = (px: number) => LOG_MIN + ((px - left) / plotW) * (LOG_MAX - LOG_MIN);
  const toY = (key: CurveKey, value: number) => {
    const p = panelOf(key);
    return p.top + p.h - ((value - p.lo) / (p.hi - p.lo)) * p.h;
  };

  // ---- The collision, in units of incoming speed × seconds ----
  const unit = plotW / TRACK;
  const bodyMax = Math.min(o(20), stripH * 0.27);
  const radius = (mass: number) =>
    Math.max(u(4), bodyMax * Math.cbrt(mass / Math.max(1, ratio)));
  const rP = radius(1);
  const rT = radius(ratio);
  const trackY = stripH * 0.66;
  const contactX = left + plotW * 0.48;
  const xP0 = left + rP;
  const tHit = Math.max(0, (contactX - rP - xP0) / unit);
  let after = AFTER;
  if (outcome.target > 0) {
    after = Math.min(after, (right - rT - (contactX + rT)) / (outcome.target * unit));
  }
  if (outcome.projectile < -0.01) {
    after = Math.min(after, (contactX - rP - xP0) / (-outcome.projectile * unit));
  }
  after = Math.max(0.2, after);
  const bodiesAt = (time: number) => {
    const dt = time - tHit;
    return dt < 0
      ? { xP: xP0 + time * unit, xT: contactX + rT, vP: 1, vT: 0 }
      : {
          xP: contactX - rP + outcome.projectile * dt * unit,
          xT: contactX + rT + outcome.target * dt * unit,
          vP: outcome.projectile,
          vT: outcome.target,
        };
  };

  const getTimeRef = useRef<() => number>(() => 0);
  /** The graph curve a point of the canvas is about. */
  const curveAt = (px: number, py: number): CurveKey | null => {
    if (px < left || px > right) return null;
    if (py >= share.top - titleRow && py <= share.top + share.h) return "share";
    if (py >= velocity.top && py <= velocity.top + velocity.h) {
      const out = headOnOutcome(10 ** toLog(px));
      const dP = Math.abs(py - toY("projectile", out.projectile));
      const dT = Math.abs(py - toY("target", out.target));
      return dP <= dT ? "projectile" : "target";
    }
    return null;
  };
  const hover = useSceneHover(canvasRef, (px, py) => {
    if (py < stripH) {
      const b = bodiesAt(getTimeRef.current());
      if (Math.hypot(px - b.xP, py - trackY) <= rP + u(9)) return "projectile";
      if (Math.hypot(px - b.xT, py - trackY) <= rT + u(9)) return "target";
      return null;
    }
    if (py > share.top + share.h) return "ratio";
    return curveAt(px, py);
  });
  const { activeKey, pointer } = hover;
  const focusCurve = CURVES.find((k) => k === activeKey) ?? null;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: tHit + after,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const colors: Record<CurveKey, string> = {
        projectile: tokens.amber,
        target: tokens.cyan,
        share: tokens.mint,
      };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;

      // ---- The collision ----
      const b = bodiesAt(time);
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(left, trackY);
      ctx.lineTo(right, trackY);
      ctx.stroke();
      drawLabel(ctx, time < tHit ? t("before") : t("after"), left, u(12), {
        bounds,
        color: activeKey === "scrub" ? tokens.cyan : tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      });
      const body = (x: number, r: number, v: number, key: "projectile" | "target") => {
        ctx.fillStyle = colors[key];
        ctx.beginPath();
        ctx.arc(x, trackY, r, 0, Math.PI * 2);
        ctx.fill();
        if (focusCurve === key) drawFocusRing(ctx, x, trackY, r + u(5), colors[key], scale);
        if (Math.abs(v) > 0.02) {
          // Two heights, so the arrows cannot cover each other.
          const y = trackY - Math.max(rP, rT) - u(key === "target" ? 16 : 7);
          const x1 = Math.min(Math.max(x + v * o(34), u(6)), width - u(6));
          drawArrow(ctx, x, y, x1, y, colors[key], u(2), Math.min(u(8), Math.abs(x1 - x)));
        }
      };
      body(b.xP, rP, b.vP, "projectile");
      body(b.xT, rT, b.vT, "target");

      // ---- Graphs ----
      const frame = (
        p: { top: number; h: number },
        title: string,
        key: CurveKey,
        ticks: { value: number; label: string }[],
      ) => {
        ctx.lineWidth = 1;
        ctx.strokeStyle = tokens.grid;
        ctx.beginPath();
        for (let log = LOG_MIN + 1; log < LOG_MAX; log++) {
          ctx.moveTo(toX(log), p.top);
          ctx.lineTo(toX(log), p.top + p.h);
        }
        for (const tick of ticks) {
          ctx.moveTo(left, toY(key, tick.value));
          ctx.lineTo(right, toY(key, tick.value));
        }
        ctx.stroke();
        ctx.strokeStyle = tokens.axes;
        ctx.beginPath();
        ctx.moveTo(left, p.top);
        ctx.lineTo(left, p.top + p.h);
        ctx.moveTo(left, toY(key, 0));
        ctx.lineTo(right, toY(key, 0));
        ctx.stroke();
        for (const tick of ticks) {
          drawLabel(ctx, tick.label, left - u(6), toY(key, tick.value), {
            ...small,
            align: "right",
          });
        }
        drawLabel(ctx, title, left, p.top - titleRow / 2, {
          bounds,
          color: tokens.textDim,
          font: tokens.fontLabel,
          direction: "inherit",
        });
      };
      frame(
        velocity,
        t("velocityAxis"),
        "projectile",
        [-1, 0, 1, 2].map((value) => ({ value, label: value < 0 ? `−${-value}` : String(value) })),
      );
      frame(
        share,
        t("shareAxis"),
        "share",
        [0, 0.5, 1].map((value) => ({ value, label: `${value * 100}%` })),
      );

      for (const key of CURVES) {
        ctx.strokeStyle = colors[key];
        ctx.lineWidth = u(focusCurve === key ? 3 : 2);
        ctx.globalAlpha = focusCurve !== null && focusCurve !== key ? 0.35 : 1;
        ctx.beginPath();
        for (let i = 0; i <= 160; i++) {
          const log = LOG_MIN + (i / 160) * (LOG_MAX - LOG_MIN);
          const y = toY(key, headOnOutcome(10 ** log)[key]);
          if (i === 0) ctx.moveTo(toX(log), y);
          else ctx.lineTo(toX(log), y);
        }
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // The chosen ratio, through both graphs.
      const markX = toX(logRatio);
      const ratioFocused = activeKey === "ratio";
      ctx.strokeStyle = ratioFocused ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(ratioFocused ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(markX, velocity.top);
      ctx.lineTo(markX, velocity.top + velocity.h);
      ctx.moveTo(markX, share.top);
      ctx.lineTo(markX, share.top + share.h);
      ctx.stroke();
      ctx.setLineDash([]);
      for (const key of CURVES) {
        ctx.fillStyle = colors[key];
        ctx.beginPath();
        ctx.arc(markX, toY(key, outcome[key]), u(focusCurve === key ? 6 : 4.5), 0, Math.PI * 2);
        ctx.fill();
      }

      // Ratio axis: one number per power of ten.
      const axisY = share.top + share.h + u(11);
      for (let log = LOG_MIN; log <= LOG_MAX; log++) {
        drawLabel(ctx, String(10 ** log), toX(log), axisY, { ...small, align: "center" });
      }
      drawLabel(ctx, t("ratioAxis"), (left + right) / 2, axisY + u(17), {
        bounds,
        color: ratioFocused ? tokens.cyan : tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
        direction: "inherit",
      });

      // Measurement guidelines on the curve nearest the pointer.
      const measured = pointer ? curveAt(pointer.x, pointer.y) : null;
      if (pointer && measured) {
        const log = toLog(pointer.x);
        const value = headOnOutcome(10 ** log)[measured];
        const y = toY(measured, value);
        const p = panelOf(measured);
        ctx.strokeStyle = colors[measured];
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(pointer.x, y);
        ctx.lineTo(pointer.x, p.top + p.h);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(2);
        ctx.stroke();
        const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
        drawLabel(
          ctx,
          measured === "share" ? `${(value * 100).toFixed(1)}%` : signed(value),
          left - u(4),
          y,
          { ...plate, color: colors[measured], align: "right" },
        );
        drawLabel(ctx, ratioText(10 ** log), pointer.x, p.top + p.h - u(3), {
          ...plate,
          color: tokens.textBright,
          align: "center",
          baseline: "bottom",
        });
      }
    },
  });
  getTimeRef.current = playback.getTime;

  // A new ratio never restarts a run in progress. A finished one is played
  // again once, when the reader lets go of the slider or presses a preset.
  const showAgain = () => {
    if (reducedMotion) playback.seek(0);
    else playback.replay();
  };
  const changeRatio = (log: number) => {
    if (log === logRatio) return;
    setLogRatio(log);
    if (playback.status === "ended") staleRunRef.current = true;
  };
  const commit = () => {
    if (!staleRunRef.current) return;
    staleRunRef.current = false;
    if (playback.status === "ended") showAgain();
  };
  const pick = (value: number) => {
    setLogRatio(Math.log10(value));
    if (playback.status === "ended") showAgain();
  };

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
                label: t("projectile"),
                value: `${signed(outcome.projectile)} v₀`,
                color: "var(--color-amber)",
                guideKey: "projectile",
              },
              {
                label: t("target"),
                value: `${signed(outcome.target)} v₀`,
                color: "var(--color-cyan)",
                guideKey: "target",
              },
              {
                label: t("share"),
                value: `${(outcome.share * 100).toFixed(1)}%`,
                color: "var(--color-mint)",
                guideKey: "share",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("ratio")}
            guideKey="ratio"
            value={logRatio}
            min={LOG_MIN}
            max={LOG_MAX}
            step={0.01}
            onChange={changeRatio}
            onCommit={commit}
            display={ratioText(ratio)}
          />
          <div className="flex flex-wrap items-center gap-2">
            {PRESETS.map((preset) => (
              <Button
                key={preset.key}
                active={Math.abs(logRatio - Math.log10(preset.ratio)) < 1e-9}
                onClick={() => pick(preset.ratio)}
              >
                {t(preset.key)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
