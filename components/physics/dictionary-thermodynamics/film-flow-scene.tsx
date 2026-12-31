"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { dot } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { filmLevel, filmRate, filmSpeed, levelSpeed, superfluidShare } from "@/lib/physics/thermodynamics/dictionary-m8b-1";
import { polyline } from "./m24-kit";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawCurve } from "./m43-kit";
import { ticks } from "./m53-kit";

/** Level inside above the bath at the start, m, and hours that pass in a second of the animation. */
const START = 0.03;
const HOURS = 0.5;

/** Superfluidity, dictionary figure: a beaker of liquid helium empties itself through the film on its walls. */
export function FilmFlowScene() {
  const t = useTranslations("scenes.filmFlow");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 400, minHeight: 300, initialWidth: 620, fullView: "fill",
  });
  const [kelvin, setKelvin] = useState(1.4);
  const [milli, setMilli] = useState(5);
  const r = milli / 1000;
  const flows = filmRate(kelvin) > 0;
  const level = (hours: number) => filmLevel(START, kelvin, r, hours * 3600) * 100;

  const u = (n: number) => n * tokens.scale;
  const picW = Math.min(u(260), width * 0.38);
  const plot: Plot = { left: picW + u(44), right: width - u(14), top: u(30), bottom: height - u(40), x: [0, 6], y: [0, 3.2] };
  const tank = { left: u(8), right: u(8) + picW, top: u(14), bottom: height - u(12) };
  /** Pixels per centimetre of the picture. */
  const cm = Math.min((tank.bottom - tank.top) / 5.6, picW / 2.6);
  const bath = tank.bottom - 1.5 * cm;
  const mid = (tank.left + tank.right) / 2;
  const [x0, x1] = [mid - (milli / 10) * cm, mid + (milli / 10) * cm];
  const rim = bath - 3.5 * cm;
  const base = bath + 0.7 * cm;

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    if (inPlot(plot, px, py)) return "level";
    if (px < x0 - u(9) || px > x1 + u(9) || py > base || py < rim - u(9)) return null;
    return px > x0 + u(5) && px < x1 - u(5) ? "level" : "film";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: 6 / HOURS,
    draw: (clock) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const hours = clock * HOURS;
      const inside = bath - level(hours) * cm;
      const running = flows && level(hours) > 0;

      // ---- Bath and beaker ----
      ctx.fillStyle = hexToRgba(tokens.blue, 0.28);
      ctx.fillRect(tank.left, bath, x0 - tank.left, tank.bottom - bath);
      ctx.fillRect(x1, bath, tank.right - x1, tank.bottom - bath);
      ctx.fillRect(x0, base, x1 - x0, tank.bottom - base);
      ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "level" ? 0.5 : 0.32);
      ctx.fillRect(x0, inside, x1 - x0, base - inside);
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      polyline(ctx, [[tank.left, tank.top], [tank.left, tank.bottom], [tank.right, tank.bottom], [tank.right, tank.top]]);
      ctx.stroke();
      ctx.lineWidth = u(3);
      polyline(ctx, [[x0, rim], [x0, base], [x1, base], [x1, rim]]);
      ctx.stroke();

      // ---- The film, drawn far too thick, and marks that move with it ----
      if (flows) {
        const g = u(3.5);
        for (const [wall, out] of [[x0, -1], [x1, 1]] as const) {
          const path: [number, number][] = [[wall - out * g, inside], [wall - out * g, rim - g], [wall + out * g, rim - g], [wall + out * g, bath]];
          ctx.strokeStyle = activeKey === "film" ? tokens.magenta : tokens.cyan;
          ctx.lineWidth = u(activeKey === "film" ? 2.6 : 1.6);
          polyline(ctx, path);
          ctx.stroke();
          if (!running) continue;
          const [up, over, down] = [Math.max(0, inside - rim + g), 2 * g, bath - rim + g];
          const whole = up + over + down;
          const count = Math.max(4, Math.round(whole / u(22)));
          for (let i = 0; i < count; i++) {
            const s = ((i / count + clock * 0.12 * (filmSpeed(kelvin) / 0.25)) % 1) * whole;
            const [x, y] = s < up ? [wall - out * g, inside - s] : s < up + over ? [wall - out * g + out * (s - up), rim - g] : [wall + out * g, rim - g + s - up - over];
            dot(ctx, x, y, u(2.4), tokens.textBright);
          }
        }
      }

      // ---- Level against time ----
      drawAxes(ctx, tokens, plot, { bounds, xTicks: ticks(0, 6, 1), yTicks: ticks(0, 3, 1), title: t("levelAxis"), xTitle: t("timeAxis") });
      if (flows) {
        const v = levelSpeed(kelvin, r) * 3.6e5;
        ctx.strokeStyle = tokens.textDim;
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(5), u(4)]);
        drawCurve(ctx, plot, 0, 6, (h) => 3 * Math.exp((-v * h) / 3));
        ctx.setLineDash([]);
      }
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(activeKey === "level" ? 3.2 : 2.2);
      drawCurve(ctx, plot, 0, 6, level);
      dot(ctx, toX(plot, hours), toY(plot, level(hours)), u(5), tokens.magenta);
      const label = { bounds, font: tokens.fontHudSmall, direction: "inherit", plate: tokens.bg1, scale: tokens.scale, align: "right" } as const;
      if (flows) drawLabel(ctx, t("ordinary"), plot.right, plot.top + u(8), { ...label, color: tokens.textDim });
      else drawLabel(ctx, t("noFilm"), plot.right, toY(plot, 2.6), { ...label, color: tokens.cyan });
    },
  });

  const none = t("none");
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} note={t("pace")} noteKey="pace" />
        <SceneReadout
          items={[
            { label: t("level"), value: flows ? `${(levelSpeed(kelvin, r) * 3.6e5).toFixed(2)} cm/h` : none, color: "var(--color-cyan)", guideKey: "level" },
            { label: t("film"), value: flows ? `${(filmSpeed(kelvin) * 100).toFixed(0)} cm/s` : none, guideKey: "film" },
            { label: t("empty"), value: flows ? `${(START / levelSpeed(kelvin, r) / 3600).toFixed(1)} h` : t("never"), guideKey: "empty" },
            { label: t("share"), value: `${(100 * superfluidShare(kelvin)).toFixed(0)}%`, guideKey: "share" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={kelvin} min={1.2} max={2.4} step={0.05} onChange={setKelvin} display={`${kelvin.toFixed(2)} K`} />
        <SceneSlider label={t("radius")} guideKey="radius" value={milli} min={2} max={10} step={1} onChange={setMilli} display={`${milli} mm`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
