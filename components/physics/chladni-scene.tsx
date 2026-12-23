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
  SceneStage,
  drawContour,
  drawFocusRing,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  PLATE_MODES,
  hopGrains,
  plateAntinodes,
  plateFrequency,
  samplePlate,
  shareSettled,
} from "@/lib/physics/free-plate";

/** Seconds until the sand has gathered. */
const RUN_SECONDS = 10;
const GRAINS = 1500;
/** Shaded squares per side; an odd number of samples keeps the middle line exact. */
const CELLS = 50;

/** Repeatable random numbers from 0 to 1, so that every visit starts alike. */
function makeRandom(seed: number): () => number {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}

function scatter(random: () => number): Float64Array {
  return Float64Array.from({ length: 2 * GRAINS }, () => 2 * random() - 1);
}

function PatternRow({ children }: { children: React.ReactNode }) {
  const { props } = useFigureLinkTarget("pattern", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Sand on a vibrating square plate with free edges. The grains hop where the
 * plate moves, most of all at the antinodes, and come to rest along the lines
 * that stay still.
 */
export function ChladniScene() {
  const t = useTranslations("scenes.chladni");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1,
    maxHeight: 380,
    minHeight: 250,
    initialWidth: 640,
    fullView: "fill",
  });
  const [index, setIndex] = useState(3);
  const mode = PLATE_MODES[index]!;
  const grid = useMemo(() => samplePlate(mode), [mode]);
  const antinodes = useMemo(() => plateAntinodes(grid), [grid]);
  const randomRef = useRef<() => number>(null);
  randomRef.current ??= makeRandom(7);
  const random = randomRef.current;
  const grainsRef = useRef<Float64Array>(null);
  grainsRef.current ??= scatter(random);
  const elapsedRef = useRef(0);

  // ---- Layout: the plate in the middle, room for the rings at its corners ----
  const u = (v: number) => v * tokens.scale;
  const side = Math.min(width, height) - u(28);
  const left = (width - side) / 2;
  const top = (height - side) / 2;
  const toX = (x: number) => left + ((x + 1) / 2) * side;
  const toY = (y: number) => top + ((y + 1) / 2) * side;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (antinodes.some((a) => Math.hypot(x - toX(a.x), y - toY(a.y)) <= u(12))) return "antinodes";
    if (x < left || x > left + side || y < top || y > top + side) return null;
    return "sand";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    simulation: {
      step: (dt) => {
        hopGrains(grainsRef.current!, grid, dt, random);
        elapsedRef.current += dt;
      },
      reset: () => {
        grainsRef.current = scatter(random);
        elapsedRef.current = 0;
      },
      isDone: () => elapsedRef.current >= RUN_SECONDS,
    },
    draw: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const on = (key: string) => activeKey === key;

      // Two tints for the two directions of motion, stronger where it is larger
      const step = (grid.size - 1) / CELLS;
      const cell = side / CELLS;
      for (let j = 0; j < CELLS; j++) {
        for (let i = 0; i < CELLS; i++) {
          const w = grid.values[(j * step + step / 2) * grid.size + i * step + step / 2]!;
          ctx.fillStyle = hexToRgba(w > 0 ? tokens.cyan : tokens.magenta, 0.42 * Math.abs(w));
          ctx.fillRect(left + i * cell, top + j * cell, cell, cell);
        }
      }
      ctx.strokeStyle = tokens.textMute;
      ctx.lineWidth = u(1.5);
      ctx.strokeRect(left, top, side, side);

      ctx.strokeStyle = on("sand") ? tokens.textBright : hexToRgba(tokens.textBright, 0.3);
      ctx.lineWidth = u(on("sand") ? 2 : 1);
      drawContour(ctx, grid.values, grid.size, grid.size, 0, (i, j) => ({
        x: left + (i / (grid.size - 1)) * side,
        y: top + (j / (grid.size - 1)) * side,
      }));

      ctx.fillStyle = tokens.textBright;
      const grain = u(1.7);
      const grains = grainsRef.current!;
      for (let g = 0; g < grains.length; g += 2) {
        ctx.fillRect(toX(grains[g]!) - grain / 2, toY(grains[g + 1]!) - grain / 2, grain, grain);
      }

      for (const a of antinodes) {
        const color = a.w > 0 ? tokens.cyan : tokens.magenta;
        const [x, y] = [toX(a.x), toY(a.y)];
        ctx.strokeStyle = color;
        ctx.lineWidth = u(on("antinodes") ? 3 : 1.75);
        ctx.beginPath();
        ctx.arc(x, y, u(6), 0, Math.PI * 2);
        ctx.stroke();
        if (on("antinodes")) drawFocusRing(ctx, x, y, u(11), color, tokens.scale);
      }
    },
  });

  const choose = (i: number) => {
    setIndex(i);
    // Fresh sand for the new pattern
    playback.replay();
  };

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
              { label: t("antinodes"), value: `${antinodes.length}`, guideKey: "antinodes" },
              {
                label: t("sand"),
                value: `${(100 * shareSettled(grainsRef.current, grid)).toFixed(0)}%`,
                guideKey: "sand",
              },
              {
                label: t("ratio"),
                value: `× ${(mode.lambda / PLATE_MODES[0]!.lambda).toFixed(2)}`,
                guideKey: "ratio",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <PatternRow>
            {PLATE_MODES.map((m, i) => (
              <Button key={m.lambda} active={i === index} onClick={() => choose(i)}>
                <span dir="ltr">{plateFrequency(m.lambda).toFixed(0)} Hz</span>
              </Button>
            ))}
          </PatternRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
