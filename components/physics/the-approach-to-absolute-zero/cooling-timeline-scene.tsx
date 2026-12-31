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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ChoiceRow } from "@/components/physics/the-clausius-clapeyron-relation/choice-row";
import {
  COLD_STEPS,
  COSMIC_BACKGROUND,
  coldestSoFar,
  decadesBetween,
  type ColdKind,
} from "@/lib/physics/thermodynamics/cold-frontier";

const YEAR_LOW = 1870;
const YEAR_HIGH = 2032;
/** Ends of the logarithmic temperature axis, K. */
const T_HIGH = 1e3;
const T_LOW = 1e-12;
const TICKS: readonly (readonly [number, string])[] = [
  [1e3, "1000 K"],
  [1, "1 K"],
  [1e-3, "1 mK"],
  [1e-6, "1 µK"],
  [1e-9, "1 nK"],
  [1e-12, "1 pK"],
];
const YEAR_TICKS = [1880, 1920, 1960, 2000];
const ROOM = 300;
const GLYPH: Record<ColdKind, string> = { matter: "●", spins: "■", gas: "◆" };
type Filter = "all" | ColdKind;

/**
 * FIG.29a — landmarks of cold from 1877 to 2026 on a logarithmic axis. Whole
 * pieces of matter, the nuclear spins of a metal and clouds of atoms have
 * their own marks and lines, because they are temperatures of different things.
 */
