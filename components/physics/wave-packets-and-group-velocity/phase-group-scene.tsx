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
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ELECTRON_MASS, SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { lightPacket, matterCrest } from "@/lib/physics/quantum/packet-figures";
import {
  freePacket,
  matterGroupVelocity,
  matterPhaseVelocity,
  relativisticPhaseVelocity,
} from "@/lib/physics/quantum/wave-packet";
import { ChoiceRow } from "./choice-row";
import { scientific } from "./format";

type Kind = "electron" | "light";

const SIGMA = 2.5e-9;
/** Physical length of one run: the electron's packet and the light pulse cover similar distances. */
const RUN: Record<Kind, number> = { electron: 20e-15, light: 48e-18 };
const TIME_UNIT: Record<Kind, { size: number; name: string; ticks: number[] }> = {
  electron: { size: 1e-15, name: "fs", ticks: [0, 5, 10, 15, 20] },
  light: { size: 1e-18, name: "as", ticks: [0, 10, 20, 30, 40] },
};
const SCREEN_SECONDS = 10;
// Strip and graph ranges, nm.
const STRIP = { min: -8, max: 24, ticks: [0, 10, 20] };
const GRAPH = { min: -1, max: 19, ticks: [0, 5, 10, 15] };
/** The marked crest starts at most this far ahead of the packet's centre. */
const LEAD = 3.2e-9;

