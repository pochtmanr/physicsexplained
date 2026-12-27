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
import { FILM, crowdFilm, fewDiscsFilm, log10Odds, type Film } from "@/lib/physics/thermodynamics/arrow-of-time";

type Mode = "forwards" | "backwards" | "surprise";
type FilmKey = "few" | "crowd";

const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";

/** "1", "252", "1.7 × 10⁵", from the logarithm. */
function oddsText(log10: number): string {
  if (log10 < 4) return String(Math.round(10 ** log10));
  let exponent = Math.floor(log10);
  let front = (10 ** (log10 - exponent)).toFixed(1);
  if (front === "10.0") {
    front = "1.0";
    exponent += 1;
  }
  return `${front} × 10${[...String(exponent)].map((d) => SUPERSCRIPT[Number(d)]).join("")}`;
}

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Two films of hard discs, each of which can be shown either way. A few discs
 * that start anywhere give nothing away; a crowd released from the top half
 * does. Reversing every velocity really sends both back along their paths, so
 * the reversed films are as lawful as the originals.
 */
export function ReversibleMoviesScene() {
  const t = useTranslations("scenes.reversibleMovies");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 420,
    minHeight: 320,
    initialWidth: 640,
    fullView: "fill",
  });
  const [mode, setMode] = useState<Mode>("forwards");
  const [backwards, setBackwards] = useState<Record<FilmKey, boolean>>({ few: false, crowd: false });
  const [size, setSize] = useState(FILM.sizes.length - 1);
  const count = FILM.sizes[size];

  const few = useMemo(fewDiscsFilm, []);
  const crowd = useMemo(() => crowdFilm(count), [count]);

  // ---- Layout: one column for each film, its box above its graph ----
  const u = (n: number) => n * tokens.scale;
  const gap = u(12);
  const columnW = (width - gap) / 2;
  const boxTop = u(22);
  const side = Math.min(columnW - u(8), height * 0.58);
  const plotTop = boxTop + side + u(30);
  const plotBottom = height - u(22);
  const columns = ([["few", few], ["crowd", crowd]] as const).map(([key, film], i) => {
    const start = i * (columnW + gap);
    return {
      key,
      film,
      start,
      center: start + columnW / 2,
      box: start + (columnW - side) / 2,
      left: start + u(28),
      right: start + columnW - u(6),
    };
  });
  type Column = (typeof columns)[number];
  const toX = (c: Column, time: number) => c.left + (time / FILM.duration) * (c.right - c.left);
  const toY = (c: Column, n: number) => plotBottom - (n / c.film.count) * (plotBottom - plotTop);
  /** Position in the stored frames when the film has been showing for `time`. */
  const frameAt = (key: FilmKey, film: Film, time: number) => {
    const last = film.frames.length - 1;
    const f = Math.min(last, Math.max(0, time * FILM.rate));
    return backwards[key] ? last - f : f;
  };
  const topAt = (c: Column, time: number) => c.film.top[Math.round(frameAt(c.key, c.film, time))];
  const inGraph = (c: Column, x: number, y: number) =>
    x >= c.left && x <= c.right && y >= plotTop && y <= plotBottom;

  const { activeKey, pointer } = useSceneHover(
    canvasRef,
    (x, y) =>
      columns.find(
        (c) => inGraph(c, x, y) || (x >= c.box && x <= c.box + side && y >= boxTop && y <= boxTop + side),
      )?.key ?? null,
  );

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: FILM.duration,
    rate: 0.25,
    draw: (time) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const prose = { bounds, align: "center", direction: "inherit" } as const;
      const line = (ax: number, ay: number, bx: number, by: number) => {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      };

      for (const c of columns) {
        const on = activeKey === c.key || (c.key === "crowd" && activeKey === "count");
        const color = c.key === "few" ? tokens.amber : tokens.cyan;
        const { film } = c;

        // ---- The box, its top half shaded ----
        drawLabel(ctx, t(c.key), c.center, u(11), { ...prose, color: tokens.textBright, font: tokens.fontLabel });
        ctx.fillStyle = hexToRgba(tokens.mint, 0.1);
        ctx.fillRect(c.box, boxTop, side, side / 2);
        ctx.strokeStyle = tokens.grid;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(4)]);
        line(c.box, boxTop + side / 2, c.box + side, boxTop + side / 2);
        ctx.setLineDash([]);
        ctx.strokeStyle = on ? color : tokens.axes;
        ctx.lineWidth = u(on ? 2.5 : 1.5);
        ctx.strokeRect(c.box, boxTop, side, side);

        const f = frameAt(c.key, film, time);
        const a = film.frames[Math.floor(f)];
        const b = film.frames[Math.ceil(f)];
        const share = f - Math.floor(f);
        const r = Math.max(u(1.8), film.radius * side);
        ctx.fillStyle = color;
        for (let i = 0; i < a.length; i += 2) {
          ctx.beginPath();
          ctx.arc(
            c.box + (a[i] + (b[i] - a[i]) * share) * side,
            boxTop + (a[i + 1] + (b[i + 1] - a[i + 1]) * share) * side,
            r,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }

        // ---- The graph: how many are in the top half ----
        drawLabel(ctx, t("topAxis"), c.center, plotTop - u(15), { ...small, ...prose });
        drawLabel(ctx, t("timeAxis"), (c.left + c.right) / 2, height - u(9), { ...small, ...prose });
        ctx.lineWidth = 1;
        for (const n of [0, film.count / 2, film.count]) {
          ctx.strokeStyle = n === 0 ? tokens.axes : tokens.grid;
          line(c.left, toY(c, n), c.right, toY(c, n));
        }
        for (const n of [0, film.count]) {
          drawLabel(ctx, String(n), c.left - u(5), toY(c, n), { ...small, align: "right" });
        }
        ctx.strokeStyle = tokens.axes;
        line(c.left, plotTop, c.left, plotBottom);

        const last = film.top.length - 1;
        const curve = (end: number) => {
          ctx.beginPath();
          for (let i = 0; i <= Math.min(last, end); i++) {
            const y = toY(c, film.top[backwards[c.key] ? last - i : i]);
            if (i === 0) ctx.moveTo(toX(c, 0), y);
            else ctx.lineTo(toX(c, i / FILM.rate), y);
          }
          ctx.stroke();
        };
        // The rest of the curve would give the surprise away.
        if (mode !== "surprise") {
          ctx.strokeStyle = hexToRgba(color, 0.35);
          ctx.lineWidth = u(1.5);
          curve(last);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = u(on ? 3 : 2);
        curve(time * FILM.rate);

        const dot = (when: number, stroke: string) => {
          ctx.fillStyle = tokens.bg1;
          ctx.strokeStyle = stroke;
          ctx.lineWidth = u(2);
          ctx.beginPath();
          ctx.arc(toX(c, when), toY(c, topAt(c, when)), u(4), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        };
        dot(time, color);

        // ---- Measurement at the pointer ----
        if (pointer && inGraph(c, pointer.x, pointer.y)) {
          const when = ((pointer.x - c.left) / (c.right - c.left)) * FILM.duration;
          if (mode === "surprise" && when > time) continue;
          const n = topAt(c, when);
          ctx.strokeStyle = tokens.textBright;
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          line(c.left, toY(c, n), pointer.x, toY(c, n));
          line(pointer.x, toY(c, n), pointer.x, plotBottom);
          ctx.setLineDash([]);
          dot(when, tokens.textBright);
          drawLabel(ctx, String(n), c.left - u(1), toY(c, n), {
            ...small,
            color,
            align: "right",
            plate: tokens.bg1,
            scale: tokens.scale,
          });
        }
      }
    },
  });

  const show = (next: Mode) => {
    setMode(next);
    setBackwards(
      next === "surprise"
        ? { few: Math.random() < 0.5, crowd: Math.random() < 0.5 }
        : { few: next === "backwards", crowd: next === "backwards" },
    );
    playback.replay();
  };
  const over = playback.status === "ended" || playback.time >= FILM.duration - 1e-6;
  const way = (key: FilmKey) => (backwards[key] ? "Back" : "Forth");
  const verdict =
    mode === "forwards" ? "asFilmed" : mode === "backwards" ? "reversed" : over ? `few${way("few")}Crowd${way("crowd")}` : "guess";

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
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <p className="mt-2 px-2 text-sm text-[var(--color-fg-1)]" aria-live="polite">
            {t(verdict)}
          </p>
          <SceneReadout
            items={[
              {
                label: t("fewOdds"),
                value: t("odds", { odds: oddsText(log10Odds(few.gain)) }),
                color: "var(--color-amber)",
                guideKey: "few",
              },
              {
                label: t("crowdOdds"),
                value: t("odds", { odds: oddsText(log10Odds(crowd.gain)) }),
                color: "var(--color-cyan)",
                guideKey: "crowd",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="direction">
            {(["forwards", "backwards", "surprise"] as const).map((key) => (
              <Button key={key} active={mode === key} aria-pressed={mode === key} onClick={() => show(key)}>
                {t(key)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("count")}
            guideKey="count"
            value={size}
            min={0}
            max={FILM.sizes.length - 1}
            step={1}
            onChange={setSize}
            display={String(count)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
