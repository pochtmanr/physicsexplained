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
  hexToRgba,
  niceTicks,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  SLIT_FIGURE_SIZE,
  drawAxes,
  drawProbe,
  drawSlits,
  drawStrip,
  drawStripFrame,
  lightColor,
  slitLayout,
  traceCurve,
  wallHit,
} from "@/components/physics/slit-figure";
import {
  PHOTONS,
  RUN_SECONDS,
  binShares,
  fringeSpacing,
  landingPoints,
  photonsLanded,
  seededRandom,
  twoSlits,
  twoSlitsPathKnown,
} from "@/lib/physics/double-slit";

type Mode = "particle" | "wave";

/** Width of each slit, mm: narrow, so the fringes keep nearly the same height. */
const SLIT = 0.02;
/** Half of the screen shown, mm. */
const HALF = 8;
const BINS = 160;
/** Top of the wave graph, in units of one slit's peak. */
const WAVE_TOP = 4.4;

/**
 * FIG.49: the fringes, as a steady wave pattern or built from single photons.
 * Every photon keeps one random number for the whole run and lands where that
 * share of the light lies below it, so the picture is a function of time and
 * the sliders. With the path recorded the two slits add without fringes.
 */
export function DoubleSlitBuildupScene() {
  const t = useTranslations("scenes.doubleSlitBuildup");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, SLIT_FIGURE_SIZE);
  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  const [mode, setMode] = useState<Mode>("particle");
  const [recorded, setRecorded] = useState(false);
  const [d, setD] = useState(0.25); // mm
  const [nm, setNm] = useState(550);
  const [distance, setDistance] = useState(500); // mm

  const spacing = fringeSpacing(d, nm, distance);
  const intensity = (y: number) =>
    recorded ? twoSlitsPathKnown(y, SLIT, nm, distance) : twoSlits(y, d, SLIT, nm, distance);

  const photons = useMemo(() => {
    const across = seededRandom(1909);
    const along = seededRandom(1801);
    return {
      across: Float32Array.from({ length: PHOTONS }, across),
      along: Float32Array.from({ length: PHOTONS }, along),
    };
  }, []);
  const { points, bins, shares, peakShare } = useMemo(() => {
    const pattern = (y: number) =>
      recorded ? twoSlitsPathKnown(y, SLIT, nm, distance) : twoSlits(y, d, SLIT, nm, distance);
    const landed = landingPoints(photons.across, pattern, HALF);
    const share = binShares(pattern, HALF, BINS);
    return {
      points: landed,
      bins: Uint8Array.from(landed, (y) =>
        Math.min(BINS - 1, Math.floor(((y + HALF) / (2 * HALF)) * BINS)),
      ),
      shares: share,
      peakShare: Math.max(...share),
    };
  }, [photons, recorded, d, nm, distance]);

  const lay = slitLayout(width, height, scale, HALF, { strip: 0.18 });
  const inPlot = (x: number, y: number) =>
    x >= lay.left && x <= lay.right && y >= lay.plotTop && y <= lay.plotBottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < lay.left || x > lay.right) return null;
    if (y < lay.stripTop) {
      if (y > lay.wall + u(4) && x < lay.left + u(30)) return "distance";
      const hit = wallHit(lay, { d, a: SLIT }, x, y);
      return hit === "width" ? "path" : hit;
    }
    if (y <= lay.stripBottom) return "dots";
    if (!recorded && y < lay.stripBottom + u(8)) return "fringe";
    return inPlot(x, y) ? "graph" : null;
  });
  const linkMode = useFigureLinkTarget("view", "scene");
  const linkPath = useFigureLinkTarget("path", "scene");

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    drawSlits(ctx, lay, tokens, { d, a: SLIT, nm, watched: recorded, activeKey });

    const xTitle = t("positionAxis");
    if (mode === "wave") {
      drawStrip(ctx, lay, nm, (mm) => intensity(mm) / 4);
      drawAxes(ctx, lay, tokens, {
        top: WAVE_TOP,
        yTicks: [0, 1, 2, 3, 4],
        yTitle: t("intensityAxis"),
        xTitle,
      });
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(activeKey === "graph" ? 3 : 2);
      ctx.lineJoin = "round";
      traceCurve(ctx, lay, WAVE_TOP, intensity);
      if (pointer && inPlot(pointer.x, pointer.y)) {
        drawProbe(ctx, lay, tokens, pointer.x, WAVE_TOP, intensity, tokens.cyan);
      }
    } else {
      const n = photonsLanded(time);
      drawStrip(ctx, lay, nm, () => 0);
      // Smaller dots for a full screen, or the bright bands fill up
      const dot = u(n < 300 ? 2.4 : n < 3000 ? 1.7 : 1.2);
      const room = lay.stripBottom - lay.stripTop - 2 * u(3);
      ctx.fillStyle = lightColor(nm);
      ctx.globalAlpha = n < 1500 ? 1 : 0.75;
      const counts = new Array<number>(BINS).fill(0);
      for (let i = 0; i < n; i++) {
        counts[bins[i]]++;
        ctx.fillRect(
          lay.toX(points[i]) - dot / 2,
          lay.stripTop + u(3) + photons.along[i] * room - dot / 2,
          dot,
          dot,
        );
      }
      ctx.globalAlpha = 1;

      const top = Math.max(5, 1.15 * Math.max(n * peakShare, ...counts));
      drawAxes(ctx, lay, tokens, {
        top,
        yTicks: niceTicks(0, top, 4).ticks.filter(Number.isInteger),
        yTitle: t("countAxis"),
        xTitle,
      });
      const binW = (lay.right - lay.left) / BINS;
      const perPx = (lay.plotBottom - lay.plotTop) / top;
      ctx.fillStyle = hexToRgba(tokens.cyan, activeKey === "graph" ? 0.9 : 0.6);
      counts.forEach((c, b) => {
        if (c > 0) ctx.fillRect(lay.left + b * binW, lay.plotBottom - c * perPx, binW, c * perPx);
      });
      // What the wave pattern leads us to expect for this many photons
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.2);
      const total = shares.reduce((sum, _, b) => sum + intensity(-HALF + ((b + 0.5) * 2 * HALF) / BINS), 0);
      traceCurve(ctx, lay, top, (mm) => (n * intensity(mm)) / total);
    }
    drawStripFrame(ctx, lay, tokens, activeKey === "dots");

    if (!recorded) {
      // Where λL/d puts the bright fringes
      const on = activeKey === "fringe" || activeKey === "spacing";
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on ? 3 : 2);
      for (let m = -Math.floor(HALF / spacing); m <= HALF / spacing; m++) {
        ctx.beginPath();
        ctx.moveTo(lay.toX(m * spacing), lay.stripBottom + u(1));
        ctx.lineTo(lay.toX(m * spacing), lay.stripBottom + u(6));
        ctx.stroke();
      }
    }
  };

  const playback = useScenePlayback({ elementRef: containerRef, duration: RUN_SECONDS, draw });
  const landed = photonsLanded(playback.time);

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
          {mode === "particle" ? <SceneControls playback={playback} scrub scrubKey="time" /> : null}
          <SceneReadout
            items={[
              ...(mode === "particle"
                ? [{ label: t("photons"), value: landed.toLocaleString("en-US"), guideKey: "photons" }]
                : []),
              {
                label: t("fringe"),
                value: recorded ? "–" : `λL/d = ${spacing.toFixed(2)} mm`,
                color: "var(--color-amber)",
                guideKey: "fringe",
              },
            ]}
          />
          <p aria-live="polite" className="mt-1 px-2 text-xs text-[var(--color-fg-1)]">
            {t(recorded ? "pathKnown" : "pathOpen")}
          </p>
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...linkMode.props}>
            {(["particle", "wave"] as const).map((m) => (
              <Button key={m} active={mode === m} aria-pressed={mode === m} onClick={() => setMode(m)}>
                {t(m === "particle" ? "particleView" : "waveView")}
              </Button>
            ))}
          </div>
          <div className="figure-link flex flex-wrap items-center gap-2" {...linkPath.props}>
            {[false, true].map((r) => (
              <Button
                key={String(r)}
                active={recorded === r}
                aria-pressed={recorded === r}
                onClick={() => setRecorded(r)}
              >
                {t(r ? "recordPath" : "leavePath")}
              </Button>
            ))}
          </div>
          <SceneSlider
            label={t("spacing")}
            guideKey="spacing"
            value={d}
            min={0.1}
            max={0.5}
            step={0.01}
            onChange={setD}
            display={`d = ${d.toFixed(2)} mm`}
          />
          <SceneSlider
            label={t("wavelength")}
            guideKey="wavelength"
            value={nm}
            min={400}
            max={700}
            step={10}
            onChange={setNm}
            display={`λ = ${nm} nm`}
          />
          <SceneSlider
            label={t("distance")}
            guideKey="distance"
            value={distance}
            min={500}
            max={1000}
            step={50}
            onChange={setDistance}
            display={`L = ${(distance / 1000).toFixed(2)} m`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