/** FIG.09b — crests and packet: v/2 against v for an electron, one speed for light. */
export function PhaseGroupScene() {
  const t = useTranslations("scenes.phaseGroup");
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
  const [kind, setKind] = useState<Kind>("electron");
  const [lambdaNm, setLambdaNm] = useState(1.45);

  const lambda = lambdaNm * 1e-9;
  const k = (2 * Math.PI) / lambda;
  const electron = kind === "electron";
  const packetSpeed = electron ? matterGroupVelocity(k, ELECTRON_MASS) : SPEED_OF_LIGHT;
  const crestSpeed = electron ? matterPhaseVelocity(k, ELECTRON_MASS) : SPEED_OF_LIGHT;
  const crestStart = Math.floor(LEAD / lambda) * lambda;
  const crestAt = (time: number) => (electron ? matterCrest(crestStart, time, k, ELECTRON_MASS) : crestStart + SPEED_OF_LIGHT * time);
  const packetAt = (time: number) => packetSpeed * time;
  /** Wave and envelope, both relative to the starting peak. */
  const waveAt = (x: number, time: number) => {
    if (!electron) return lightPacket(x, time, { k0: k, sigma0: SIGMA });
    const peak = (2 * Math.PI * SIGMA * SIGMA) ** 0.25;
    const { re, density } = freePacket(x, time, { k0: k, sigma0: SIGMA, mass: ELECTRON_MASS });
    return { re: re * peak, envelope: Math.sqrt(density) * peak };
  };
  const run = RUN[kind];
  const unit = TIME_UNIT[kind];

  const u = (n: number) => n * tokens.scale;
  const free = height - u(24 + 20 + 26 + 22);
  const strip = { x: u(12), y: u(24), w: width - u(24), h: free * 0.36 };
  const graph = { x: u(34), y: strip.y + strip.h + u(46), w: width - u(34 + 14), h: free * 0.64 };
  const stripX = (m: number) => strip.x + ((m * 1e9 - STRIP.min) / (STRIP.max - STRIP.min)) * strip.w;
  const graphX = (time: number) => graph.x + (time / run) * graph.w;
  const graphY = (m: number) => graph.y + graph.h - ((m * 1e9 - GRAPH.min) / (GRAPH.max - GRAPH.min)) * graph.h;

  const hover = useSceneHover(canvasRef, (px, py) => {
    const time = (playback.getTime() / SCREEN_SECONDS) * run;
    if (py >= strip.y && py <= strip.y + strip.h) {
      if (Math.abs(px - stripX(crestAt(time))) < u(9)) return "crestSpeed";
      return Math.abs(px - stripX(packetAt(time))) < stripX(2 * SIGMA) - stripX(0) ? "packetSpeed" : null;
    }
    if (px < graph.x || px > graph.x + graph.w || py < graph.y || py > graph.y + graph.h) return null;
    const at = ((px - graph.x) / graph.w) * run;
    const dPacket = Math.abs(py - graphY(packetAt(at)));
    const dCrest = Math.abs(py - graphY(crestAt(at)));
    if (Math.min(dPacket, dCrest) > u(12)) return null;
    return dPacket <= dCrest ? "packetSpeed" : "crestSpeed";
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
      const packet = packetAt(time);
      const onPacket = key === "packetSpeed";
      const onCrest = key === "crestSpeed" || key === "restSpeed";

      // ── The wave now.
      const mid = strip.y + strip.h / 2;
      const amp = strip.h / 2 - u(8);
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const x of STRIP.ticks) {
        ctx.moveTo(stripX(x * 1e-9), strip.y);
        ctx.lineTo(stripX(x * 1e-9), strip.y + strip.h);
      }
      ctx.moveTo(strip.x, mid);
      ctx.lineTo(strip.x + strip.w, mid);
      ctx.stroke();
      const n = Math.ceil(strip.w * 1.5);
      const values = Array.from({ length: n + 1 }, (_, i) =>
        waveAt((STRIP.min + (i / n) * (STRIP.max - STRIP.min)) * 1e-9, time),
      );
      const trace = (value: (v: { re: number; envelope: number }) => number) => {
        ctx.beginPath();
        values.forEach((v, i) => {
          const px = strip.x + (i / n) * strip.w;
          if (i === 0) ctx.moveTo(px, mid - amp * value(v));
          else ctx.lineTo(px, mid - amp * value(v));
        });
        ctx.stroke();
      };
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(onPacket ? 3 : 1.6);
      trace((v) => v.envelope);
      trace((v) => -v.envelope);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(1.6);
      trace((v) => v.re);

      // Packet centre: a triangle on the strip's floor. Marked crest: a dot on it.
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
      tri(stripX(packet), strip.y + strip.h - u(3), u(5));
      const crestY = mid - amp * waveAt(crest, time).re;
      dot(stripX(crest), crestY);
      if (onCrest) drawFocusRing(ctx, stripX(crest), crestY, u(10), tokens.magenta, tokens.scale);

      // ── Position against time.
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const tick of unit.ticks) {
        ctx.moveTo(graphX(tick * unit.size), graph.y);
        ctx.lineTo(graphX(tick * unit.size), graph.y + graph.h);
      }
      for (const x of GRAPH.ticks) {
        ctx.moveTo(graph.x, graphY(x * 1e-9));
        ctx.lineTo(graph.x + graph.w, graphY(x * 1e-9));
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.strokeRect(graph.x, graph.y, graph.w, graph.h);

      const line = (from: number, to: number, color: string, on: boolean, faded: boolean) => {
        ctx.lineWidth = u(on ? 3 : 2);
        const stroke = (t0: number, t1: number, alpha: number) => {
          ctx.strokeStyle = hexToRgba(color, alpha);
          ctx.beginPath();
          ctx.moveTo(graphX(t0), graphY(from + ((to - from) * t0) / run));
          ctx.lineTo(graphX(t1), graphY(from + ((to - from) * t1) / run));
          ctx.stroke();
        };
        // What has happened is solid, what is to come is faint.
        stroke(0, time, faded ? 0.35 : 1);
        stroke(time, run, faded ? 0.2 : 0.4);
      };
      line(0, packetAt(run), tokens.amber, onPacket, onCrest);
      line(crestStart, crestAt(run), tokens.magenta, onCrest, onPacket);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(2), u(3)]);
      ctx.beginPath();
      ctx.moveTo(graphX(time), graph.y);
      ctx.lineTo(graphX(time), graph.y + graph.h);
      ctx.stroke();
      ctx.setLineDash([]);
      tri(graphX(time), graphY(packet), u(5));
      dot(graphX(time), graphY(crest));

      // ── Labels. The upper line is named above it, the lower one below it.
      drawLabel(ctx, t(electron ? "stripElectron" : "stripLight"), strip.x, u(12), heading);
      drawLabel(ctx, t(electron ? "graphFs" : "graphAs"), u(12), graph.y - u(12), heading);
      for (const x of STRIP.ticks)
        drawLabel(ctx, String(x), stripX(x * 1e-9), strip.y + strip.h + u(10), { ...small, color: tokens.textLabel, align: "center" });
      for (const x of GRAPH.ticks)
        drawLabel(ctx, String(x), graph.x - u(6), graphY(x * 1e-9), { ...small, color: tokens.textLabel, align: "right" });
      for (const tick of unit.ticks)
        drawLabel(ctx, String(tick), graphX(tick * unit.size), graph.y + graph.h + u(11), { ...small, color: tokens.textLabel, align: "center" });
      const name = (text: string, at: (time: number) => number, color: string, above: boolean) => {
        const s = above ? 0.8 : 0.62;
        drawLabel(ctx, text, graphX(s * run) + (above ? -u(6) : u(8)), graphY(at(s * run)) + (above ? -u(14) : u(14)), {
          ...small,
          color,
          align: above ? "right" : "left",
          plate: tokens.bg,
          direction: "inherit",
        });
      };
      const packetAbove = packetAt(0.7 * run) > crestAt(0.7 * run);
      name(t("packet"), packetAt, tokens.amber, packetAbove);
      name(t("crest"), crestAt, tokens.magenta, !packetAbove);

      // Measurement guidelines.
      const p = hover.pointer;
      if (p && p.x >= graph.x && p.x <= graph.x + graph.w && p.y >= graph.y && p.y <= graph.y + graph.h) {
        const at = ((p.x - graph.x) / graph.w) * run;
        const useCrest = Math.abs(p.y - graphY(crestAt(at))) < Math.abs(p.y - graphY(packetAt(at)));
        const x = useCrest ? crestAt(at) : packetAt(at);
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
        drawLabel(ctx, `${(x * 1e9).toFixed(1)} nm`, graph.x + u(4), graphY(x) - u(10), { ...small, color, plate: tokens.bg1 });
        drawLabel(ctx, `${(at / unit.size).toFixed(1)} ${unit.name}`, p.x, graph.y + graph.h - u(10), {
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
          <SceneControls playback={playback} scrub scrubKey="clock" note={t(electron ? "slowFs" : "slowAs")} noteKey="clock" />
          <SceneReadout
            items={[
              { label: t("elapsed"), value: `${(now / unit.size).toFixed(1)} ${unit.name}`, guideKey: "clock" },
              { label: t("packetSpeed"), value: `${scientific(packetSpeed, 2)} m/s`, color: "var(--color-amber)", guideKey: "packetSpeed" },
              { label: t("crestSpeed"), value: `${scientific(crestSpeed, 2)} m/s`, color: "var(--color-magenta)", guideKey: "crestSpeed" },
              {
                label: t("restSpeed"),
                value: `${(relativisticPhaseVelocity(packetSpeed) / SPEED_OF_LIGHT).toFixed(0)} c`,
                color: "var(--color-magenta)",
                guideKey: "restSpeed",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("wavelength")}
            guideKey="wavelength"
            value={lambdaNm}
            min={0.9}
            max={2.4}
            step={0.05}
            onChange={setLambdaNm}
            display={`${lambdaNm.toFixed(2)} nm`}
          />
          <ChoiceRow
            guideKey="kind"
            value={kind}
            onChange={setKind}
            options={[
              { id: "electron", label: t("electron") },
              { id: "light", label: t("light") },
            ]}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
