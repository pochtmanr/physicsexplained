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
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { RECOIL_SPEED, beamForces, dopplerTemperature } from "@/lib/physics/thermodynamics/cold-frontier";

/** Ends of the axes: speed in m/s, acceleration in km/s². */
const V_MAX = 15;
const A_MAX = 12;
const V_TICKS = [-10, -5, 0, 5, 10];
const A_TICKS = [-10, -5, 0, 5, 10];
const STEPS = 180;
/** The most photons per second one beam can give here, for the width of its arrow. */
const FULL_RATE = beamForces(0, 0).along;

const signed = (v: number, digits: number) => {
  const text = Math.abs(v).toFixed(digits);
  return `${v < 0 && Number(text) !== 0 ? "−" : ""}${text}`;
};
const photons = (rate: number) => `${(rate / 1e6).toFixed(2)} × 10⁶ /s`;

/**
 * FIG.29d — one rubidium atom between two laser beams. The Doppler shift
 * decides which beam it absorbs from, and the two pushes add up to a force
 * that opposes the motion when the light is tuned below the line.
 */
export function DopplerCoolingScene() {
  const t = useTranslations("scenes.dopplerCooling");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.68,
    maxHeight: 470,
    minHeight: 390,
    fullView: "fill",
  });
  const [velocity, setVelocity] = useState(3);
  const [detuning, setDetuning] = useState(-1);
  const now = beamForces(velocity, detuning);
  const limit = dopplerTemperature(detuning);
  const net = now.acceleration / 1000;

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const strip = u(84);
  const beamY = u(40);
  const plot = { left: u(42), right: width - u(16), top: strip + u(30), bottom: height - u(42) };
  const toX = (v: number) => plot.left + ((v + V_MAX) / (2 * V_MAX)) * (plot.right - plot.left);
  const toV = (x: number) => ((x - plot.left) / (plot.right - plot.left)) * 2 * V_MAX - V_MAX;
  const toY = (a: number) => (plot.top + plot.bottom) / 2 - (a / A_MAX) * ((plot.bottom - plot.top) / 2);
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;
  const at = (v: number) => {
    const f = beamForces(v, detuning);
    return { net: f.acceleration / 1000, along: (f.along * RECOIL_SPEED) / 1000, against: (-f.against * RECOIL_SPEED) / 1000 };
  };
  const mark = { x: toX(velocity), y: toY(net) };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < strip) {
      if (Math.abs(x - width / 2) < u(16)) return "speed";
      return Math.abs(y - beamY) < u(16) ? (x < width / 2 ? "beam1" : "beam2") : null;
    }
    if (!inPlot(x, y)) return null;
    if (Math.hypot(x - mark.x, y - mark.y) < u(10)) return "force";
    const f = at(toV(x));
    if (Math.abs(y - toY(f.net)) < u(9)) return "force";
    if (Math.abs(y - toY(f.along)) < u(8)) return "beam1";
    if (Math.abs(y - toY(f.against)) < u(8)) return "beam2";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { ...small, direction: "inherit" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- The atom between the beams ----
    const cx = width / 2;
    const reach = Math.min(width / 2 - u(10), u(300));
    const beam = (side: -1 | 1, rate: number, key: string, name: string) => {
      const share = rate / FULL_RATE;
      const from = cx + side * reach;
      const to = cx + side * u(20);
      ctx.fillStyle = hexToRgba(tokens.amber, 0.1);
      ctx.fillRect(Math.min(from, to), beamY - u(9), Math.abs(from - to), u(18));
      drawArrow(ctx, from, beamY, to, beamY, hexToRgba(tokens.amber, 0.35 + 0.65 * share), u(1 + 6 * share), u(8 + 8 * share));
      drawLabel(ctx, name, from, u(16), {
        ...prose,
        color: on(key) ? tokens.textBright : tokens.textLabel,
        align: side < 0 ? "left" : "right",
      });
    };
    beam(-1, now.along, "beam1", t("beam1"));
    beam(1, now.against, "beam2", t("beam2"));
    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.arc(cx, beamY, u(8), 0, Math.PI * 2);
    ctx.fill();
    if (on("speed")) drawFocusRing(ctx, cx, beamY, u(13), tokens.magenta, tokens.scale);
    // Under the atom, its velocity and the net push, each to its own scale.
    const arrow = (y: number, share: number, color: string) => {
      const length = share * Math.min(reach, u(120));
      if (Math.abs(length) > u(4)) drawArrow(ctx, cx, y, cx + length, y, color, u(2), Math.min(u(7), Math.abs(length)));
    };
    arrow(u(62), velocity / V_MAX, tokens.magenta);
    arrow(u(76), net / A_MAX, tokens.cyan);

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const a of A_TICKS) {
      ctx.strokeStyle = a === 0 ? tokens.axes : tokens.grid;
      line(plot.left, toY(a), plot.right, toY(a));
      drawLabel(ctx, signed(a, 0), plot.left - u(6), toY(a), { ...small, align: "right" });
    }
    for (const v of V_TICKS) {
      ctx.strokeStyle = v === 0 ? tokens.axes : tokens.grid;
      line(toX(v), plot.top, toX(v), plot.bottom);
      drawLabel(ctx, signed(v, 0), toX(v), plot.bottom + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, t("forceAxis"), u(6), plot.top - u(15), prose);
    drawLabel(ctx, t("speedAxis"), (plot.left + plot.right) / 2, plot.bottom + u(30), { ...prose, align: "center" });

    // ---- The push of each beam, and both together ----
    const curve = (key: "along" | "against" | "net", color: string, w: number, dash: number[]) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(w);
      ctx.setLineDash(dash.map(u));
      ctx.beginPath();
      for (let i = 0; i <= STEPS; i++) {
        const v = -V_MAX + (2 * V_MAX * i) / STEPS;
        const y = toY(at(v)[key]);
        if (i === 0) ctx.moveTo(toX(v), y);
        else ctx.lineTo(toX(v), y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };
    curve("along", tokens.amber, on("beam1") ? 3 : 1.25, [5, 4]);
    curve("against", tokens.amber, on("beam2") ? 3 : 1.25, [2, 3]);
    curve("net", tokens.cyan, on("force") || on("detuning") ? 3.5 : 2.5, []);
    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.arc(mark.x, mark.y, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (on("speed") || on("force")) drawFocusRing(ctx, mark.x, mark.y, u(10), tokens.magenta, tokens.scale);

    // ---- Measurement at the pointer ----
    if (pointer && on("force") && inPlot(pointer.x, pointer.y)) {
      const v = toV(pointer.x);
      const a = at(v).net;
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, toY(a), pointer.x, toY(a));
      line(pointer.x, toY(a), pointer.x, plot.bottom);
      ctx.setLineDash([]);
      const read = { ...small, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, signed(a, 1), plot.left - u(2), toY(a), { ...read, align: "right" });
      drawLabel(ctx, `${signed(v, 1)} m/s`, pointer.x, plot.bottom + u(13), { ...read, align: "center" });
    }
  });

  const effect =
    Math.abs(net) < 0.005 ? "none" : net * velocity < 0 ? "slows" : "speeds";

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("beam1"), value: photons(now.along), color: "var(--color-amber)", guideKey: "beam1" },
              { label: t("beam2"), value: photons(now.against), color: "var(--color-amber)", guideKey: "beam2" },
              { label: t("force"), value: `${signed(net, 2)} km/s²`, color: "var(--color-cyan)", guideKey: "force" },
              { label: t("effect"), value: <span dir="auto">{t(effect)}</span>, guideKey: "effect" },
              {
                label: t("limit"),
                value: limit === null ? <span dir="auto">{t("noLimit")}</span> : `${(limit * 1e6).toFixed(0)} µK`,
                guideKey: "limit",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={velocity}
            min={-V_MAX}
            max={V_MAX}
            step={0.1}
            onChange={setVelocity}
            display={`${signed(velocity, 1)} m/s`}
          />
          <SceneSlider
            label={t("detuning")}
            guideKey="detuning"
            value={detuning}
            min={-3}
            max={2}
            step={0.1}
            onChange={setDetuning}
            display={`${signed(detuning, 1)} Γ`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
