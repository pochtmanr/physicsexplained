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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { dot, fixed, line } from "@/components/physics/term-plot-kit";
import {
  DIPOLE_DBI,
  beamGain,
  beamSharpness,
  fromDecibels,
  halfPowerWidth,
  toDecibels,
} from "@/lib/physics/electromagnetism/antenna-beam";

const GAIN_MAX = 20;
/** Reach of the strongest beam, in reaches of an isotropic antenna. */
const REACH_MAX = Math.sqrt(fromDecibels(GAIN_MAX));

/**
 * The edge of equal signal around an antenna: at every point of the outline
 * the signal is as strong as at the dashed circle of an isotropic antenna
 * with the same power. The distance to it goes as the square root of the gain.
 */
export function BeamGainScene() {
  const t = useTranslations("scenes.beamGain");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.42,
    maxHeight: 300,
    minHeight: 210,
    initialWidth: 640,
    fullView: "fill",
  });
  const [gainDb, setGainDb] = useState(10);
  const [aim, setAim] = useState(20);

  const kappa = beamSharpness(fromDecibels(gainDb));
  const angle = (aim * Math.PI) / 180;
  const beamwidth = halfPowerWidth(kappa);
  const there = beamGain(angle, kappa);

  // ---- Layout: the antenna near one end, room for the longest beam ----
  const u = (n: number) => n * tokens.scale;
  // The circle is 1 unit on each side, the beam 10 ahead and at most 1.3 to the side.
  const unit = Math.min((width - u(28)) / (REACH_MAX + 1), (height / 2 - u(28)) / 1.35);
  const ax = (width - unit * (REACH_MAX + 1)) / 2 + unit;
  const ay = height / 2;
  const reachAt = (a: number) => Math.sqrt(beamGain(a, kappa)) * unit;
  const receiver = { x: ax + reachAt(angle) * Math.cos(angle), y: ay - reachAt(angle) * Math.sin(angle) };

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - receiver.x, y - receiver.y) < u(12)) return "toward";
    const r = Math.hypot(x - ax, y - ay);
    const a = Math.abs(Math.atan2(y - ay, x - ax));
    if (r > u(10) && Math.abs(r - unit) < u(6)) return "isotropic";
    if (r > reachAt(a) + u(9)) return null;
    return beamwidth !== null && Math.abs(a - beamwidth / 2) * r < u(6) ? "beamwidth" : "peak";
  });
  const { activeKey } = hover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;

    // ---- Beam ----
    ctx.beginPath();
    for (let i = 0; i <= 360; i++) {
      // More points near the axis, where a sharp beam turns quickly.
      const s = i / 180 - 1;
      const a = Math.sign(s) * s * s * Math.PI;
      const r = reachAt(a);
      if (i === 0) ctx.moveTo(ax + r * Math.cos(a), ay - r * Math.sin(a));
      else ctx.lineTo(ax + r * Math.cos(a), ay - r * Math.sin(a));
    }
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.cyan, on("peak") ? 0.28 : 0.14);
    ctx.fill();
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("peak") ? 3 : 2);
    ctx.stroke();

    // ---- The same power sent evenly ----
    ctx.strokeStyle = on("isotropic") ? tokens.textBright : tokens.textMute;
    ctx.lineWidth = u(on("isotropic") ? 2.5 : 1.5);
    ctx.setLineDash([u(4), u(4)]);
    ctx.beginPath();
    ctx.arc(ax, ay, unit, 0, Math.PI * 2);
    ctx.stroke();

    // ---- Half-power directions ----
    if (beamwidth !== null) {
      ctx.strokeStyle = on("beamwidth") ? tokens.magenta : hexToRgba(tokens.magenta, 0.6);
      ctx.lineWidth = u(on("beamwidth") ? 2.5 : 1.25);
      ctx.setLineDash([u(6), u(4)]);
      for (const side of [1, -1]) {
        const a = (side * beamwidth) / 2;
        line(ctx, ax, ay, ax + reachAt(a) * Math.cos(a), ay - reachAt(a) * Math.sin(a));
      }
    }
    ctx.setLineDash([]);

    // ---- Direction of the receiver, and the antenna ----
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("toward") || on("aim") ? 3 : 1.75);
    line(ctx, ax, ay, receiver.x, receiver.y);
    dot(ctx, receiver.x, receiver.y, u(on("toward") || on("aim") ? 7 : 5), tokens.amber);
    dot(ctx, ax, ay, u(4.5), tokens.textBright);

    drawLabel(ctx, t("isotropicLabel"), ax - unit, ay + Math.max(unit, unit * 1.3) + u(14), {
      bounds,
      color: tokens.textLabel,
      font: tokens.fontHudSmall,
      direction: "inherit",
    });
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
          <SceneReadout
            items={[
              {
                label: t("peak"),
                value: `${gainDb.toFixed(1)} dBi = ${fixed(gainDb - DIPOLE_DBI, 1)} dBd`,
                color: "var(--color-cyan)",
                guideKey: "peak",
              },
              { label: t("power"), value: `× ${fromDecibels(gainDb).toFixed(1)}`, guideKey: "power" },
              {
                label: t("beamwidth"),
                value: beamwidth === null ? "—" : `${((beamwidth * 180) / Math.PI).toFixed(0)}°`,
                color: "var(--color-magenta)",
                guideKey: "beamwidth",
              },
              {
                label: t("toward"),
                // Far off the axis the smooth beam has practically nothing left.
                value: toDecibels(there) < -40 ? "< −40 dBi" : `${fixed(toDecibels(there), 1)} dBi`,
                color: "var(--color-amber)",
                guideKey: "toward",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("gain")}
            guideKey="gain"
            value={gainDb}
            min={0}
            max={GAIN_MAX}
            step={0.5}
            onChange={setGainDb}
            display={`${gainDb.toFixed(1)} dBi`}
          />
          <SceneSlider
            label={t("aim")}
            guideKey="aim"
            value={aim}
            min={0}
            max={180}
            step={1}
            onChange={setAim}
            display={`${aim}°`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
