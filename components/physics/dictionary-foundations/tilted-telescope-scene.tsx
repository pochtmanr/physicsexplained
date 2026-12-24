"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawArrow, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { Choices, strokePath, toRad } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { SceneFrame } from "@/components/physics/dictionary-motion/friction-drag-kit";
import { dot, line } from "@/components/physics/term-plot-kit";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import { lightOffAxis, telescopeTilt, tiltInStarFrame } from "@/lib/physics/stellar-aberration";
import { gamma } from "@/lib/physics/relativity/types";

type Frame = "star" | "telescope";
/** Seconds on screen for the light to run down the tube. */
const SHOWN = 4;

/** Light from a star overhead falls through a moving telescope: the tube must lean forward to catch it. */
export function TiltedTelescopeScene() {
  const t = useTranslations("scenes.tiltedTelescope");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const reducedMotion = useReducedMotion();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 400, minHeight: 330, initialWidth: 640, fullView: "fill",
  });
  const [beta, setBeta] = useState(0.3);
  const [tilt, setTilt] = useState(0);
  const [frame, setFrame] = useState<Frame>("star");
  const u = (n: number) => n * tokens.scale;

  const top = u(52);
  const bottom = height - u(44);
  const tube = Math.min(bottom - top, width * 0.72);
  const y0 = bottom - tube;
  const g = gamma(beta);
  // Lengths along the motion are longer by γ in the frame where the tube rests.
  const along = frame === "telescope" ? g : 1;
  const half = tube * 0.075 * along;
  const lean = Math.tan(tiltInStarFrame(toRad(tilt), beta)) * tube * along;
  const needed = (telescopeTilt(beta) * 180) / Math.PI;
  /** Offset of the light from the axis, and the share of the tube at which it meets the wall. */
  const miss = lightOffAxis(tube, toRad(tilt), beta) * along;
  const wall = Math.abs(miss) > half ? half / Math.abs(miss) : 1;
  const start = width / 2 - (frame === "star" ? (beta * tube) / 2 : 0);

  /** Middle of the tube's lower end when the light has done the share `s` of the way. */
  const foot = (s: number) => start - lean / 2 + (frame === "star" ? beta * tube * s : 0);
  const axisAt = (s: number, down: number) => foot(s) + lean * (1 - down);
  const lightAt = (s: number) => ({ x: axisAt(s, s) - miss * s, y: y0 + tube * s });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: SHOWN,
    draw: (now) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const prose = { bounds, font: tokens.fontLabel, color: tokens.textDim, direction: "inherit" } as const;
      const on = (k: string) => activeKey === k;
      const s = Math.min(1, now / SHOWN);
      const lit = Math.min(s, wall);
      const f = foot(s);
      // Ground, and the direction in which the telescope moves
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      line(ctx, 0, bottom + u(8), width, bottom + u(8));
      // The tube
      ctx.beginPath();
      ctx.moveTo(f + lean - half, y0);
      ctx.lineTo(f + lean + half, y0);
      ctx.lineTo(f + half, bottom);
      ctx.lineTo(f - half, bottom);
      ctx.closePath();
      ctx.fillStyle = hexToRgba(tokens.cyan, 0.1);
      ctx.fill();
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(on("tilt") ? 4 : 2.5);
      line(ctx, f + lean - half, y0, f - half, bottom);
      line(ctx, f + lean + half, y0, f + half, bottom);
      ctx.lineWidth = u(4);
      line(ctx, f - half * 0.5, bottom + u(2), f + half * 0.5, bottom + u(2));
      if (on("tilt")) {
        ctx.setLineDash([u(4), u(4)]);
        ctx.lineWidth = u(1.2);
        ctx.strokeStyle = tokens.textBright;
        line(ctx, f, bottom, f, y0);
        ctx.setLineDash([]);
      }
      // Light: its path so far, in this frame
      const first = lightAt(0);
      const slope = frame === "telescope" ? beta * g : 0;
      const n = 24;
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on("light") ? 3.4 : 2.2);
      strokePath(ctx, [
        { x: first.x + slope * (y0 - u(24)), y: u(24) },
        ...Array.from({ length: n + 1 }, (_, i) => lightAt((lit * i) / n)),
      ]);
      const p = lightAt(lit);
      dot(ctx, p.x, p.y, u(5.5), tokens.amber);
      drawLabel(ctx, t("starlight"), first.x + slope * (y0 - u(24)), u(12), { ...prose, align: "center" });
      if (beta > 0) {
        if (frame === "star") {
          drawArrow(ctx, f + half + u(10), bottom - u(14), f + half + u(10) + u(20) + beta * u(70), bottom - u(14), tokens.cyan, u(2.4), u(9));
        } else {
          for (const y of [0.3, 0.55, 0.8]) {
            const from = width - u(20);
            drawArrow(ctx, from, y0 + tube * y, from - u(16) - beta * u(70), y0 + tube * y, tokens.textDim, u(1.8), u(8));
          }
        }
      }
      if (s >= wall) {
        const caught = wall === 1;
        drawLabel(ctx, caught ? t("caught") : t("lost"), width / 2, bottom + u(26), {
          ...prose, align: "center", color: caught ? tokens.mint : tokens.red,
        });
      }
    },
  });

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const s = Math.min(1, playback.getTime() / SHOWN);
    const p = lightAt(Math.min(s, wall));
    if (y < y0 || (Math.abs(x - p.x) < u(9) && y <= p.y + u(9))) return "light";
    const down = (y - y0) / tube;
    if (down <= 1 && Math.abs(x - axisAt(s, down)) < half + u(9)) return "tilt";
    return y > bottom ? "speed" : null;
  });

  const replay = () => {
    if (playback.status === "ended" && !reducedMotion) playback.replay();
  };
  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} scrub scrubKey="scrub" />
        <SceneReadout
          items={[
            { label: t("needed"), value: `${needed.toFixed(1)}°`, color: "var(--color-cyan)", guideKey: "needed" },
            { label: t("earth"), value: "20.5″ = 0.0057°", guideKey: "earth" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("speed")} guideKey="speed" value={beta} min={0} max={0.5} step={0.05} onChange={setBeta} onCommit={replay} display={`${beta.toFixed(2)} c`} />
        <SceneSlider label={t("tilt")} guideKey="tilt" value={tilt} min={0} max={36} step={0.5} onChange={setTilt} onCommit={replay} display={`${tilt.toFixed(1)}°`} />
        <Choices guideKey="frame" value={frame} onChange={setFrame} options={(["star", "telescope"] as const).map((f) => ({ value: f, label: t(`frames.${f}`) }))} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
