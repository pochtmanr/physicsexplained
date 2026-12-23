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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  pipeAntinodeSpacing,
  pipeAntinodes,
  pipeDisplacement,
  pipeFrequency,
  pipePressure,
  pipeQuarters,
  type PipeEnd,
} from "@/lib/physics/pipe-modes";

const ENDS = ["open", "closed"] as const;
/** Pipe length, m, and speed of sound in air at 20 °C, m/s. */
const LENGTH = 0.6;
const SOUND = 343;
const N_MAX = 4;
/** How many times slower the air moves in the drawing. */
const SLOWER = 600;
/** Slices of air drawn in the pipe. */
const SLICES = 48;
const CURVE_POINTS = 160;
const X_TICKS = [0, 0.2, 0.4, 0.6];

const GRAPH_KEYS = ["displacement", "pressure"] as const;
type GraphKey = (typeof GRAPH_KEYS)[number];

function EndRow({ children }: { children: React.ReactNode }) {
  const { props } = useFigureLinkTarget("end", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Air sounding in a pipe: slices of air that slide to and fro, over graphs of
 * the displacement and of the pressure along the pipe. The antinodes of one
 * stand at the nodes of the other.
 */
export function PipeAntinodesScene() {
  const t = useTranslations("scenes.pipeAntinodes");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 390,
    minHeight: 370,
    initialWidth: 640,
    fullView: "fill",
  });
  const [end, setEnd] = useState<PipeEnd>("closed");
  const [n, setN] = useState(2);
  const mode = { end, n };
  const antinodes = pipeAntinodes(mode);
  const frequency = pipeFrequency(mode, LENGTH, SOUND);

  // ---- Layout: pipe above, two graphs on the same length below ----
  const u = (v: number) => v * tokens.scale;
  const left = u(34);
  const right = width - u(18);
  const titleRow = u(24);
  const axisRow = u(36);
  const pipeTop = u(14);
  const pipeH = Math.max(u(52), height * 0.15);
  const pipeBottom = pipeTop + pipeH;
  const plotH = (height - pipeBottom - u(6) - 2 * titleRow - axisRow) / 2;
  const plots = {
    displacement: { top: pipeBottom + u(6) + titleRow, bottom: pipeBottom + u(6) + titleRow + plotH },
    pressure: { top: pipeBottom + u(6) + 2 * titleRow + plotH, bottom: pipeBottom + u(6) + 2 * (titleRow + plotH) },
  };
  const toX = (share: number) => left + share * (right - left);
  const toShare = (x: number) => (x - left) / (right - left);
  const toY = (key: GraphKey, v: number) => {
    const { top, bottom } = plots[key];
    return (top + bottom) / 2 - (v * (bottom - top)) / 2 / 1.08;
  };
  const shapes = {
    displacement: (share: number) => pipeDisplacement(mode, share),
    pressure: (share: number) => pipePressure(mode, share),
  };
  const colors = { displacement: tokens.cyan, pressure: tokens.amber };
  /** Largest slide of a slice: slices never overtake each other. */
  const slide = Math.min(u(11), (0.55 * (right - left) * 2) / (pipeQuarters(mode) * Math.PI));

  const graphAt = (x: number, y: number) =>
    x < left || x > right
      ? undefined
      : GRAPH_KEYS.find((key) => y >= plots[key].top - u(4) && y <= plots[key].bottom + u(4));

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y >= pipeTop && y <= pipeBottom && x >= left - u(12) && x <= right + u(12)) {
      return Math.abs(x - left) <= u(12) ? "end" : "air";
    }
    return graphAt(x, y) ?? null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (key: string) => activeKey === key;
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const line = (ax: number, ay: number, bx: number, by: number) => {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      };
      const now = Math.cos((2 * Math.PI * frequency * time) / SLOWER);

      // ---- Air: tinted where it is squeezed, slices where it moves ----
      const cells = 80;
      const cellW = (right - left) / cells;
      for (let i = 0; i < cells; i++) {
        const squeezed = shapes.pressure((i + 0.5) / cells) * now;
        ctx.fillStyle = hexToRgba(tokens.amber, 0.24 + 0.22 * squeezed);
        ctx.fillRect(left + i * cellW, pipeTop, cellW + 0.5, pipeH);
      }
      ctx.strokeStyle = on("air") || on("displacement") ? tokens.cyan : hexToRgba(tokens.cyan, 0.7);
      ctx.lineWidth = u(on("air") ? 2 : 1.25);
      for (let i = 0; i <= SLICES; i++) {
        const share = (i + 0.5) / (SLICES + 1);
        const x = toX(share) + slide * shapes.displacement(share) * now;
        line(x, pipeTop + u(4), x, pipeBottom - u(4));
      }
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(2.5);
      line(left, pipeTop, right, pipeTop);
      line(left, pipeBottom, right, pipeBottom);
      if (end === "closed") {
        ctx.lineWidth = u(on("end") ? 7 : 5);
        ctx.strokeStyle = on("end") ? tokens.textBright : tokens.textDim;
        line(left - u(2), pipeTop - u(1), left - u(2), pipeBottom + u(1));
      } else if (on("end")) {
        ctx.setLineDash([u(3), u(3)]);
        line(left, pipeTop, left, pipeBottom);
        ctx.setLineDash([]);
      }

      // ---- Graphs ----
      for (const key of GRAPH_KEYS) {
        const { top, bottom } = plots[key];
        const color = colors[key];
        const shape = shapes[key];
        ctx.lineWidth = 1;
        for (const v of [-1, 0, 1]) {
          ctx.strokeStyle = v === 0 ? tokens.axes : tokens.grid;
          line(left, toY(key, v), right, toY(key, v));
          drawLabel(ctx, v < 0 ? "−1" : String(v), left - u(6), toY(key, v), { ...small, align: "right" });
        }
        ctx.strokeStyle = tokens.axes;
        line(left, top, left, bottom);

        // Range of the swing at each place
        ctx.fillStyle = hexToRgba(color, on(key) ? 0.24 : 0.12);
        for (const side of [1, -1]) {
          ctx.beginPath();
          ctx.moveTo(left, toY(key, 0));
          for (let i = 0; i <= CURVE_POINTS; i++) {
            const share = i / CURVE_POINTS;
            ctx.lineTo(toX(share), toY(key, side * Math.abs(shape(share))));
          }
          ctx.lineTo(right, toY(key, 0));
          ctx.closePath();
          ctx.fill();
        }
        // Antinodes, carried up to the pipe while pointed at
        for (const share of antinodes[key]) {
          ctx.strokeStyle = on(key) ? color : hexToRgba(color, 0.65);
          ctx.lineWidth = u(on(key) ? 2 : 1.25);
          ctx.setLineDash([u(3), u(3)]);
          line(toX(share), on(key) ? pipeTop : toY(key, 1), toX(share), toY(key, -1));
          ctx.setLineDash([]);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = u(on(key) ? 3.25 : 2.25);
        ctx.beginPath();
        for (let i = 0; i <= CURVE_POINTS; i++) {
          const share = i / CURVE_POINTS;
          const y = toY(key, shape(share) * now);
          if (i === 0) ctx.moveTo(toX(share), y);
          else ctx.lineTo(toX(share), y);
        }
        ctx.stroke();
        for (const share of antinodes[key]) {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(toX(share), toY(key, shape(share) * now), u(4.5), 0, Math.PI * 2);
          ctx.fill();
        }
        drawLabel(ctx, t(`${key}Axis`), u(8), top - titleRow / 2, {
          bounds,
          color,
          font: tokens.fontLabel,
          direction: "inherit",
        });
      }
      for (const m of X_TICKS) {
        const x = toX(m / LENGTH);
        ctx.strokeStyle = tokens.axes;
        ctx.lineWidth = 1;
        line(x, plots.pressure.bottom, x, plots.pressure.bottom + u(4));
        drawLabel(ctx, String(Math.round(m * 100)), x, plots.pressure.bottom + u(12), { ...small, align: "center" });
      }
      drawLabel(ctx, t("lengthAxis"), (left + right) / 2, plots.pressure.bottom + u(26), {
        ...small,
        align: "center",
        direction: "inherit",
      });

      // Measurement at the pointer: how large the swing is there
      const key = pointer ? graphAt(pointer.x, pointer.y) : undefined;
      if (pointer && key) {
        const share = Math.min(1, Math.max(0, toShare(pointer.x)));
        const size = Math.abs(shapes[key](share));
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(left, toY(key, size), pointer.x, toY(key, size));
        line(pointer.x, toY(key, size), pointer.x, plots.pressure.bottom);
        ctx.setLineDash([]);
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, size.toFixed(2), left - u(2), toY(key, size), {
          ...plate,
          color: colors[key],
          align: "right",
        });
        drawLabel(ctx, `${(share * LENGTH * 100).toFixed(0)} cm`, pointer.x, plots.pressure.bottom + u(12), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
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
          <SceneControls playback={playback} note={t("slow")} noteKey="slow" />
          <SceneReadout
            items={[
              {
                label: t("displacement"),
                value: `${antinodes.displacement.length}`,
                color: "var(--color-cyan)",
                guideKey: "displacement",
              },
              {
                label: t("pressure"),
                value: `${antinodes.pressure.length}`,
                color: "var(--color-amber)",
                guideKey: "pressure",
              },
              {
                label: t("spacing"),
                value: `${(pipeAntinodeSpacing(mode, LENGTH) * 100).toFixed(0)} cm`,
                guideKey: "spacing",
              },
              { label: t("frequency"), value: `${frequency.toFixed(0)} Hz`, guideKey: "frequency" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <EndRow>
            {ENDS.map((e) => (
              <Button key={e} active={end === e} onClick={() => setEnd(e)}>
                {t(e)}
              </Button>
            ))}
          </EndRow>
          <SceneSlider
            label={t("n")}
            guideKey="n"
            value={n}
            min={1}
            max={N_MAX}
            onChange={setN}
            display={`${n}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
