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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { SPREADING_BODIES, relativeDensity, timeToWidth, type SpreadingBody } from "@/lib/physics/quantum/packet-figures";
import { doublingTime, packetWidth, speedSpread } from "@/lib/physics/quantum/wave-packet";
import { ChoiceRow } from "./choice-row";
import { YEAR, formatLength, formatSpeed, formatTime } from "./format";

const BODIES: readonly SpreadingBody[] = ["electron", "c60", "dust"];
// Powers of ten on the axes: seconds across, metres up.
const T_LOG = { min: -18, max: 18 };
const W_LOG = { min: -11.7, max: 1 };
const WIDTH_TICKS: readonly [number, string][] = [[-10, "0.1 nm"], [-8, "10 nm"], [-6, "1 µm"], [-3, "1 mm"], [0, "1 m"]];
const LOG_YEAR = Math.log10(YEAR);
/** The strip shows this many starting widths either side of the centre. */
const STRIP_SIGMAS = 8;

/** FIG.09c — how fast three free packets widen, on logarithmic axes. Static. */
export function PacketSpreadingScene() {
  const t = useTranslations("scenes.packetSpreading");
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
  const [body, setBody] = useState<SpreadingBody>("electron");
  /** log₁₀ of the elapsed time in seconds. */
  const [logT, setLogT] = useState(-15);
  /** log₂ of the starting width against the body's own. */
  const [logStart, setLogStart] = useState(0);

  const { mass } = SPREADING_BODIES[body];
  const sigma0 = SPREADING_BODIES[body].sigma0 * 2 ** logStart;
  const time = 10 ** logT;
  const sigma = packetWidth(sigma0, mass, time);
  const doubling = doublingTime(sigma0, mass);
  const startOf = (b: SpreadingBody) => (b === body ? sigma0 : SPREADING_BODIES[b].sigma0);
  const widthOf = (b: SpreadingBody, at: number) => packetWidth(startOf(b), SPREADING_BODIES[b].mass, at);

  const u = (n: number) => n * tokens.scale;
  const free = height - u(24 + 20 + 28 + 22);
  const strip = { x: u(12), y: u(24), w: width - u(24), h: free * 0.24 };
  const graph = { x: u(54), y: strip.y + strip.h + u(48), w: width - u(54 + 16), h: free * 0.76 };
  const tPx = (log: number) => graph.x + ((log - T_LOG.min) / (T_LOG.max - T_LOG.min)) * graph.w;
  const wPx = (metres: number) => graph.y + graph.h - ((Math.log10(metres) - W_LOG.min) / (W_LOG.max - W_LOG.min)) * graph.h;
  const inGraph = (x: number, y: number) => x >= graph.x && x <= graph.x + graph.w && y >= graph.y && y <= graph.y + graph.h;
  const logAt = (px: number) => T_LOG.min + ((px - graph.x) / graph.w) * (T_LOG.max - T_LOG.min);

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (py >= strip.y && py <= strip.y + strip.h) return "width";
    if (!inGraph(px, py)) return null;
    if (Math.hypot(px - tPx(Math.log10(doubling)), py - wPx(2 * sigma0)) < u(10)) return "doubling";
    if (Math.hypot(px - tPx(logT), py - wPx(sigma)) < u(10)) return "width";
    if (Math.abs(py - wPx(widthOf(body, 10 ** logAt(px)))) < u(10)) return logAt(px) > Math.log10(doubling) ? "speedSpread" : "start";
    return Math.abs(px - tPx(logT)) < u(6) ? "time" : null;
  });
  const key = hover.activeKey;
  const year = t("year");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, scale: tokens.scale };
    const heading = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" as const };

    // ── |ψ|² now, over the starting shape.
    const floor = strip.y + strip.h;
    const stripPx = (sigmas: number) => strip.x + ((sigmas + STRIP_SIGMAS) / (2 * STRIP_SIGMAS)) * strip.w;
    const profile = (at: number) => {
      ctx.beginPath();
      for (let px = 0; px <= strip.w; px++) {
        const x = ((px / strip.w) * 2 - 1) * STRIP_SIGMAS * sigma0;
        const y = floor - (strip.h - u(4)) * relativeDensity(x, at, sigma0, mass);
        if (px === 0) ctx.moveTo(strip.x, y);
        else ctx.lineTo(strip.x + px, y);
      }
    };
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(strip.x, floor);
    ctx.lineTo(strip.x + strip.w, floor);
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.setLineDash([u(3), u(3)]);
    ctx.lineWidth = u(key === "start" ? 2.5 : 1.2);
    profile(0);
    ctx.stroke();
    ctx.setLineDash([]);
    profile(time);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(key === "width" ? 3 : 2);
    ctx.stroke();
    ctx.lineTo(strip.x + strip.w, floor);
    ctx.lineTo(strip.x, floor);
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.14);
    ctx.fill();

    // ── Width against time, both logarithmic.
    const roomy = graph.w >= u(420);
    const timeTicks: readonly [number, string][] = roomy
      ? [[-18, "1 as"], [-15, "1 fs"], [-12, "1 ps"], [-9, "1 ns"], [-6, "1 µs"], [-3, "1 ms"], [0, "1 s"], [Math.log10(3600), "1 h"], [LOG_YEAR, `1 ${year}`], [LOG_YEAR + 6, `10⁶ ${year}`]]
      : [[-15, "1 fs"], [-9, "1 ns"], [0, "1 s"], [LOG_YEAR, `1 ${year}`], [LOG_YEAR + 9, `10⁹ ${year}`]];
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const [log] of timeTicks) {
      ctx.moveTo(tPx(log), graph.y);
      ctx.lineTo(tPx(log), graph.y + graph.h);
    }
    for (const [log] of WIDTH_TICKS) {
      ctx.moveTo(graph.x, wPx(10 ** log));
      ctx.lineTo(graph.x + graph.w, wPx(10 ** log));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.strokeRect(graph.x, graph.y, graph.w, graph.h);

    ctx.save();
    ctx.beginPath();
    ctx.rect(graph.x, graph.y, graph.w, graph.h);
    ctx.clip();
    for (const b of BODIES) {
      const on = b === body;
      ctx.strokeStyle = on ? tokens.cyan : hexToRgba(tokens.textDim, 0.55);
      ctx.lineWidth = u(on ? (key === "speedSpread" || key === "body" ? 3 : 2.2) : 1.4);
      ctx.beginPath();
      for (let px = 0; px <= graph.w; px++) {
        const y = wPx(widthOf(b, 10 ** logAt(graph.x + px)));
        if (px === 0) ctx.moveTo(graph.x, y);
        else ctx.lineTo(graph.x + px, y);
      }
      ctx.stroke();
    }
    ctx.strokeStyle = key === "time" ? tokens.textBright : tokens.axes;
    ctx.lineWidth = key === "time" ? u(1.5) : 1;
    ctx.setLineDash([u(2), u(3)]);
    ctx.beginPath();
    ctx.moveTo(tPx(logT), graph.y);
    ctx.lineTo(tPx(logT), graph.y + graph.h);
    ctx.stroke();
    ctx.setLineDash([]);

    // Doubling time: a hollow square on the curve. The chosen moment: a dot.
    const dx = tPx(Math.log10(doubling));
    const dy = wPx(2 * sigma0);
    ctx.fillStyle = tokens.bg;
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(2);
    ctx.fillRect(dx - u(4), dy - u(4), u(8), u(8));
    ctx.strokeRect(dx - u(4), dy - u(4), u(8), u(8));
    if (key === "doubling") drawFocusRing(ctx, dx, dy, u(11), tokens.amber, tokens.scale);
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(tPx(logT), wPx(sigma), u(4.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // ── Labels. Each body is named under its own flat stretch, past the point
    // where the curve below it has crossed, so no line runs through a name.
    drawLabel(ctx, t("density"), strip.x, u(12), heading);
    drawLabel(ctx, t("widthTime"), u(12), graph.y - u(12), heading);
    for (const s of [-4, 0, 4])
      drawLabel(ctx, s === 0 ? "0" : `${s < 0 ? "−" : ""}${formatLength(4 * sigma0)}`, stripPx(s), floor + u(10), {
        ...small,
        color: tokens.textLabel,
        align: "center",
      });
    for (const [log, text] of WIDTH_TICKS)
      drawLabel(ctx, text, graph.x - u(6), wPx(10 ** log), { ...small, color: tokens.textLabel, align: "right" });
    for (const [log, text] of timeTicks)
      drawLabel(ctx, text, tPx(log), graph.y + graph.h + u(11), { ...small, color: tokens.textLabel, align: "center" });
    BODIES.forEach((b, i) => {
      const below = BODIES[i - 1];
      const from = below
        ? Math.log10(timeToWidth(startOf(below), SPREADING_BODIES[below].mass, startOf(b)))
        : T_LOG.min;
      drawLabel(ctx, t(b), tPx(from) + u(9), wPx(startOf(b)) + u(11), {
        ...small,
        color: b === body ? tokens.cyan : tokens.textDim,
        direction: "inherit",
      });
    });

    // Measurement guidelines on the chosen curve.
    const p = hover.pointer;
    if (p && inGraph(p.x, p.y)) {
      const at = 10 ** logAt(p.x);
      const w = widthOf(body, at);
      const y = wPx(w);
      if (y >= graph.y) {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(graph.x, y);
        ctx.lineTo(p.x, y);
        ctx.lineTo(p.x, graph.y + graph.h);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(p.x, y, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawLabel(ctx, formatLength(w), graph.x + u(4), y - u(10), { ...small, color: tokens.cyan, plate: tokens.bg1 });
        drawLabel(ctx, formatTime(at, year), p.x, graph.y + graph.h - u(10), {
          ...small,
          color: tokens.textBright,
          align: "center",
          plate: tokens.bg1,
        });
      }
    }
  });

  const pick = (next: SpreadingBody) => {
    setBody(next);
    setLogStart(0);
  };

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "σ(t)", value: formatLength(sigma), color: "var(--color-cyan)", guideKey: "width" },
              { label: t("doubling"), value: formatTime(doubling, year), color: "var(--color-amber)", guideKey: "doubling" },
              { label: "Δv", value: formatSpeed(speedSpread(sigma0, mass)), guideKey: "speedSpread" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow guideKey="body" value={body} onChange={pick} options={BODIES.map((id) => ({ id, label: t(id) }))} />
          <SceneSlider
            label={t("time")}
            guideKey="time"
            value={logT}
            min={T_LOG.min}
            max={T_LOG.max}
            step={0.05}
            onChange={setLogT}
            display={formatTime(time, year)}
          />
          <SceneSlider
            label={t("start")}
            guideKey="start"
            value={logStart}
            min={-2}
            max={2}
            step={0.1}
            onChange={setLogStart}
            display={formatLength(sigma0)}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={() => setLogT(Math.log10(doubling))}>{t("toDoubling")}</Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
