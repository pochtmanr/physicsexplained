"use client";

import { useMemo, useRef, useState } from "react";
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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { entropyOfMixing } from "@/lib/physics/thermodynamics/entropy";
import { MIXING, makeDrifters, mixingPositions, mixingState } from "@/lib/physics/thermodynamics/entropy-figures";

const Y_MAX = 14;
const Y_TICKS = [0, 4, 8, 12];
const T_TICKS = [0, 5, 10, 15];
const SAMPLES = 180;

/**
 * FIG.12c — two gases at one temperature and pressure, and a wall that is
 * taken away. Each gas spreads into the whole box. The entropy gained is
 * worked out from the share of each gas on either side; for one gas on both
 * sides it is zero.
 */
export function EntropyMixingScene() {
  const t = useTranslations("scenes.entropyMixing");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.68,
    maxHeight: 420,
    minHeight: 330,
    fullView: "fill",
  });
  const [different, setDifferent] = useState(true);
  /** Share of the molecules, and of the volume, that belongs to gas A, %. */
  const [share, setShare] = useState(50);
  const x = share / 100;
  const nA = MIXING.moles * x;
  const nB = MIXING.moles - nA;
  const limit = different ? entropyOfMixing({ nA, nB }) : 0;
  const a = useMemo(() => makeDrifters(Math.round(MIXING.particles * x), 11), [x]);
  const b = useMemo(() => makeDrifters(MIXING.particles - Math.round(MIXING.particles * x), 29), [x]);
  const curve = useMemo(
    () =>
      Array.from({ length: SAMPLES + 1 }, (_, i) => {
        const time = (i / SAMPLES) * MIXING.duration;
        return { time, ds: mixingState(a, b, x, time, different).ds };
      }),
    [a, b, x, different],
  );

  // ---- Layout: the box above, the entropy gained below ----
  const u = (n: number) => n * tokens.scale;
  const box = { left: u(8), right: width - u(8), top: u(24), bottom: u(24) + (height - u(24)) * 0.52 };
  const plot = { left: u(30), right: width - u(12), top: box.bottom + u(26), bottom: height - u(24) };
  const X = (time: number) => plot.left + (time / MIXING.duration) * (plot.right - plot.left);
  const Y = (ds: number) => plot.bottom - (ds / Y_MAX) * (plot.bottom - plot.top);
  const wall = box.left + x * (box.right - box.left);

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (py < box.bottom) return px < wall ? "aFirst" : "bFirst";
    if (Math.abs(py - Y(limit)) < u(7)) return "limit";
    if (py > plot.top) return "gained";
    return null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };

    // ---- Box, wall and molecules ----
    const closed = time < MIXING.open;
    if (activeKey === "aFirst" || activeKey === "bFirst") {
      ctx.fillStyle = hexToRgba(tokens.textLabel, 0.14);
      if (activeKey === "aFirst") ctx.fillRect(box.left, box.top, wall - box.left, box.bottom - box.top);
      else ctx.fillRect(wall, box.top, box.right - wall, box.bottom - box.top);
    }
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2);
    ctx.strokeRect(box.left, box.top, box.right - box.left, box.bottom - box.top);
    ctx.strokeStyle = closed ? tokens.textBright : hexToRgba(tokens.textLabel, 0.6);
    ctx.lineWidth = u(closed ? 3 : 1);
    ctx.setLineDash(closed ? [] : [u(4), u(4)]);
    line(wall, box.top, wall, box.bottom);
    ctx.setLineDash([]);
    const now = mixingPositions(a, b, x, time);
    const r = u(2.6);
    const inner = r + u(2);
    const px = (f: number) => box.left + inner + f * (box.right - box.left - 2 * inner);
    const py = (f: number) => box.top + inner + f * (box.bottom - box.top - 2 * inner);
    ctx.fillStyle = tokens.red;
    for (const p of now.a) {
      ctx.beginPath();
      ctx.arc(px(p.x), py(p.y), r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(1.4);
    for (const p of now.b) {
      ctx.beginPath();
      ctx.arc(px(p.x), py(p.y), r, 0, Math.PI * 2);
      if (different) ctx.stroke();
      else ctx.fill();
    }
    const title = { bounds, font: tokens.fontLabel, direction: "inherit" } as const;
    drawLabel(ctx, `● ${t("gasA")}`, box.left, u(12), { ...title, color: tokens.red });
    drawLabel(ctx, different ? `○ ${t("gasB")}` : `● ${t("gasA")}`, box.right, u(12), {
      ...title, color: different ? tokens.cyan : tokens.red, align: "right",
    });

    // ---- Entropy gained against time ----
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    for (const v of Y_TICKS) {
      line(plot.left, Y(v), plot.right, Y(v));
      drawLabel(ctx, String(v), plot.left - u(6), Y(v), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.gridHeavy;
    line(plot.left, plot.top, plot.left, plot.bottom);
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    const name = drawLabel(ctx, "t (s)", plot.right, plot.bottom + u(12), { ...small, align: "right" });
    for (const s of T_TICKS) {
      if (X(s) + u(12) < name.x) drawLabel(ctx, String(s), X(s), plot.bottom + u(12), { ...small, align: "center" });
    }
    drawLabel(ctx, t("axis"), plot.left, plot.top - u(11), { ...small, direction: "inherit" });
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "limit" ? 2.5 : 1.2);
    ctx.setLineDash([u(5), u(4)]);
    line(plot.left, Y(limit), plot.right, Y(limit));
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "gained" ? 3.5 : 2.5);
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(X(0), Y(0));
    for (const p of curve) {
      if (p.time > time) break;
      ctx.lineTo(X(p.time), Y(p.ds));
    }
    const ds = mixingState(a, b, x, time, different).ds;
    ctx.lineTo(X(time), Y(ds));
    ctx.stroke();
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(X(time), Y(ds), u(4), 0, Math.PI * 2);
    ctx.fill();
    drawLabel(ctx, limit.toFixed(limit === 0 ? 0 : 1), plot.right, Y(limit) - u(9), {
      ...small, color: tokens.mint, align: "right",
    });
    if (pointer && pointer.x > plot.left && pointer.x < X(time) && pointer.y > plot.top) {
      const i = Math.round(((pointer.x - plot.left) / (plot.right - plot.left)) * SAMPLES);
      const p = curve[Math.min(SAMPLES, Math.max(0, i))];
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(X(p.time), plot.bottom, X(p.time), Y(p.ds));
      line(plot.left, Y(p.ds), X(p.time), Y(p.ds));
      ctx.setLineDash([]);
      const read = { ...small, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, `${p.ds.toFixed(1)} J/K`, plot.left + u(3), Y(p.ds) - u(10), read);
      drawLabel(ctx, `${p.time.toFixed(1)} s`, X(p.time), plot.bottom - u(10), { ...read, align: "center" });
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: MIXING.duration });
  const shown = mixingState(a, b, x, playback.time, different);
  const { props: gasLink } = useFigureLinkTarget("gases", "scene");
  const percent = (v: number) => `${(v * 100).toFixed(0)} %`;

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
          <SceneControls playback={playback} scrub scrubKey="run" />
          <SceneReadout
            items={[
              { label: t("aFirst"), value: percent(shown.aFirst), color: "var(--color-red)", guideKey: "aFirst" },
              { label: t("bFirst"), value: percent(1 - shown.bFirst), color: "var(--color-cyan)", guideKey: "bFirst" },
              { label: t("gained"), value: `${Math.abs(shown.ds).toFixed(1)} J/K`, color: "var(--color-amber)", guideKey: "gained" },
              { label: t("limit"), value: `${limit.toFixed(1)} J/K`, color: "var(--color-mint)", guideKey: "limit" },
              { label: t("heat"), value: "0 J", guideKey: "heat" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...gasLink}>
            <Button active={different} aria-pressed={different} onClick={() => setDifferent(true)}>
              {t("different")}
            </Button>
            <Button active={!different} aria-pressed={!different} onClick={() => setDifferent(false)}>
              {t("same")}
            </Button>
          </div>
          <SceneSlider
            label={t("share")}
            guideKey="share"
            value={share}
            min={10}
            max={90}
            step={5}
            onChange={setShare}
            display={`${nA.toFixed(1)} + ${nB.toFixed(1)} mol`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