export function CoolingTimelineScene() {
  const t = useTranslations("scenes.coolingTimeline");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 430,
    minHeight: 330,
    fullView: "fill",
  });
  const [filter, setFilter] = useState<Filter>("all");
  const [index, setIndex] = useState(COLD_STEPS.findIndex((s) => s.key === "helium"));
  const chosen = COLD_STEPS[index]!;
  const shown = (kind: ColdKind) => filter === "all" || filter === kind;

  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(52), right: width - u(12), top: u(14), bottom: height - u(26) };
  const toX = (year: number) =>
    plot.left + ((year - YEAR_LOW) / (YEAR_HIGH - YEAR_LOW)) * (plot.right - plot.left);
  const toY = (T: number) =>
    plot.top + (Math.log10(T_HIGH / T) / Math.log10(T_HIGH / T_LOW)) * (plot.bottom - plot.top);
  const colour: Record<ColdKind, string> = { matter: tokens.cyan, spins: tokens.magenta, gas: tokens.amber };

  const nearestStep = (x: number, y: number) => {
    let best = -1;
    let reach = u(14);
    COLD_STEPS.forEach((s, i) => {
      const d = Math.hypot(x - toX(s.year), y - toY(s.kelvin));
      if (shown(s.kind) && d < reach) {
        best = i;
        reach = d;
      }
    });
    return best;
  };

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const i = nearestStep(x, y);
    if (i >= 0) return COLD_STEPS[i]!.kind;
    if (x > plot.left && Math.abs(y - toY(COSMIC_BACKGROUND)) < u(8)) return "background";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const line = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- Axes ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (const [T, name] of TICKS) {
      line(plot.left, toY(T), plot.right, toY(T));
      drawLabel(ctx, name, plot.left - u(6), toY(T), { ...small, align: "right" });
    }
    for (const year of YEAR_TICKS) {
      line(toX(year), plot.top, toX(year), plot.bottom);
      drawLabel(ctx, String(year), toX(year), plot.bottom + u(14), { ...small, align: "center" });
    }
    ctx.strokeStyle = tokens.axes;
    line(plot.left, plot.top, plot.left, plot.bottom);

    // ---- Empty space ----
    const cosmic = activeKey === "background";
    ctx.strokeStyle = cosmic ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(cosmic ? 2 : 1);
    ctx.setLineDash([u(5), u(4)]);
    line(plot.left, toY(COSMIC_BACKGROUND), plot.right, toY(COSMIC_BACKGROUND));
    ctx.setLineDash([]);

    // ---- The coldest of each kind so far, as steps ----
    const kinds: readonly ColdKind[] = ["matter", "spins", "gas"];
    for (const kind of kinds) {
      if (!shown(kind)) continue;
      const faded = kinds.includes(activeKey as ColdKind) && activeKey !== kind;
      const marks = coldestSoFar(kind);
      ctx.strokeStyle = hexToRgba(colour[kind], faded ? 0.2 : 0.6);
      ctx.lineWidth = u(activeKey === kind ? 3 : 1.5);
      ctx.beginPath();
      marks.forEach((s, i) => {
        if (i === 0) ctx.moveTo(toX(s.year), toY(s.kelvin));
        else {
          ctx.lineTo(toX(s.year), toY(marks[i - 1]!.kelvin));
          ctx.lineTo(toX(s.year), toY(s.kelvin));
        }
      });
      ctx.lineTo(toX(2026), toY(marks[marks.length - 1]!.kelvin));
      ctx.stroke();
      for (const s of COLD_STEPS) {
        if (s.kind !== kind) continue;
        const x = toX(s.year);
        const y = toY(s.kelvin);
        const r = u(4.5);
        ctx.fillStyle = hexToRgba(colour[kind], faded ? 0.35 : 1);
        ctx.beginPath();
        if (kind === "matter") ctx.arc(x, y, r, 0, Math.PI * 2);
        else if (kind === "spins") ctx.rect(x - r, y - r, 2 * r, 2 * r);
        else {
          ctx.moveTo(x, y - r * 1.35);
          ctx.lineTo(x + r * 1.35, y);
          ctx.lineTo(x, y + r * 1.35);
          ctx.lineTo(x - r * 1.35, y);
          ctx.closePath();
        }
        ctx.fill();
      }
    }

    // ---- The chosen landmark ----
    const x = toX(chosen.year);
    const y = toY(chosen.kelvin);
    drawFocusRing(ctx, x, y, u(10), colour[chosen.kind], tokens.scale);
    // Early marks lie on the warm side, so their label goes below them, inside the plot.
    const early = chosen.year < 1950;
    const nearFloor = y > plot.bottom - u(40);
    drawLabel(ctx, `${chosen.year} · ${chosen.value}`, early ? x : x - u(14), nearFloor ? y - u(22) : y + u(24), {
      ...small,
      color: tokens.textBright,
      plate: tokens.bg1,
      scale: tokens.scale,
      align: early ? "left" : "right",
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
            onClick={(e) => {
              const box = e.currentTarget.getBoundingClientRect();
              const i = nearestStep(e.clientX - box.left, e.clientY - box.top);
              if (i >= 0) setIndex(i);
            }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("reached"), value: <span dir="auto">{`${chosen.year}: ${t(`steps.${chosen.key}`)}`}</span>, guideKey: "reached" },
              { label: t("temperature"), value: chosen.value, guideKey: "temperature" },
              { label: t("whose"), value: <span dir="auto">{`${GLYPH[chosen.kind]} ${t(chosen.kind)}`}</span>, guideKey: chosen.kind },
              {
                label: t("decades"),
                value: decadesBetween(ROOM, chosen.kelvin).toFixed(1),
                guideKey: "decades",
              },
              { label: t("background"), value: `${COSMIC_BACKGROUND} K`, guideKey: "background" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("landmark")}
            guideKey="landmark"
            value={index}
            min={0}
            max={COLD_STEPS.length - 1}
            step={1}
            onChange={setIndex}
            display={String(chosen.year)}
          />
          <ChoiceRow
            guideKey="filter"
            value={filter}
            options={[
              { id: "all", label: t("all") },
              { id: "matter", label: `${GLYPH.matter} ${t("matter")}` },
              { id: "spins", label: `${GLYPH.spins} ${t("spins")}` },
              { id: "gas", label: `${GLYPH.gas} ${t("gas")}` },
            ]}
            onChange={(next: Filter) => {
              setFilter(next);
              // The chosen landmark is always one that is drawn.
              if (next !== "all" && chosen.kind !== next) {
                const last = coldestSoFar(next).at(-1);
                setIndex(COLD_STEPS.findIndex((s) => s.key === last?.key));
              }
            }}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
