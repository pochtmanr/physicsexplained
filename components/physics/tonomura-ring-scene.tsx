"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { GuideRow } from "@/components/physics/aharonov-bohm-kit";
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
import { fringeOffset, hologramIntensity, ringFlux, ringPhase } from "@/lib/physics/electromagnetism/aharonov-bohm";

/** Largest flux of the magnet, in units of h/2e. */
const FLUX_MAX = 4;
/** Fringes across the picture, and the ring's radii as parts of its side. */
const FRINGES = 9;
const HOLE = 0.19;
const RING = 0.32;
const PHASE_TICKS = ["0", "π", "2π", "3π", "4π"];

/**
 * The 1986 test as a picture: fringes seen through the hole of a magnetised
 * ring and around it. A superconducting shell admits only whole units h/2e of
 * flux, so the fringes in the hole are either in line or half a fringe out.
 */
export function TonomuraRingScene() {
  const t = useTranslations("scenes.abRing");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  // One height for every width: side by side when wide, stacked when narrow.
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 430,
    minHeight: 430,
    initialWidth: 640,
    fullView: "fill",
  });
  const [magnet, setMagnet] = useState(1.2);
  const [cold, setCold] = useState(true);
  const flux = ringFlux(magnet, cold);
  const phase = ringPhase(flux);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(520);
  const side = wide ? Math.min(height - u(24), width * 0.5) : Math.min(width - u(20), height * 0.5);
  const image = wide
    ? { x: u(10), y: (height - side) / 2 }
    : { x: (width - side) / 2, y: u(8) };
  const centre = { x: image.x + side / 2, y: image.y + side / 2 };
  const plot = wide
    ? { left: image.x + side + u(46), right: width - u(16), top: u(40), bottom: height - u(50) }
    : { left: u(40), right: width - u(16), top: image.y + side + u(34), bottom: height - u(42) };
  const toX = (f: number) => plot.left + (f / FLUX_MAX) * (plot.right - plot.left);
  const toY = (f: number) => plot.bottom - (f / FLUX_MAX) * (plot.bottom - plot.top);
  const spacing = side / FRINGES;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const r = Math.hypot(x - centre.x, y - centre.y) / side;
    if (r < HOLE) return "offset";
    if (r < RING) return "flux";
    if (x < plot.left - u(30) || y < plot.top - u(20)) return null;
    if (Math.hypot(x - toX(magnet), y - toY(flux)) < u(12)) return "phase";
    return x <= plot.right && y <= plot.bottom ? "shell" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const plate = { plate: tokens.bg, scale: tokens.scale, align: "center" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };
    const disc = (r: number) => {
      ctx.beginPath();
      ctx.arc(centre.x, centre.y, r * side, 0, Math.PI * 2);
    };

    // ---- The picture: upright fringes, a bright one through the centre ----
    const fringes = (from: number, to: number, shift: number) => {
      const step = side / 180;
      for (let x = from; x < to; x += step) {
        const value = hologramIntensity((x + step / 2 - centre.x) / spacing, shift);
        ctx.fillStyle = hexToRgba(tokens.amber, 0.06 + 0.8 * value);
        ctx.fillRect(x, image.y, Math.min(step, to - x) + 0.4, side);
      }
    };
    ctx.save();
    ctx.beginPath();
    ctx.rect(image.x, image.y, side, side);
    ctx.clip();
    fringes(image.x, image.x + side, 0);
    disc(RING);
    ctx.fillStyle = tokens.bg1;
    ctx.fill();
    ctx.save();
    disc(HOLE);
    ctx.clip();
    ctx.fillStyle = tokens.bg;
    ctx.fillRect(image.x, image.y, side, side);
    fringes(centre.x - HOLE * side, centre.x + HOLE * side, phase);
    ctx.restore();
    ctx.restore();
    ctx.strokeStyle = on("flux") || on("shell") ? tokens.cyan : tokens.textDim;
    ctx.lineWidth = u(on("flux") || on("shell") ? 3 : 1.5);
    disc(RING);
    ctx.stroke();
    disc(HOLE);
    ctx.stroke();
    // The middle fringe outside, continued across the hole.
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("offset") ? 2 : 1);
    ctx.setLineDash([u(4), u(4)]);
    line(centre.x, image.y, centre.x, image.y + side);
    ctx.setLineDash([]);
    if (on("offset")) drawFocusRing(ctx, centre.x, centre.y, HOLE * side + u(5), tokens.amber, tokens.scale);
    drawLabel(ctx, t("ring"), centre.x, centre.y + ((HOLE + RING) / 2) * side, { ...prose, ...plate });

    // ---- Phase against the magnet's own flux ----
    ctx.lineWidth = 1;
    PHASE_TICKS.forEach((tick, i) => {
      ctx.strokeStyle = tokens.grid;
      line(plot.left, toY(i), plot.right, toY(i));
      drawLabel(ctx, tick, plot.left - u(6), toY(i), { ...small, align: "right" });
      ctx.strokeStyle = tokens.axes;
      line(toX(i), plot.bottom, toX(i), plot.bottom + u(4));
      drawLabel(ctx, String(i), toX(i), plot.bottom + u(13), { ...small, align: "center" });
    });
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    drawLabel(ctx, t("phaseAxis"), u(6) + (wide ? image.x + side : 0), plot.top - u(16), prose);
    drawLabel(ctx, t("fluxAxis"), (plot.left + plot.right) / 2, plot.bottom + u(31), { ...prose, align: "center" });

    const strong = (active: boolean, color: string) => {
      ctx.strokeStyle = active ? color : hexToRgba(color, 0.35);
      ctx.lineWidth = u(active ? (on("shell") ? 3 : 2) : 1.5);
    };
    strong(!cold, tokens.orange);
    line(toX(0), toY(0), toX(FLUX_MAX), toY(FLUX_MAX));
    strong(cold, tokens.cyan);
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(0));
    for (let n = 1; n <= FLUX_MAX; n++) {
      ctx.lineTo(toX(n - 0.5), toY(n - 1));
      ctx.lineTo(toX(n - 0.5), toY(n));
    }
    ctx.lineTo(toX(FLUX_MAX), toY(FLUX_MAX));
    ctx.stroke();

    const x = toX(magnet);
    const y = toY(flux);
    const color = cold ? tokens.cyan : tokens.orange;
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(3), u(3)]);
    line(x, y, x, plot.bottom);
    line(plot.left, y, x, y);
    ctx.setLineDash([]);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (on("phase") || on("magnet")) drawFocusRing(ctx, x, y, u(10), color, tokens.scale);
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
              { label: t("flux"), value: `${flux.toFixed(2)} h/2e`, guideKey: "flux" },
              { label: t("phase"), value: `${flux.toFixed(2)}π`, guideKey: "phase" },
              {
                label: t("offset"),
                value: fringeOffset(phase).toFixed(2),
                color: "var(--color-amber)",
                guideKey: "offset",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("magnet")}
            guideKey="magnet"
            value={magnet}
            min={0}
            max={FLUX_MAX}
            step={0.05}
            onChange={setMagnet}
            display={`${magnet.toFixed(2)} h/2e`}
          />
          <GuideRow guideKey="shell">
            <span className="text-sm text-[var(--color-fg-2)]">{t("shell")}</span>
            <Button active={cold} aria-pressed={cold} onClick={() => setCold(true)}>
              {t("superconducting")}
            </Button>
            <Button active={!cold} aria-pressed={!cold} onClick={() => setCold(false)}>
              {t("normal")}
            </Button>
          </GuideRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
