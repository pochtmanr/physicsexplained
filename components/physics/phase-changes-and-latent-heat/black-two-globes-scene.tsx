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
import {
  BLACK_END_F,
  BLACK_ICE_MINUTES,
  BLACK_ROOM_F,
  BLACK_WATER_MINUTES,
  BLACK_WATER_START_F,
  MELT_F,
  degreesOfWaterToJoulesPerKg,
  fahrenheitToCelsius,
  iceGlassState,
  waterGlassTemperature,
} from "@/lib/physics/thermodynamics/latent-heat";

const HOURS = 12;
const DURATION = HOURS * 3600;
/** Real seconds one run takes on screen. */
const RUN_SECONDS = 20;
const F_LO = 30;
const F_HI = 75;

function clock(seconds: number): string {
  const m = Math.round(seconds / 60);
  return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min`;
}

function both(f: number): string {
  return `${f.toFixed(1)} °F (${fahrenheitToCelsius(f).toFixed(1)} °C)`;
}

/**
 * FIG.05a — Joseph Black's two glasses. Two equal glass globes hang in a hall:
 * one holds water just above freezing, the other the same mass of ice. The
 * water glass follows Newton's law of cooling with the rate Black's two
 * readings give. The ice glass stays at 32 °F until its ice is gone; its rate
 * is fitted to his ten and a half hours (see latent-heat.ts). The squares are
 * the readings he recorded, shown when the room is at his 47 °F.
 */
export function BlackTwoGlobesScene() {
  const t = useTranslations("scenes.blackTwoGlobes");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.75,
    maxHeight: 480,
    minHeight: 340,
    initialWidth: 600,
    fullView: "fill",
  });
  const [roomF, setRoomF] = useState(BLACK_ROOM_F);

  const u = (n: number) => n * tokens.scale;
  const o = (n: number) => n * Math.min(2.6, Math.max(tokens.scale, height / 480));
  // Strip with the two glasses, then the graph.
  const r = o(22);
  const stripY = u(12) + r;
  const gx = u(44);
  const gw = width - gx - u(14);
  const gy = u(12) + 2 * r + u(46);
  const gh = height - gy - u(44);
  const waterX = gx + gw * 0.25;
  const iceX = gx + gw * 0.75;
  const xOf = (hours: number) => gx + (hours / HOURS) * gw;
  const yOf = (f: number) => gy + gh - ((f - F_LO) / (F_HI - F_LO)) * gh;
  const inPlot = (x: number, y: number) => x >= gx && x <= gx + gw && y >= gy && y <= gy + gh;
  const record = [
    { hours: 0, f: BLACK_WATER_START_F },
    { hours: BLACK_WATER_MINUTES / 60, f: BLACK_END_F },
    { hours: BLACK_ICE_MINUTES / 60, f: BLACK_END_F },
  ];
  const showRecord = roomF === BLACK_ROOM_F;

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (Math.hypot(px - waterX, py - stripY) < r + u(6)) return "water";
    if (Math.hypot(px - iceX, py - stripY) < r + u(6)) return "iceLeft";
    if (!inPlot(px, py)) return null;
    if (showRecord && record.some((p) => Math.hypot(px - xOf(p.hours), py - yOf(p.f)) < u(10))) return "record";
    const minutes = ((px - gx) / gw) * HOURS * 60;
    if (Math.abs(py - yOf(waterGlassTemperature(minutes, roomF))) < u(10)) return "water";
    if (Math.abs(py - yOf(iceGlassState(minutes, roomF).tempF)) < u(10)) return "ice";
    if (Math.abs(py - yOf(roomF)) < u(8)) return "room";
    return null;
  });
  const key = hover.activeKey;
  const pointer = hover.pointer;

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const minutes = time / 60;
    const ice = iceGlassState(minutes, roomF);

    // The two glasses, each hanging by a thread.
    const glass = (cx: number, withIce: boolean, focus: boolean) => {
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, stripY - r);
      ctx.stroke();
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, stripY, r, 0, Math.PI * 2);
      ctx.clip();
      const level = stripY - r * 0.15;
      const meltedPart = withIce ? ice.melted : 1;
      // Water present: all of it in the water glass, the melted part in the ice glass.
      const depth = (stripY + r - level) * meltedPart;
      ctx.fillStyle = hexToRgba(tokens.blue, 0.35);
      ctx.fillRect(cx - r, stripY + r - depth, 2 * r, depth);
      if (withIce && ice.melted < 1) {
        const lump = r * 0.62 * Math.cbrt(1 - ice.melted);
        ctx.fillStyle = hexToRgba(tokens.cyan, 0.85);
        ctx.beginPath();
        ctx.arc(cx, Math.min(stripY + r - lump, stripY + r - depth + lump * 0.3), lump, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = o(1.5);
      ctx.beginPath();
      ctx.arc(cx, stripY, r, 0, Math.PI * 2);
      ctx.stroke();
      if (focus) drawFocusRing(ctx, cx, stripY, r + u(5), tokens.textBright, tokens.scale);
    };
    glass(waterX, false, key === "water");
    glass(iceX, true, key === "ice" || key === "iceLeft" || key === "heat");
    drawLabel(ctx, t("waterGlass"), waterX, stripY + r + u(11), { bounds, color: tokens.amber, align: "center", font: tokens.fontHudSmall, direction: "inherit" });
    drawLabel(ctx, t("iceGlass"), iceX, stripY + r + u(11), { bounds, color: tokens.cyan, align: "center", font: tokens.fontHudSmall, direction: "inherit" });

    // Grid.
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const f of [40, 50, 60, 70]) {
      ctx.moveTo(gx, yOf(f));
      ctx.lineTo(gx + gw, yOf(f));
    }
    for (const h of [3, 6, 9, 12]) {
      ctx.moveTo(xOf(h), gy);
      ctx.lineTo(xOf(h), gy + gh);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // Room temperature.
    ctx.setLineDash([u(2), u(4)]);
    ctx.strokeStyle = key === "room" ? tokens.textBright : tokens.axes;
    ctx.lineWidth = key === "room" ? u(1.5) : 1;
    ctx.beginPath();
    ctx.moveTo(gx, yOf(roomF));
    ctx.lineTo(gx + gw, yOf(roomF));
    ctx.stroke();
    ctx.setLineDash([]);

    // The two curves: the whole run faint, the part so far bright.
    const trace = (fn: (m: number) => number, upTo: number) => {
      ctx.beginPath();
      const n = 240;
      for (let i = 0; i <= n; i++) {
        const m = Math.min((i / n) * HOURS * 60, upTo);
        const p = { x: xOf(m / 60), y: yOf(fn(m)) };
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
        if (m >= upTo) break;
      }
    };
    const curves = [
      { id: "water", color: tokens.amber, dash: [] as number[], fn: (m: number) => waterGlassTemperature(m, roomF) },
      { id: "ice", color: tokens.cyan, dash: [u(7), u(4)], fn: (m: number) => iceGlassState(m, roomF).tempF },
    ];
    const curveFocus = key === "water" || key === "ice";
    ctx.lineJoin = "round";
    for (const c of curves) {
      const dim = curveFocus && key !== c.id;
      ctx.setLineDash(c.dash);
      ctx.strokeStyle = hexToRgba(c.color, dim ? 0.15 : 0.3);
      ctx.lineWidth = u(2);
      trace(c.fn, HOURS * 60);
      ctx.stroke();
      ctx.strokeStyle = hexToRgba(c.color, dim ? 0.35 : 1);
      ctx.lineWidth = u(key === c.id ? 3.5 : 2.5);
      trace(c.fn, minutes);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = c.color;
      ctx.beginPath();
      ctx.arc(xOf(minutes / 60), yOf(c.fn(minutes)), u(4.5), 0, Math.PI * 2);
      ctx.fill();
    }

    // Black's recorded readings: hollow squares.
    if (showRecord) {
      const s = u(key === "record" ? 6 : 4.5);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.5);
      ctx.fillStyle = tokens.bg;
      for (const p of record) {
        ctx.fillRect(xOf(p.hours) - s, yOf(p.f) - s, 2 * s, 2 * s);
        ctx.strokeRect(xOf(p.hours) - s, yOf(p.f) - s, 2 * s, 2 * s);
      }
    }

    // Labels after the curves.
    for (const f of [32, 40, 50, 60, 70]) {
      drawLabel(ctx, String(f), gx - u(6), yOf(f), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    }
    for (const h of [0, 3, 6, 9]) {
      drawLabel(ctx, String(h), xOf(h), gy + gh + u(12), { bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall });
    }
    drawLabel(ctx, "T (°F)", gx, gy - u(11), { bounds, color: tokens.textLabel, font: tokens.fontHudSmall });
    drawLabel(ctx, "t (h)", gx + gw, gy + gh + u(12), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
    drawLabel(ctx, t("room"), gx + gw - u(4), yOf(roomF) - u(9), {
      bounds,
      color: tokens.textLabel,
      align: "right",
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale: tokens.scale,
      direction: "inherit",
    });

    // Measurement guidelines.
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const mp = ((pointer.x - gx) / gw) * HOURS * 60;
      const wf = waterGlassTemperature(mp, roomF);
      const icf = iceGlassState(mp, roomF).tempF;
      const useIce = Math.abs(pointer.y - yOf(icf)) < Math.abs(pointer.y - yOf(wf));
      const f = useIce ? icf : wf;
      const color = useIce ? tokens.cyan : tokens.amber;
      const at = { x: xOf(mp / 60), y: yOf(f) };
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(gx, at.y);
      ctx.lineTo(at.x, at.y);
      ctx.lineTo(at.x, gy + gh);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(at.x, at.y, u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(2);
      ctx.stroke();
      drawLabel(ctx, `${f.toFixed(1)} °F`, gx + u(4), at.y - u(10), { bounds, color, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale });
      drawLabel(ctx, clock(mp * 60), at.x, gy + gh - u(10), {
        bounds,
        color: tokens.textBright,
        align: "center",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION, rate: DURATION / RUN_SECONDS });
  const minutes = playback.time / 60;
  const waterF = waterGlassTemperature(minutes, roomF);
  const ice = iceGlassState(minutes, roomF);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("speedNote")} noteKey="time" />
          <SceneReadout
            items={[
              { label: t("time"), value: clock(playback.time), guideKey: "time" },
              { label: t("waterGlass"), value: both(waterF), color: "var(--color-amber)", guideKey: "water" },
              { label: t("iceGlass"), value: both(ice.tempF), color: "var(--color-cyan)", guideKey: "ice" },
              { label: t("iceLeft"), value: `${((1 - ice.melted) * 100).toFixed(0)} %`, guideKey: "iceLeft" },
              {
                label: t("heat"),
                value: `${ice.heatDegrees.toFixed(0)} °F (${(degreesOfWaterToJoulesPerKg(ice.heatDegrees) / 1000).toFixed(0)} kJ/kg)`,
                guideKey: "heat",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("room")}
            guideKey="room"
            value={roomF}
            min={40}
            max={70}
            step={1}
            onChange={setRoomF}
            display={`${roomF} °F (${fahrenheitToCelsius(roomF).toFixed(1)} °C)`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
