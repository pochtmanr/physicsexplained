"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { GuideRow, drawFieldMark, drawLegend } from "@/components/physics/aharonov-bohm-kit";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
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
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { abElectronHits, abEnvelope, abIntensity, type AbField } from "@/lib/physics/electromagnetism/aharonov-bohm";

/** Half of the screen shown, in fringe spacings. */
const S_MAX = 3.5;
const ELECTRONS = 700;
/** Seconds for all of them to arrive. */
const DURATION = 7;
const STEPS = 280;
const GHOST_DASH = [4, 3];

/**
 * Two slits with a coil between the paths. Electrons land one by one and build
 * the fringes. Field in the coil: the fringes move under a fixed envelope.
 * The same flux spread over the paths: the whole pattern moves.
 */
export function TwoSlitWithSolenoidScene() {
  const t = useTranslations("scenes.abTwoSlit");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 440,
    minHeight: 320,
    initialWidth: 640,
    fullView: "fill",
  });
  const [flux, setFlux] = useState(0.5);
  const [field, setField] = useState<AbField>("coil");
  const hits = useMemo(() => abElectronHits(ELECTRONS, flux, field, S_MAX), [flux, field]);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const top = u(26);
  const bottom = height - u(28);
  const cy = (top + bottom) / 2;
  const toY = (s: number) => cy + (s / S_MAX) * ((bottom - top) / 2);
  const source = { x: u(18), y: cy };
  const strip = { left: width * 0.54, right: width * 0.64 };
  const graph = { left: strip.right + u(10), right: width - u(12) };
  const slitX = source.x + (strip.left - source.x) * 0.3;
  const slitDy = (bottom - top) * 0.2;
  const coil = { x: slitX + u(26), y: cy, r: u(13) };
  const toX = (i: number) => graph.left + i * (graph.right - graph.left);
  const landing = field === "beam" ? flux : 0;
  /** Height of path ±1 at `x` behind the slits: straight, or a parabola in a field. */
  const pathY = (x: number, side: 1 | -1) => {
    const f = (x - slitX) / (strip.left - slitX);
    return cy - side * slitDy * (1 - f) + (toY(landing) - cy) * f * f;
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x >= strip.left && x <= strip.right) return "hits";
    if (x >= graph.left) {
      const s = ((y - cy) / ((bottom - top) / 2)) * S_MAX;
      if (Math.abs(s) > S_MAX) return null;
      const env = abEnvelope(field === "beam" ? s - flux : s);
      return Math.abs(x - toX(env)) < u(9) ? "envelope" : "shift";
    }
    if (field === "coil" && Math.hypot(x - coil.x, y - coil.y) < coil.r + u(6)) return "flux";
    if (x > slitX && ([1, -1] as const).some((side) => Math.abs(y - pathY(x, side)) < u(9))) return "paths";
    if (field === "beam" && x > slitX) return "field";
    return null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const name = { bounds, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- The field ----
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(1.25);
    if (field === "beam") {
      const gap = u(24);
      ctx.strokeStyle = hexToRgba(tokens.cyan, on("field") || on("flux") ? 1 : 0.25 + 0.3 * Math.min(1, flux));
      if (flux > 0) {
        for (let x = slitX + u(16); x < strip.left - u(6); x += gap) {
          for (let y = top + u(10); y < bottom - u(4); y += gap) drawFieldMark(ctx, x, y, u(2.5));
        }
      }
    } else {
      ctx.fillStyle = hexToRgba(tokens.cyan, 0.08 + 0.12 * flux);
      ctx.beginPath();
      ctx.arc(coil.x, coil.y, coil.r, 0, Math.PI * 2);
      ctx.fill();
      if (flux > 0) {
        for (const [dx, dy] of [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]]) {
          drawFieldMark(ctx, coil.x + dx * u(7), coil.y + dy * u(7), u(2));
        }
      }
      ctx.strokeStyle = tokens.textDim;
      ctx.beginPath();
      ctx.arc(coil.x, coil.y, coil.r, 0, Math.PI * 2);
      ctx.stroke();
      if (on("flux") || on("field")) drawFocusRing(ctx, coil.x, coil.y, coil.r + u(5), tokens.cyan, tokens.scale);
    }

    // ---- Paths to the middle fringe ----
    ctx.strokeStyle = hexToRgba(tokens.amber, on("paths") ? 1 : 0.75);
    ctx.lineWidth = u(on("paths") ? 2.5 : 1.5);
    for (const side of [1, -1] as const) {
      ctx.beginPath();
      ctx.moveTo(source.x, source.y);
      for (let i = 0; i <= 24; i++) {
        const x = slitX + (i / 24) * (strip.left - slitX);
        ctx.lineTo(x, pathY(x, side));
      }
      ctx.stroke();
    }

    // ---- Source and slits ----
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(source.x, source.y, u(5), 0, Math.PI * 2);
    ctx.fill();
    // Below the ray to the lower slit, however steep it is.
    const ray = (slitDy * (u(48) - source.x)) / (slitX - source.x);
    drawLabel(ctx, t("source"), source.x, cy + ray + u(12), { ...name, align: "center" });
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(3);
    const gap = u(6);
    line(slitX, top, slitX, cy - slitDy - gap);
    line(slitX, cy - slitDy + gap, slitX, cy + slitDy - gap);
    line(slitX, cy + slitDy + gap, slitX, bottom);
    drawLabel(ctx, t("slits"), slitX, u(12), { ...name, align: "center" });
    if (field === "coil") {
      drawLabel(ctx, t("coil"), coil.x, coil.y + coil.r + u(9), {
        ...name,
        align: "center",
        plate: tokens.bg,
        scale: tokens.scale,
      });
    }

    // ---- The screen, electron by electron ----
    ctx.fillStyle = hexToRgba(tokens.cyan, on("hits") ? 0.12 : 0.05);
    ctx.fillRect(strip.left, top, strip.right - strip.left, bottom - top);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1);
    line(strip.left, top, strip.left, bottom);
    const landed = Math.floor((time / DURATION) * ELECTRONS);
    ctx.fillStyle = hexToRgba(tokens.textBright, 0.8);
    const dot = u(0.9);
    for (let i = 0; i < landed; i++) {
      const x = strip.left + dot + hits[i].across * (strip.right - strip.left - 2 * dot);
      ctx.beginPath();
      ctx.arc(x, toY(hits[i].s), dot, 0, Math.PI * 2);
      ctx.fill();
    }
    drawLabel(ctx, t("screen"), (strip.left + strip.right) / 2, u(12), { ...name, align: "center" });

    // ---- The graph beside it ----
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    line(graph.left, top, graph.left, bottom);
    ctx.strokeStyle = tokens.grid;
    line(strip.left, cy, graph.right, cy);
    const curve = (value: (s: number) => number) => {
      ctx.beginPath();
      for (let i = 0; i <= STEPS; i++) {
        const s = -S_MAX + (i / STEPS) * 2 * S_MAX;
        if (i === 0) ctx.moveTo(toX(value(s)), toY(s));
        else ctx.lineTo(toX(value(s)), toY(s));
      }
    };
    const live = (s: number) => abIntensity(s, flux, field);
    curve(live);
    ctx.lineTo(graph.left, bottom);
    ctx.lineTo(graph.left, top);
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.14);
    ctx.fill();
    ctx.strokeStyle = hexToRgba(tokens.textLabel, 0.8);
    ctx.lineWidth = u(1);
    ctx.setLineDash(GHOST_DASH.map(u));
    curve((s) => abIntensity(s, 0));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = on("envelope") ? tokens.purple : hexToRgba(tokens.purple, 0.7);
    ctx.lineWidth = u(on("envelope") ? 3 : 1.25);
    curve((s) => abEnvelope(field === "beam" ? s - flux : s));
    ctx.stroke();
    ctx.strokeStyle = on("envelope") ? hexToRgba(tokens.cyan, 0.35) : tokens.cyan;
    ctx.lineWidth = u(on("shift") || on("phase") ? 3 : 2);
    curve(live);
    ctx.stroke();
    if (flux >= 0.15) {
      drawArrow(ctx, graph.left + u(9), cy, graph.left + u(9), toY(flux), tokens.mint, u(2), u(6));
    }
    drawLabel(ctx, t("brightness"), (graph.left + graph.right) / 2, u(12), { ...name, align: "center" });
    drawLegend(
      ctx,
      [
        { text: t("now"), color: tokens.cyan },
        { text: t("noFlux"), color: tokens.textLabel, dash: GHOST_DASH },
        { text: t("envelope"), color: tokens.purple },
      ],
      width / 2,
      height - u(11),
      tokens,
      bounds,
    );

    // ---- Measurement at the pointer ----
    if (pointer && pointer.x >= graph.left && pointer.y >= top && pointer.y <= bottom) {
      const s = ((pointer.y - cy) / ((bottom - top) / 2)) * S_MAX;
      const x = toX(live(s));
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(strip.left, pointer.y, x, pointer.y);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(x, pointer.y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, `${Math.round(100 * live(s))}%`, x + u(8), pointer.y - u(11), {
        bounds,
        color: tokens.cyan,
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION });
  const landed = Math.floor((playback.time / DURATION) * ELECTRONS);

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
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              { label: t("phase"), value: `${(2 * flux).toFixed(2)}π`, guideKey: "phase" },
              { label: t("shift"), value: flux.toFixed(2), color: "var(--color-mint)", guideKey: "shift" },
              { label: t("hits"), value: String(landed), guideKey: "hits" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("flux")}
            guideKey="flux"
            value={flux}
            min={0}
            max={2}
            step={0.01}
            onChange={setFlux}
            display={`${flux.toFixed(2)} h/e`}
          />
          <GuideRow guideKey="field">
            <span className="text-sm text-[var(--color-fg-2)]">{t("field")}</span>
            <Button active={field === "coil"} aria-pressed={field === "coil"} onClick={() => setField("coil")}>
              {t("inCoil")}
            </Button>
            <Button active={field === "beam"} aria-pressed={field === "beam"} onClick={() => setField("beam")}>
              {t("onPaths")}
            </Button>
          </GuideRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
