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
  drawFocusRing,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  CREST_LAG,
  GROUP_PERIODS,
  GROUP_SIGMA,
  waterGroup,
  waterGroupVelocity,
  waterOmega,
} from "@/lib/physics/quantum/dispersion-figures";

const SCREEN_SECONDS = 12;
// Ends of the strip and of the graph's position axis, in wavelengths.
const STRIP = { min: -5, max: 13 };
const GRAPH = { min: -4, max: 11 };
const metres = (v: number) => `${v < 9.95 ? v.toFixed(1) : v.toFixed(0)} m`;

/** A group of water waves: crests run through it in deep water and keep pace with it in shallow. */
export function WaterWaveGroupScene() {
  const t = useTranslations("scenes.waterWaveGroup");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.7,
    maxHeight: 490,
    minHeight: 430,
    initialWidth: 600,
    fullView: "fill",
  });
  const [lambda, setLambda] = useState(150);
  /** log₁₀ of the depth in metres. */
  const [logDepth, setLogDepth] = useState(Math.log10(200));

  const depth = 10 ** logDepth;
  const k = (2 * Math.PI) / lambda;
  const omega = waterOmega(k, depth);
  const period = (2 * Math.PI) / omega;
  const run = GROUP_PERIODS * period;
  const crestSpeed = omega / k;
  const groupSpeed = waterGroupVelocity(k, depth);
  const crestAt = (time: number) => -CREST_LAG * lambda + crestSpeed * time;
  const groupAt = (time: number) => groupSpeed * time;

  const u = (n: number) => n * tokens.scale;
  const free = height - u(24 + 20 + 26 + 22);
  const strip = { x: u(12), y: u(24), w: width - u(24), h: free * 0.36 };
  const graph = { x: u(44), y: strip.y + strip.h + u(46), w: width - u(44 + 14), h: free * 0.64 };
  const stripX = (m: number) => strip.x + ((m / lambda - STRIP.min) / (STRIP.max - STRIP.min)) * strip.w;
  const graphX = (time: number) => graph.x + (time / run) * graph.w;
  const graphY = (m: number) => graph.y + graph.h - ((m / lambda - GRAPH.min) / (GRAPH.max - GRAPH.min)) * graph.h;

  const hover = useSceneHover(canvasRef, (px, py) => {
    const time = (playback.getTime() / SCREEN_SECONDS) * run;
    if (py >= strip.y && py <= strip.y + strip.h) {
      if (Math.abs(px - stripX(crestAt(time))) < u(9)) return "crestSpeed";
      return Math.abs(px - stripX(groupAt(time))) < stripX(2 * GROUP_SIGMA * lambda) - stripX(0) ? "groupSpeed" : null;
    }
    if (px < graph.x || px > graph.x + graph.w || py < graph.y || py > graph.y + graph.h) return null;
    const at = ((px - graph.x) / graph.w) * run;
    const dGroup = Math.abs(py - graphY(groupAt(at)));
    const dCrest = Math.abs(py - graphY(crestAt(at)));
    if (Math.min(dGroup, dCrest) > u(12)) return null;
    return dGroup <= dCrest ? "groupSpeed" : "crestSpeed";
  });
  const key = hover.activeKey;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: SCREEN_SECONDS,
    draw: (screenTime) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, font: tokens.fontHudSmall, scale: tokens.scale };
      const heading = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" as const };
      const time = (screenTime / SCREEN_SECONDS) * run;
      const crest = crestAt(time);
      const group = groupAt(time);
      const onGroup = key === "groupSpeed" || key === "ratio";
      const onCrest = key === "crestSpeed" || key === "ratio";

      // ── The water now.
      const mid = strip.y + strip.h / 2;
      const amp = strip.h / 2 - u(10);
      const xTicks = niceTicks(STRIP.min * lambda, STRIP.max * lambda, 5);
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const x of xTicks.ticks) {
        ctx.moveTo(stripX(x), strip.y);
        ctx.lineTo(stripX(x), strip.y + strip.h);
      }
      ctx.moveTo(strip.x, mid);
      ctx.lineTo(strip.x + strip.w, mid);
      ctx.stroke();
      const n = Math.ceil(strip.w);
      const xs = Array.from({ length: n + 1 }, (_, i) => (STRIP.min + (i / n) * (STRIP.max - STRIP.min)) * lambda);
      const wave = waterGroup(xs, time, lambda, depth);
      const path = (value: (s: { re: number; envelope: number }) => number) => {
        ctx.beginPath();
        wave.forEach((s, i) => {
          const px = strip.x + (i / n) * strip.w;
          if (i === 0) ctx.moveTo(px, mid - amp * value(s));
          else ctx.lineTo(px, mid - amp * value(s));
        });
      };
      path((s) => s.re);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(key === "wavelength" ? 3 : 1.8);
      ctx.stroke();
      ctx.lineTo(strip.x + strip.w, strip.y + strip.h);
      ctx.lineTo(strip.x, strip.y + strip.h);
      ctx.closePath();
      ctx.fillStyle = hexToRgba(tokens.cyan, 0.12);
      ctx.fill();
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(onGroup ? 3 : 1.6);
      path((s) => s.envelope);
      ctx.stroke();
      path((s) => -s.envelope);
      ctx.stroke();

      // Centre of the group: a triangle on the strip's floor. Marked crest: a dot on it.
      const tri = (x: number, y: number, r: number) => {
        ctx.fillStyle = tokens.amber;
        ctx.beginPath();
        ctx.moveTo(x, y - r);
        ctx.lineTo(x + r, y + r);
        ctx.lineTo(x - r, y + r);
        ctx.closePath();
        ctx.fill();
      };
      const dot = (x: number, y: number) => {
        ctx.fillStyle = tokens.magenta;
        ctx.beginPath();
        ctx.arc(x, y, u(4.5), 0, Math.PI * 2);
        ctx.fill();
      };
      tri(stripX(group), strip.y + strip.h - u(3), u(5));
      const crestY = mid - amp * waterGroup([crest], time, lambda, depth)[0].re;
      dot(stripX(crest), crestY);
      if (onCrest) drawFocusRing(ctx, stripX(crest), crestY, u(10), tokens.magenta, tokens.scale);

      // ── Position against time.
      const tTicks = niceTicks(0, run, 5);
      const yTicks = niceTicks(GRAPH.min * lambda, GRAPH.max * lambda, 5);
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const s of tTicks.ticks) {
        ctx.moveTo(graphX(s), graph.y);
        ctx.lineTo(graphX(s), graph.y + graph.h);
      }
      for (const x of yTicks.ticks) {
        ctx.moveTo(graph.x, graphY(x));
        ctx.lineTo(graph.x + graph.w, graphY(x));
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.strokeRect(graph.x, graph.y, graph.w, graph.h);

      const line = (at: (time: number) => number, color: string, on: boolean, faded: boolean) => {
        ctx.lineWidth = u(on ? 3 : 2);
        const stroke = (t0: number, t1: number, alpha: number) => {
          ctx.strokeStyle = hexToRgba(color, alpha);
          ctx.beginPath();
          ctx.moveTo(graphX(t0), graphY(at(t0)));
          ctx.lineTo(graphX(t1), graphY(at(t1)));
          ctx.stroke();
        };
        // What has happened is solid, what is to come is faint.
        stroke(0, time, faded ? 0.35 : 1);
        stroke(time, run, faded ? 0.2 : 0.4);
      };
      line(groupAt, tokens.amber, onGroup, onCrest && !onGroup);
      line(crestAt, tokens.magenta, onCrest, onGroup && !onCrest);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(graphX(time), graph.y);
      ctx.lineTo(graphX(time), graph.y + graph.h);
      ctx.stroke();
      ctx.setLineDash([]);
      tri(graphX(time), graphY(group), u(5));
      dot(graphX(time), graphY(crest));

      // ── Labels. The lower line is named early in the run, where the two are
      // far apart; the upper one near the end.
      drawLabel(ctx, t("strip"), strip.x, u(12), heading);
      drawLabel(ctx, t("graph"), u(12), graph.y - u(12), heading);
      const num = (v: number, step: number) => formatTick(v, step).replace("-", "−");
      for (const x of xTicks.ticks)
        drawLabel(ctx, num(x, xTicks.step), stripX(x), strip.y + strip.h + u(10), { ...small, color: tokens.textLabel, align: "center" });
      for (const x of yTicks.ticks)
        drawLabel(ctx, num(x, yTicks.step), graph.x - u(6), graphY(x), { ...small, color: tokens.textLabel, align: "right" });
      for (const s of tTicks.ticks)
        drawLabel(ctx, num(s, tTicks.step), graphX(s), graph.y + graph.h + u(11), { ...small, color: tokens.textLabel, align: "center" });
      const name = (text: string, at: (time: number) => number, color: string, s: number, above: boolean) =>
        drawLabel(ctx, text, graphX(s * run) + (above ? -u(6) : u(8)), graphY(at(s * run)) + (above ? -u(14) : u(14)), {
          ...small,
          color,
          align: above ? "right" : "left",
          plate: tokens.bg,
          direction: "inherit",
        });
      name(t("group"), groupAt, tokens.amber, 0.3, true);
      name(t("crest"), crestAt, tokens.magenta, 0.2, false);

      // Measurement guidelines.
      const p = hover.pointer;
      if (p && p.x >= graph.x && p.x <= graph.x + graph.w && p.y >= graph.y && p.y <= graph.y + graph.h) {
        const at = ((p.x - graph.x) / graph.w) * run;
        const useCrest = Math.abs(p.y - graphY(crestAt(at))) < Math.abs(p.y - graphY(groupAt(at)));
        const x = useCrest ? crestAt(at) : groupAt(at);
        const color = useCrest ? tokens.magenta : tokens.amber;
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(graph.x, graphY(x));
        ctx.lineTo(p.x, graphY(x));
        ctx.lineTo(p.x, graph.y + graph.h);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.lineWidth = u(2);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(p.x, graphY(x), u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawLabel(ctx, `${x.toFixed(0).replace("-", "−")} m`, graph.x + u(4), graphY(x) - u(10), { ...small, color, plate: tokens.bg1 });
        drawLabel(ctx, `${at.toFixed(0)} s`, p.x, graph.y + graph.h - u(10), {
          ...small,
          color: tokens.textBright,
          align: "center",
          plate: tokens.bg1,
        });
      }
    },
  });

  const now = (playback.time / SCREEN_SECONDS) * run;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="clock" note={t("clock", { s: (run / SCREEN_SECONDS).toFixed(1) })} noteKey="clock" />
          <SceneReadout
            items={[
              { label: t("elapsed"), value: `${now.toFixed(0)} s`, guideKey: "clock" },
              { label: t("groupSpeed"), value: `${groupSpeed.toFixed(1)} m/s`, color: "var(--color-amber)", guideKey: "groupSpeed" },
              { label: t("crestSpeed"), value: `${crestSpeed.toFixed(1)} m/s`, color: "var(--color-magenta)", guideKey: "crestSpeed" },
              { label: t("ratio"), value: (groupSpeed / crestSpeed).toFixed(2), guideKey: "ratio" },
              { label: t("period"), value: `${period.toFixed(1)} s`, guideKey: "period" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("depth")}
            guideKey="depth"
            value={logDepth}
            min={Math.log10(2)}
            max={Math.log10(200)}
            step={0.02}
            onChange={setLogDepth}
            display={metres(depth)}
          />
          <SceneSlider
            label={t("wavelength")}
            guideKey="wavelength"
            value={lambda}
            min={50}
            max={250}
            step={10}
            onChange={setLambda}
            display={metres(lambda)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
