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
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  pluckedStringCoefficient,
  pluckedStringShape,
  stringAntinodes,
  stringMode,
  stringNodes,
  triangularPluck,
} from "@/lib/physics/modes";

type View = "single" | "fourier";
const VIEWS = ["single", "fourier"] as const;

const N_MAX = 8;
const SUM_MAX = 40;
const SAMPLES = 240;
/** Where the string is plucked, as a share of its length. */
const PLUCK_AT = 0.3;
/** Lowest frequency in the drawing, Hz: slow enough to follow. */
const DRAWN_HZ = 0.4;

export interface StringModesSceneProps {
  /** Start with the plucked string instead of a single mode. */
  startInFourier?: boolean;
}

function ViewRow({ children }: { children: React.ReactNode }) {
  const { props } = useFigureLinkTarget("view", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A string fixed at both ends. Either one mode, with its nodes and antinodes
 * marked, or a plucked string built from its first modes, each swinging at
 * its own frequency.
 */
export function StringModesScene({ startInFourier = false }: StringModesSceneProps) {
  const t = useTranslations("scenes.stringModes");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5,
    maxHeight: 320,
    minHeight: 220,
    initialWidth: 640,
    fullView: "fill",
  });
  const [view, setView] = useState<View>(startInFourier ? "fourier" : "single");
  const [n, setN] = useState(3);
  const [sum, setSum] = useState(12);
  const single = view === "single";

  const nodes = stringNodes(n, 1);
  const antinodes = stringAntinodes(n, 1);

  // ---- Layout ----
  const u = (v: number) => v * tokens.scale;
  const left = u(18);
  const right = width - u(18);
  const top = u(28);
  const bottom = height - u(28);
  const midY = (top + bottom) / 2;
  const swing = (bottom - top) / 2 - u(4);
  const toX = (s: number) => left + s * (right - left);
  const near = (places: readonly number[], x: number) => places.some((s) => Math.abs(x - toX(s)) <= u(9));

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x < left - u(9) || x > right + u(9)) return null;
    if (!single) {
      return Math.hypot(x - toX(PLUCK_AT), y - (midY - swing)) <= u(18) ? "corner" : "sum";
    }
    if (near(nodes, x)) return "nodes";
    if (near(antinodes, x)) return "antinodes";
    return Math.abs(y - midY) <= swing ? "n" : null;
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
      const line = (ax: number, ay: number, bx: number, by: number) => {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      };
      const trace = (shape: (s: number) => number) => {
        for (let i = 0; i <= SAMPLES; i++) {
          const s = i / SAMPLES;
          const y = midY - shape(s) * swing;
          if (i === 0) ctx.moveTo(toX(s), y);
          else ctx.lineTo(toX(s), y);
        }
      };

      // String at rest, and the posts that hold it
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(4)]);
      line(left, midY, right, midY);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.textMute;
      for (const x of [left, right]) ctx.fillRect(x - u(3), midY - u(13), u(6), u(26));

      if (single) {
        // Everything the string sweeps through
        ctx.fillStyle = hexToRgba(tokens.cyan, on("n") ? 0.2 : 0.1);
        for (const side of [1, -1]) {
          ctx.beginPath();
          trace((s) => side * Math.abs(stringMode(s, n, 1)));
          ctx.closePath();
          ctx.fill();
        }
        // Full swing at the antinodes
        ctx.strokeStyle = on("antinodes") ? tokens.amber : hexToRgba(tokens.amber, 0.6);
        ctx.lineWidth = u(on("antinodes") ? 2.5 : 1.25);
        for (const s of antinodes) {
          line(toX(s), midY - swing, toX(s), midY + swing);
          for (const y of [midY - swing, midY + swing]) line(toX(s) - u(4), y, toX(s) + u(4), y);
        }
      }

      const w = 2 * Math.PI * DRAWN_HZ * time;
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(2.5);
      ctx.lineJoin = "round";
      ctx.beginPath();
      if (single) {
        const now = Math.cos(n * w);
        trace((s) => stringMode(s, n, 1) * now);
      } else {
        const parts = Array.from(
          { length: sum },
          (_, i) => pluckedStringCoefficient(i + 1, PLUCK_AT) * Math.cos((i + 1) * w),
        );
        trace((s) => parts.reduce((y, part, i) => y + part * stringMode(s, i + 1, 1), 0));
      }
      ctx.stroke();

      if (single) {
        const now = Math.cos(n * w);
        for (const s of antinodes) {
          ctx.fillStyle = tokens.amber;
          ctx.beginPath();
          ctx.arc(toX(s), midY - stringMode(s, n, 1) * now * swing, u(4.5), 0, Math.PI * 2);
          ctx.fill();
        }
        for (const s of nodes) {
          ctx.fillStyle = tokens.bg;
          ctx.strokeStyle = tokens.mint;
          ctx.lineWidth = u(2);
          ctx.beginPath();
          ctx.arc(toX(s), midY, u(4), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          if (on("nodes")) drawFocusRing(ctx, toX(s), midY, u(9), tokens.mint, tokens.scale);
        }
        const mark = { bounds, font: tokens.fontLabel, align: "center", margin: 1 } as const;
        for (const s of antinodes) drawLabel(ctx, t("antinodeMark"), toX(s), u(14), { ...mark, color: tokens.amber });
        for (const s of nodes) {
          drawLabel(ctx, t("nodeMark"), toX(s), height - u(14), { ...mark, color: tokens.mint });
        }
      } else {
        // The shape the finger let go of
        ctx.strokeStyle = tokens.textDim;
        ctx.lineWidth = u(on("corner") ? 2 : 1.25);
        ctx.setLineDash([u(4), u(4)]);
        ctx.beginPath();
        trace((s) => triangularPluck(s, PLUCK_AT));
        ctx.stroke();
        ctx.setLineDash([]);
        if (on("corner")) {
          drawFocusRing(ctx, toX(PLUCK_AT), midY - swing, u(11), tokens.amber, tokens.scale);
        }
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
            aria-label={t(single ? "ariaSingle" : "ariaFourier")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} note={t("slow")} noteKey="slow" />
          <SceneReadout
            items={
              single
                ? [
                    { label: t("antinodes"), value: `${n}`, color: "var(--color-amber)", guideKey: "antinodes" },
                    { label: t("nodes"), value: `${n + 1}`, color: "var(--color-mint)", guideKey: "nodes" },
                    { label: t("spacing"), value: n === 1 ? "L" : `L/${n}`, guideKey: "spacing" },
                    { label: t("frequency"), value: n === 1 ? "f₁" : `${n} f₁`, guideKey: "frequency" },
                  ]
                : [
                    {
                      label: t("corner"),
                      value: `${(100 * pluckedStringShape(PLUCK_AT, PLUCK_AT, sum)).toFixed(0)}%`,
                      guideKey: "corner",
                    },
                  ]
            }
          />
        </ScenePanel>
        <SceneControlGroup>
          <ViewRow>
            {VIEWS.map((v) => (
              <Button key={v} active={view === v} onClick={() => setView(v)}>
                {t(v)}
              </Button>
            ))}
          </ViewRow>
          {single ? (
            <SceneSlider
              label={t("n")}
              guideKey="n"
              value={n}
              min={1}
              max={N_MAX}
              onChange={setN}
              display={`n = ${n}`}
            />
          ) : (
            <SceneSlider
              label={t("sum")}
              guideKey="sum"
              value={sum}
              min={1}
              max={SUM_MAX}
              onChange={setSum}
              display={`${sum}`}
            />
          )}
        </SceneControlGroup>
      </div>
    </div>
  );
}
