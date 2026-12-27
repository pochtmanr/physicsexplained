"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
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
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { dot } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import {
  FOUR_STROKE_SECONDS,
  ROD,
  cycleOutline,
  dieselCycle,
  fourStroke,
  ottoCycle,
  pistonDepth,
  type EngineKind,
} from "@/lib/physics/thermodynamics/engine-cycles";
import { drawGraph, makeGraph, trace } from "./graph-kit";

const CYCLES = { otto: ottoCycle(10, 800), diesel: dieselCycle(18, 2) };
const RATIOS = { otto: 10, diesel: 18 };
/** The path walked so far is drawn through this many instants per second. */
const TRAIL = 25;

/**
 * FIG.10a — a piston engine through its four strokes, with the state of the
 * gas on the P–V plane. Cylinder, clearance, crank and rod are drawn in
 * proportion, so the piston's height is the volume on the graph.
 */
export function FourStrokeScene({ engine: first = "otto" }: { engine?: EngineKind }) {
  const t = useTranslations("scenes.fourStroke");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 400, minHeight: 340, initialWidth: 600, fullView: "fill" });
  const [engine, setEngine] = useState<EngineKind>(first);
  const cycle = CYCLES[engine];

  const u = (n: number) => n * tokens.scale;
  // The engine's strip, and the graph beside it.
  const strip = Math.max(u(116), Math.min(width * 0.34, height * 0.75));
  const cx = strip / 2;
  const head = u(48);
  const clearance = 2 / (RATIOS[engine] - 1);
  const crank = (height - head - u(10)) / (ROD + 2 + 0.75 + clearance);
  const bore = Math.min(strip * 0.62, crank * 1.7);
  const graph = makeGraph(
    { left: strip + u(38), top: u(26), width: width - strip - u(52), height: height - u(26) - u(36) },
    { min: 0, max: 1.1 },
    { min: 0, max: 7 },
  );

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (graph.inside(x, y)) return "state";
    if (x > strip) return null;
    if (y < head + u(8)) return "valves";
    return y < head + crank * (2 + clearance + 0.75) ? "volume" : "angle";
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const s = fourStroke(cycle, time);
    const turn = (s.angle * Math.PI) / 180;
    const color = engine === "otto" ? tokens.cyan : tokens.magenta;
    const x0 = cx - bore / 2;
    const x1 = cx + bore / 2;
    const crown = head + crank * (clearance + 2 * pistonDepth(turn));
    const pistonH = crank * 0.75;
    const pin = crown + pistonH / 2;
    const axleY = head + crank * (clearance + 1 + ROD) + pistonH / 2;

    // The gas: its tint follows what it is, its hatching marks burnt gas.
    const burnt = s.stage === "power" || s.stage === "release" || s.stage === "exhaust" || s.stage === "burn";
    ctx.fillStyle = hexToRgba(burnt ? tokens.amber : tokens.cyan, s.stage === "burn" ? 0.6 : burnt ? 0.28 : 0.2);
    ctx.fillRect(x0, head, bore, crown - head);
    if (burnt) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x0, head, bore, crown - head);
      ctx.clip();
      ctx.strokeStyle = hexToRgba(tokens.amber, 0.5);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let d = 0; d < bore + (crown - head); d += u(8)) {
        ctx.moveTo(x0 + d, head);
        ctx.lineTo(x0 + d - (crown - head), crown);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Walls, head with two ports, piston, rod and crank.
    const wall = head + crank * (clearance + 2) + pistonH;
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "volume" ? 4 : 3);
    ctx.lineCap = "butt";
    ctx.beginPath();
    ctx.moveTo(x0, wall);
    ctx.lineTo(x0, head);
    ctx.moveTo(x1, wall);
    ctx.lineTo(x1, head);
    ctx.stroke();
    const port = bore * 0.3;
    const ports = [
      { x: cx - bore * 0.26, open: s.intakeOpen, name: t("intakePort"), inward: true },
      { x: cx + bore * 0.26, open: s.exhaustOpen, name: t("exhaustPort"), inward: false },
    ];
    ctx.lineWidth = u(3);
    ctx.beginPath();
    let from = x0 - u(1.5);
    for (const p of ports) {
      ctx.moveTo(from, head);
      ctx.lineTo(p.x - port / 2, head);
      from = p.x + port / 2;
    }
    ctx.moveTo(from, head);
    ctx.lineTo(x1 + u(1.5), head);
    ctx.stroke();
    // An open valve is lifted off its seat, less than the clearance.
    const lift = Math.min(u(6), crank * clearance * 0.7);
    for (const p of ports) {
      const y = head + (p.open ? lift : 0);
      ctx.strokeStyle = p.open ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(3);
      ctx.beginPath();
      ctx.moveTo(p.x - port * 0.55, y);
      ctx.lineTo(p.x + port * 0.55, y);
      ctx.stroke();
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(p.x, y);
      ctx.lineTo(p.x, y - u(14));
      ctx.stroke();
      if (p.open) {
        const a = head - u(22);
        const b = head - u(3);
        drawArrow(ctx, p.x + port * 0.45, p.inward ? a : b, p.x + port * 0.45, p.inward ? b : a, tokens.textBright, u(1.5), u(6));
      }
    }
    if (activeKey === "valves") {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(3), u(3)]);
      ctx.strokeRect(x0, head - u(26), bore, u(36));
      ctx.setLineDash([]);
    }
    if (s.stage === "burn") {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      // A spark is a star; injected oil is a fan from the head.
      const rays = engine === "otto" ? [0.3, 1.1, 1.9, 2.7] : [0.5, 1.05, 1.57, 2.1, 2.64];
      for (const a of rays) {
        const len = engine === "otto" ? u(6) : u(13);
        ctx.moveTo(cx, head + u(2));
        ctx.lineTo(cx + Math.cos(a) * len, head + u(2) + Math.sin(a) * Math.min(len, crown - head));
      }
      ctx.stroke();
    }
    ctx.fillStyle = tokens.textDim;
    ctx.fillRect(x0 + u(2.5), crown, bore - u(5), pistonH);
    ctx.fillStyle = hexToRgba(tokens.bg, 0.55);
    for (const k of [0.18, 0.36]) ctx.fillRect(x0 + u(2.5), crown + pistonH * k, bore - u(5), u(1.5));
    const px = cx + Math.sin(turn) * crank;
    const py = axleY - Math.cos(turn) * crank;
    ctx.strokeStyle = hexToRgba(tokens.textDim, 0.7);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, axleY, crank, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.strokeStyle = tokens.textLabel;
    ctx.lineWidth = u(4);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx, pin);
    ctx.lineTo(px, py);
    ctx.stroke();
    ctx.lineWidth = u(5);
    ctx.strokeStyle = activeKey === "angle" ? tokens.textBright : tokens.textDim;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(cx, axleY);
    ctx.stroke();
    ctx.lineCap = "butt";
    dot(ctx, cx, pin, u(3), tokens.textBright);
    dot(ctx, px, py, u(3.5), tokens.textBright);
    dot(ctx, cx, axleY, u(3.5), tokens.textBright);

    // Names of the ports at the edges of the strip, clear of each other.
    const small = { bounds, font: tokens.fontHudSmall };
    drawLabel(ctx, ports[0].name, u(4), u(12), { ...small, color: s.intakeOpen ? tokens.textBright : tokens.textLabel });
    drawLabel(ctx, ports[1].name, strip - u(2), u(12), { ...small, color: s.exhaustOpen ? tokens.textBright : tokens.textLabel, align: "right" });

    // The graph: the whole path faint, the path so far bright.
    drawGraph(ctx, tokens, graph, { x: graph.width < u(200) ? [0, 0.5, 1] : [0, 0.2, 0.4, 0.6, 0.8, 1], y: [0, 1, 2, 3, 4, 5, 6, 7] }, { x: "V (L)", y: "P (MPa)" }, bounds);
    ctx.lineJoin = "round";
    trace(ctx, graph, cycleOutline(cycle).map((p) => [p.V * 1000, p.P / 1e6] as const));
    ctx.fillStyle = hexToRgba(color, 0.1);
    ctx.fill();
    ctx.strokeStyle = hexToRgba(color, 0.4);
    ctx.lineWidth = u(1.5);
    ctx.stroke();
    const steps = Math.floor(time * TRAIL);
    const trail: (readonly [number, number])[] = [];
    for (let i = 0; i <= steps; i++) {
      const q = fourStroke(cycle, i / TRAIL);
      trail.push([q.V * 1000, q.P / 1e6]);
    }
    trail.push([s.V * 1000, s.P / 1e6]);
    ctx.strokeStyle = color;
    ctx.lineWidth = u(3);
    trace(ctx, graph, trail);
    ctx.stroke();
    const gx = graph.x(s.V * 1000);
    const gy = graph.y(s.P / 1e6);
    dot(ctx, gx, gy, u(6), tokens.textBright);
    if (activeKey === "state" || activeKey === "volume") drawFocusRing(ctx, gx, gy, u(12), tokens.textBright, tokens.scale);
    // The upper outer corner of the graph is empty in both cycles.
    drawLabel(ctx, t(`stage.${s.stage}`), graph.left + graph.width, graph.top + u(12), {
      bounds,
      font: tokens.fontHudLarge,
      color: tokens.textBright,
      align: "right",
      plate: tokens.bg,
      scale: tokens.scale,
    });
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: FOUR_STROKE_SECONDS });
  const now = fourStroke(cycle, playback.time);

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
              { label: t("angle"), value: `${now.angle.toFixed(0)}°`, guideKey: "angle" },
              { label: t("valves"), value: now.intakeOpen ? t("intakeOpen") : now.exhaustOpen ? t("exhaustOpen") : t("closed"), guideKey: "valves" },
              { label: t("volume"), value: `${now.V * 1000 < 0.1 ? (now.V * 1000).toFixed(3) : (now.V * 1000).toFixed(2)} L`, guideKey: "volume" },
              { label: t("state"), value: `${(now.P / 1e6).toFixed(2)} MPa, ${now.T === null ? "–" : `${now.T.toFixed(0)} K`}`, color: engine === "otto" ? "var(--color-cyan)" : "var(--color-magenta)", guideKey: "state" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <OptionRow
            guideKey="engine"
            label={t("engine")}
            options={[
              { key: "otto", label: t("otto") },
              { key: "diesel", label: t("diesel") },
            ]}
            value={engine}
            onChange={setEngine}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
