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
import {
  FIZEAU_1849,
  cFromFizeau,
  fizeauReturn,
  fizeauRimShift,
  roundTripTime,
  wheelOpen,
} from "@/lib/physics/relativity/maxwell-c";

const { teeth: TEETH, distance: DISTANCE, firstEclipse: FIZEAU_TURNS } = FIZEAU_1849;
const TURNS_MAX = 40;
/** Scene seconds the light takes to go out and back. */
const TRIP_SECONDS = 2;
const DURATION = 5 * TRIP_SECONDS;
/** Below this share the returning light counts as eclipsed, and the wheel speed gives a speed of light. */
const DARK = 0.2;
const AWAY = roundTripTime(DISTANCE);

const thousands = (kmPerS: number) => `${Math.round(kmPerS / 1000)} 000 km/s`;

/**
 * FIG.02a — Fizeau's toothed wheel, 1849. Above: the rim seen edge on, the
 * light on its way to the mirror and back, cut into pieces by the teeth.
 * Below: how much of it comes back, against the speed of the wheel.
 */
export function FizeauWheelScene() {
  const t = useTranslations("scenes.fizeauWheel");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72,
    maxHeight: 460,
    minHeight: 370,
    initialWidth: 640,
    fullView: "fill",
  });
  const [turns, setTurns] = useState<number>(4);

  const shift = fizeauRimShift(turns, TEETH, DISTANCE);
  const returned = fizeauReturn(turns, TEETH, DISTANCE);
  const order = Math.floor(shift) + 1;
  const measured = returned < DARK ? cFromFizeau(turns, TEETH, DISTANCE, order) : null;

  // Apparatus above, graph below.
  const u = (n: number) => n * tokens.scale;
  const o = (n: number) => n * Math.min(2.6, Math.max(tokens.scale, height / 460));
  const topH = height * 0.54;
  const rimTop = u(24);
  const rimBottom = topH - u(26);
  const beamY = (rimTop + rimBottom) / 2;
  const wheelX = width * 0.27;
  const mirrorX = width - u(24);
  const lampX = u(22);
  const spread = o(16);
  const lampY = beamY - o(32);
  const eyeY = beamY + o(32);
  const toothPeriod = o(38);
  const plot = { x: u(44), y: topH + u(26), w: width - u(44) - u(14), h: height - topH - u(26) - u(38) };
  const plotX = (n: number) => plot.x + (n / TURNS_MAX) * plot.w;
  const plotY = (share: number) => plot.y + plot.h * (1 - share);

  /** Point on the light's path: s = 0 leaving the wheel, 0.5 at the mirror, 1 back at the wheel. */
  const path = (s: number) => {
    const k = s < 0.5 ? s * 2 : (1 - s) * 2;
    return { x: wheelX + (mirrorX - wheelX) * k, y: beamY + (s < 0.5 ? -1 : 1) * spread * k };
  };

  const inPlot = (x: number, y: number) =>
    x >= plot.x && x <= plot.x + plot.w && y >= plot.y - u(6) && y <= plot.y + plot.h + u(6);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - lampX, y - eyeY) < o(14)) return "returned";
    if (Math.abs(x - wheelX) < o(10) && y > rimTop && y < rimBottom) return "shift";
    if (x > wheelX && x <= mirrorX + u(10) && Math.abs(y - beamY) < spread + u(10)) return "away";
    if (inPlot(x, y)) {
      if (Math.hypot(x - plotX(turns), y - plotY(returned)) < u(10)) return "speed";
      return "returned";
    }
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel };
      // Where the rim is, in tooth-and-gap periods. At 0 a gap faces the light.
      const phase = (shift * time) / TRIP_SECONDS;
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };

      // ── The light's path, faint, and the light on it.
      ctx.strokeStyle = hexToRgba(tokens.amber, 0.25);
      ctx.lineWidth = 1;
      const top = path(0.4999);
      const bottom = path(0.5001);
      line(wheelX, beamY, top.x, top.y);
      line(bottom.x, bottom.y, wheelX, beamY);
      line(wheelX, beamY, lampX, eyeY);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(activeKey === "away" ? 4 : 2.5);
      const N = 240;
      for (const [from, to] of [
        [0, N / 2],
        [N / 2, N],
      ]) {
        let drawing = false;
        ctx.beginPath();
        for (let i = from; i <= to; i++) {
          const s = Math.min(1, Math.max(0, i / N));
          const lit = wheelOpen(phase - shift * s);
          const p = i === N / 2 && from === 0 ? top : path(s);
          if (lit && drawing) ctx.lineTo(p.x, p.y);
          else if (lit) ctx.moveTo(p.x, p.y);
          drawing = lit;
        }
        ctx.stroke();
      }
      ctx.lineWidth = u(2.5);
      line(lampX, lampY, wheelX, beamY);
      const seen = wheelOpen(phase) && wheelOpen(phase - shift);
      if (seen) line(wheelX, beamY, lampX, eyeY);

      // ── The rim, edge on: teeth moving past the light.
      const toothW = o(8);
      ctx.save();
      ctx.beginPath();
      ctx.rect(wheelX - toothW, rimTop, toothW * 2, rimBottom - rimTop);
      ctx.clip();
      ctx.fillStyle = activeKey === "shift" ? tokens.magenta : hexToRgba(tokens.magenta, 0.8);
      const reach = Math.ceil((rimBottom - rimTop) / toothPeriod) + 1;
      const offset = phase - Math.floor(phase);
      for (let k = -reach; k <= reach; k++) {
        // Gap centres sit on whole periods, tooth centres half-way between.
        const centre = beamY + (k + 0.5 + offset) * toothPeriod;
        ctx.fillRect(wheelX - toothW / 2, centre - toothPeriod / 4, toothW, toothPeriod / 2);
      }
      ctx.restore();

      // ── Mirror, lamp and eye.
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = o(3);
      line(mirrorX + o(2), beamY - spread - o(8), mirrorX + o(2), beamY + spread + o(8));
      ctx.fillStyle = tokens.amber;
      ctx.shadowColor = hexToRgba(tokens.amber, 0.7);
      ctx.shadowBlur = o(10);
      ctx.beginPath();
      ctx.arc(lampX, lampY, o(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.ellipse(lampX, eyeY, o(9), o(5.5), 0, 0, Math.PI * 2);
      ctx.fillStyle = tokens.bg;
      ctx.fill();
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      ctx.stroke();
      ctx.fillStyle = seen ? tokens.amber : tokens.textMute;
      ctx.beginPath();
      ctx.arc(lampX, eyeY, o(3), 0, Math.PI * 2);
      ctx.fill();
      if (activeKey === "returned") drawFocusRing(ctx, lampX, eyeY, o(14), tokens.amber, tokens.scale);

      const words = { ...small, direction: "inherit" as const };
      drawLabel(ctx, t("lamp"), lampX, lampY - o(8) - u(8), { ...words, align: "center" });
      drawLabel(ctx, t("eye"), lampX, eyeY + o(8) + u(9), { ...words, align: "center" });
      drawLabel(ctx, t("wheelPlace"), wheelX, u(12), { ...words, align: "center" });
      drawLabel(ctx, t("mirrorPlace"), width - u(6), u(12), { ...words, align: "right" });
      const dimY = topH - u(12);
      ctx.strokeStyle = activeKey === "away" ? tokens.textBright : tokens.axes;
      ctx.lineWidth = 1;
      line(wheelX, dimY, mirrorX, dimY);
      line(wheelX, dimY - u(4), wheelX, dimY + u(4));
      line(mirrorX, dimY - u(4), mirrorX, dimY + u(4));
      drawLabel(ctx, `${DISTANCE} m`, (wheelX + mirrorX) / 2, dimY, {
        ...small,
        align: "center",
        plate: tokens.bg,
        scale: tokens.scale,
      });

      // ── Graph: share of the light that comes back.
      drawLabel(ctx, t("graphTitle"), plot.x, plot.y - u(12), { ...words, font: tokens.fontLabel });
      ctx.lineWidth = 1;
      for (const share of [0, 0.5, 1]) {
        ctx.strokeStyle = share === 0 ? tokens.axes : tokens.grid;
        line(plot.x, plotY(share), plot.x + plot.w, plotY(share));
        drawLabel(ctx, `${share * 100}%`, plot.x - u(6), plotY(share), { ...small, align: "right" });
      }
      for (let n = 0; n <= TURNS_MAX; n += 10) {
        ctx.strokeStyle = n === 0 ? tokens.axes : tokens.grid;
        line(plotX(n), plot.y, plotX(n), plot.y + plot.h);
        drawLabel(ctx, `${n}`, plotX(n), plot.y + plot.h + u(11), { ...small, align: "center" });
      }
      drawLabel(ctx, t("graphAxis"), plot.x + plot.w, height - u(10), { ...words, align: "right" });

      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(4), u(4)]);
      line(plotX(FIZEAU_TURNS), plot.y + u(18), plotX(FIZEAU_TURNS), plot.y + plot.h);
      ctx.setLineDash([]);
      drawLabel(ctx, `1849: ${FIZEAU_TURNS}`, plotX(FIZEAU_TURNS), plot.y + u(9), {
        ...small,
        color: tokens.cyan,
        align: "center",
      });

      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(activeKey === "returned" ? 3 : 2);
      ctx.beginPath();
      for (let i = 0; i <= 400; i++) {
        const n = (i / 400) * TURNS_MAX;
        const y = plotY(fizeauReturn(n, TEETH, DISTANCE));
        if (i === 0) ctx.moveTo(plotX(n), y);
        else ctx.lineTo(plotX(n), y);
      }
      ctx.stroke();
      ctx.fillStyle = tokens.textBright;
      ctx.beginPath();
      ctx.arc(plotX(turns), plotY(returned), u(4.5), 0, Math.PI * 2);
      ctx.fill();
      if (activeKey === "speed" || activeKey === "turns") {
        drawFocusRing(ctx, plotX(turns), plotY(returned), u(10), tokens.textBright, tokens.scale);
      }

      if (pointer && inPlot(pointer.x, pointer.y)) {
        const n = ((pointer.x - plot.x) / plot.w) * TURNS_MAX;
        const share = fizeauReturn(n, TEETH, DISTANCE);
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(1);
        ctx.setLineDash([u(3), u(3)]);
        line(pointer.x, plotY(share), pointer.x, plot.y + plot.h);
        line(plot.x, plotY(share), pointer.x, plotY(share));
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(pointer.x, plotY(share), u(4), 0, Math.PI * 2);
        ctx.stroke();
        const plate = { bounds, font: tokens.fontHudSmall, color: tokens.amber, plate: tokens.bg1, scale: tokens.scale };
        drawLabel(ctx, n.toFixed(1), pointer.x, plot.y + plot.h + u(11), { ...plate, align: "center" });
        drawLabel(ctx, `${Math.round(share * 100)}%`, plot.x - u(4), plotY(share), { ...plate, align: "right" });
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
          <SceneControls playback={playback} note={t("note")} noteKey="slowed" />
          <SceneReadout
            items={[
              { label: t("away"), value: `${(AWAY * 1e6).toFixed(1)} µs`, guideKey: "away" },
              {
                label: t("shift"),
                value: `${(2 * shift).toFixed(2)} ×`,
                color: "var(--color-magenta)",
                guideKey: "shift",
              },
              {
                label: t("returned"),
                value: `${Math.round(returned * 100)}%`,
                color: "var(--color-amber)",
                guideKey: "returned",
              },
              {
                label: t("speed"),
                value: measured === null ? "—" : thousands(measured / 1e3),
                guideKey: "speed",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("turns")}
            guideKey="turns"
            value={turns}
            min={0}
            max={TURNS_MAX}
            step={0.1}
            onChange={(v) => setTurns(Math.round(v * 10) / 10)}
            display={`${turns.toFixed(1)} /s`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button active={turns === FIZEAU_TURNS} onClick={() => setTurns(FIZEAU_TURNS)}>
              {t("fizeau")}
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
