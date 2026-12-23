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
  SceneStage,
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { MUON_RING, RING_GAMMA, extraTurnsPerLap, fastPositronRate, lapTime } from "@/lib/physics/magnetic-anomaly";

/** What to multiply the anomaly of the muon by. */
const CASES = { none: 0, real: 1, five: 5 } as const;
type Case = keyof typeof CASES;
const CASE_KEYS = Object.keys(CASES) as Case[];

const LAPS = 30;
const DURATION = 20;
const LAPS_PER_SECOND = LAPS / DURATION;
const LAP_TICKS = [0, 10, 20, 30];
const RATE_TOP = 1.6;
const RATE_TICKS = [0, 0.5, 1, 1.5];
/** Real time of a lap, µs. */
const LAP_US = lapTime(MUON_RING.radius, RING_GAMMA) * 1e6;
const TURN = 2 * Math.PI;

/**
 * A muon going round the storage ring, seen from above. Its spin turns a
 * little faster than its motion, and the count of fast positrons from muon
 * decays rises and falls once for every turn the spin gains.
 */
export function MuonSpinRingScene() {
  const t = useTranslations("scenes.muonSpinRing");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 460,
    minHeight: 460,
    fullView: "fill",
  });
  const [chosen, setChosen] = useState<Case>("real");
  const anomaly = CASES[chosen] * MUON_RING.anomaly;
  const gain = extraTurnsPerLap(anomaly, RING_GAMMA);

  // ---- Layout: ring beside the graph, or above it when narrow ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(560);
  const rig = wide ? { w: width * 0.5, h: height } : { w: width, h: height * 0.58 };
  const center = { x: rig.w / 2, y: rig.h / 2 };
  // Room outside the ring for the longer of the two arrows.
  const arrow = Math.min(u(44), Math.min(rig.w, rig.h) * 0.16);
  const radius = Math.max(u(50), Math.min(rig.w, rig.h) / 2 - arrow * 0.8 - u(8));
  const dial = radius * 0.5;
  const plot = wide
    ? { left: rig.w + u(36), right: width - u(14), top: u(34), bottom: height - u(42) }
    : { left: u(38), right: width - u(14), top: rig.h + u(24), bottom: height - u(40) };
  const toX = (laps: number) => plot.left + (laps / LAPS) * (plot.right - plot.left);
  const toLaps = (x: number) => ((x - plot.left) / (plot.right - plot.left)) * LAPS;
  const toY = (rate: number) => plot.bottom - (rate / RATE_TOP) * (plot.bottom - plot.top);
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  const ahead = (laps: number) => TURN * gain * laps;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) return "positrons";
    if (x > rig.w || y > rig.h) return null;
    const r = Math.hypot(x - center.x, y - center.y);
    if (r <= dial + u(8)) return "ahead";
    if (Math.abs(r - radius) <= u(12)) return "laps";
    return null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const laps = time * LAPS_PER_SECOND;
    const lead = ahead(laps);
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const circle = (x: number, y: number, r: number) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TURN);
    };
    // Directions are measured clockwise from straight up.
    const from = (x: number, y: number, angle: number, length: number, color: string, w: number, head: number) =>
      drawArrow(ctx, x, y, x + Math.sin(angle) * length, y - Math.cos(angle) * length, color, w, head);

    // ---- The ring ----
    circle(center.x, center.y, radius);
    ctx.strokeStyle = hexToRgba(tokens.blue, on("laps") ? 0.55 : 0.28);
    ctx.lineWidth = u(16);
    ctx.stroke();
    circle(center.x, center.y, radius);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = 1;
    ctx.stroke();

    // ---- The muon, going clockwise from the top; momentum is a quarter turn ahead ----
    const place = TURN * laps;
    const x = center.x + radius * Math.sin(place);
    const y = center.y - radius * Math.cos(place);
    const heading = place + Math.PI / 2;
    from(x, y, heading, arrow, tokens.cyan, u(on("momentum") ? 3.5 : 2.25), u(8));
    from(x, y, heading + lead, arrow * 0.8, tokens.amber, u(on("spin") ? 3.5 : 2.25), u(8));
    circle(x, y, u(5));
    ctx.fillStyle = tokens.textBright;
    ctx.fill();
    if (on("laps")) drawFocusRing(ctx, x, y, u(12), tokens.textBright, tokens.scale);

    // ---- The dial: the same two arrows as the muon sees them ----
    circle(center.x, center.y, dial);
    ctx.fillStyle = tokens.bg1;
    ctx.fill();
    ctx.strokeStyle = on("ahead") ? tokens.textBright : tokens.axes;
    ctx.lineWidth = u(on("ahead") ? 2 : 1);
    ctx.stroke();
    // A mark for the direction of the spin after each lap.
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1.5);
    for (let n = 1; n <= Math.floor(laps + 1e-9); n++) {
      const a = ahead(n);
      line(
        center.x + Math.sin(a) * (dial - u(6)),
        center.y - Math.cos(a) * (dial - u(6)),
        center.x + Math.sin(a) * dial,
        center.y - Math.cos(a) * dial,
      );
    }
    const shown = ((lead % TURN) + TURN) % TURN;
    if (shown > 0.02) {
      ctx.beginPath();
      ctx.moveTo(center.x, center.y);
      ctx.arc(center.x, center.y, dial * 0.42, -Math.PI / 2, -Math.PI / 2 + shown);
      ctx.closePath();
      ctx.fillStyle = hexToRgba(tokens.amber, on("ahead") ? 0.4 : 0.2);
      ctx.fill();
    }
    from(center.x, center.y, 0, dial - u(9), tokens.cyan, u(on("momentum") ? 3.5 : 2.5), u(8));
    from(center.x, center.y, lead, (dial - u(9)) * 0.88, tokens.amber, u(on("spin") ? 3.5 : 2.5), u(8));

    // ---- Graph: fast positrons counted ----
    ctx.lineWidth = 1;
    for (const rate of RATE_TICKS) {
      ctx.strokeStyle = tokens.grid;
      line(plot.left, toY(rate), plot.right, toY(rate));
      drawLabel(ctx, rate.toFixed(1), plot.left - u(6), toY(rate), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    for (const n of LAP_TICKS) {
      line(toX(n), plot.bottom, toX(n), plot.bottom + u(4));
      drawLabel(ctx, String(n), toX(n), plot.bottom + u(13), { ...small, align: "center" });
    }
    const mid = (plot.left + plot.right) / 2;
    drawLabel(ctx, t("rateAxis"), mid, plot.top - u(13), { ...prose, align: "center" });
    drawLabel(ctx, t("lapAxis"), mid, plot.bottom + u(30), { ...prose, align: "center" });
    // Each whole turn gained.
    if (gain > 0) {
      ctx.strokeStyle = on("period") ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(on("period") ? 1.75 : 1);
      ctx.setLineDash([u(3), u(3)]);
      for (let n = 1; n / gain <= LAPS; n++) line(toX(n / gain), plot.top, toX(n / gain), plot.bottom);
      ctx.setLineDash([]);
    }
    const curve = (until: number, color: string, w: number) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(fastPositronRate(0)));
      for (let n = 0.15; n < until; n += 0.15) ctx.lineTo(toX(n), toY(fastPositronRate(ahead(n))));
      ctx.lineTo(toX(until), toY(fastPositronRate(ahead(until))));
      ctx.stroke();
    };
    curve(LAPS, hexToRgba(tokens.mint, 0.3), u(2));
    curve(laps, tokens.mint, u(on("positrons") ? 3 : 2));
    const dot = { x: toX(laps), y: toY(fastPositronRate(lead)) };
    circle(dot.x, dot.y, u(4.5));
    ctx.fillStyle = tokens.mint;
    ctx.fill();
    if (on("positrons")) drawFocusRing(ctx, dot.x, dot.y, u(10), tokens.mint, tokens.scale);

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const at = toLaps(pointer.x);
      const rate = fastPositronRate(ahead(at));
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, toY(rate), pointer.x, toY(rate));
      line(pointer.x, toY(rate), pointer.x, plot.bottom);
      ctx.setLineDash([]);
      circle(pointer.x, toY(rate), u(4));
      ctx.fillStyle = tokens.bg1;
      ctx.fill();
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(2);
      ctx.stroke();
      const box = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, rate.toFixed(2), plot.left - u(2), toY(rate), { ...box, color: tokens.mint, align: "right" });
      drawLabel(ctx, at.toFixed(1), pointer.x, plot.bottom + u(13), { ...box, color: tokens.textBright, align: "center" });
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION });
  const laps = playback.time * LAPS_PER_SECOND;
  const turns = gain * laps;
  const { props: caseLink } = useFigureLinkTarget("case", "scene");
  const { props: momentumLink } = useFigureLinkTarget("momentum", "scene");
  const { props: spinLink } = useFigureLinkTarget("spin", "scene");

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
          <SceneControls playback={playback} scrub scrubKey="laps" note={t("slowed")} noteKey="laps" />
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 px-2 font-mono text-xs">
            <span className="figure-link text-[var(--color-cyan)]" {...momentumLink}>
              <span aria-hidden="true">→ </span>
              {t("momentum")}
            </span>
            <span className="figure-link text-[var(--color-amber)]" {...spinLink}>
              <span aria-hidden="true">→ </span>
              {t("spin")}
            </span>
          </div>
          <SceneReadout
            items={[
              { label: t("laps"), value: `${laps.toFixed(1)} (${(laps * LAP_US).toFixed(2)} µs)`, guideKey: "laps" },
              {
                label: t("ahead"),
                value: `${(turns * 360).toFixed(0)}°`,
                color: "var(--color-amber)",
                guideKey: "ahead",
              },
              {
                label: t("positrons"),
                value: fastPositronRate(TURN * turns).toFixed(2),
                color: "var(--color-mint)",
                guideKey: "positrons",
              },
              { label: t("period"), value: gain > 0 ? (1 / gain).toFixed(1) : "–", guideKey: "period" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...caseLink}>
            {CASE_KEYS.map((key) => (
              <Button key={key} active={chosen === key} aria-pressed={chosen === key} onClick={() => setChosen(key)}>
                {t(`cases.${key}`)}
              </Button>
            ))}
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
