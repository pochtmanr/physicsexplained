"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { wavelengthToRGB } from "@/lib/physics/electromagnetism/visible-color";
import {
  VISIBLE_MAX_NM,
  VISIBLE_MIN_NM,
  hydrogenEnergyEv,
  hydrogenLine,
  seriesLimitNm,
  visibleLineColor,
  type HydrogenLine,
} from "@/lib/physics/quantum/bohr";
import { PROTON_MASS } from "@/lib/physics/constants";

const SERIES = [
  { key: "lyman", lower: 1, prefix: "Ly" },
  { key: "balmer", lower: 2, prefix: "H" },
  { key: "paschen", lower: 3, prefix: "Pa" },
] as const;
type SeriesKey = (typeof SERIES)[number]["key"];
/** Lines drawn per series: upper levels lower + 1 … lower + LINES_PER_SERIES. */
const LINES_PER_SERIES = 6;
const GREEK = ["α", "β", "γ", "δ", "ε", "ζ"];
/** Levels drawn in the diagram (above these they crowd into the limit). */
const LEVELS_DRAWN = 12;
/** Energy axis, eV. */
const E_LO = -14.6;
const E_HI = 1.4;
/** Wavelength strip, nm, log scale. */
const LAMBDA_LO = 85;
const LAMBDA_HI = 2100;
const STRIP_TICKS = [100, 200, 300, 500, 1000, 2000];

interface Transition extends HydrogenLine {
  key: SeriesKey;
  /** Spectroscopic name, e.g. "Hα". */
  name: string;
}

const TRANSITIONS: readonly Transition[] = SERIES.flatMap((s) =>
  Array.from({ length: LINES_PER_SERIES }, (_, i) => ({
    ...hydrogenLine(s.lower + 1 + i, s.lower),
    key: s.key,
    name: `${s.prefix}${GREEK[i]}`,
  })),
);

const RANGES = Object.fromEntries(
  SERIES.map((s) => [s.key, { limit: seriesLimitNm(s.lower, 1, PROTON_MASS), first: hydrogenLine(s.lower + 1, s.lower).vacuumNm }]),
) as Record<SeriesKey, { limit: number; first: number }>;

function LinkedRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/** Keys that point at the selected line rather than a whole series. */
const SELECTED_KEYS = new Set(["transition", "vacuum", "air", "energy", "upper"]);

/**
 * FIG.04c — the hydrogen series. Bohr's levels E_n = −13.598 eV/n² (with the
 * proton's finite mass) on a linear energy axis, an arrow for every Lyman,
 * Balmer and Paschen line up to six per series, and the same lines on a
 * logarithmic wavelength strip below. Pointing at an arrow or a line picks out
 * both and the series' entry in the guide; clicking selects it.
 *
 * Static: it redraws on input only.
 */
export function HydrogenSeriesScene() {
  const t = useTranslations("scenes.hydrogenSeries");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72,
    maxHeight: 500,
    minHeight: 340,
    initialWidth: 640,
    fullView: "fill",
  });
  const [seriesKey, setSeriesKey] = useState<SeriesKey>("balmer");
  const [upper, setUpper] = useState(3);

  const u = (n: number) => n * tokens.scale;
  const series = SERIES.find((s) => s.key === seriesKey)!;
  const selected =
    TRANSITIONS.find((tr) => tr.key === seriesKey && tr.nUpper === upper) ??
    TRANSITIONS.find((tr) => tr.key === seriesKey)!;

  // ── Layout ──
  const padL = u(86);
  const padR = u(12);
  const plotW = width - padL - padR;
  const diagTop = u(10);
  const stripH = u(30);
  const stripTickRow = u(30);
  const stripTop = height - stripTickRow - stripH;
  const diagBottom = stripTop - u(26);
  const yOfE = (e: number) => diagTop + ((E_HI - e) / (E_HI - E_LO)) * (diagBottom - diagTop);
  const xOfLambda = (nm: number) =>
    padL + (Math.log(nm / LAMBDA_LO) / Math.log(LAMBDA_HI / LAMBDA_LO)) * plotW;
  const COLUMNS: Record<SeriesKey, [number, number]> = { lyman: [0.03, 0.31], balmer: [0.37, 0.65], paschen: [0.71, 0.99] };
  const arrowX = (tr: Transition) => {
    const [a, b] = COLUMNS[tr.key];
    const i = tr.nUpper - tr.nLower - 1;
    return padL + plotW * (a + ((b - a) * (i + 0.5)) / LINES_PER_SERIES);
  };

  /** The transition under a point (an arrow in the diagram or a line in the strip). */
  const transitionAt = (px: number, py: number): Transition | null => {
    let best: Transition | null = null;
    let bestGap = u(6);
    for (const tr of TRANSITIONS) {
      let gap = Infinity;
      if (py >= stripTop - u(4) && py <= stripTop + stripH + u(4)) {
        gap = Math.abs(px - xOfLambda(tr.vacuumNm));
      } else {
        const y0 = yOfE(hydrogenEnergyEv(tr.nUpper));
        const y1 = yOfE(hydrogenEnergyEv(tr.nLower));
        if (py >= y0 - u(4) && py <= y1 + u(4)) gap = Math.abs(px - arrowX(tr));
      }
      if (gap < bestGap) {
        bestGap = gap;
        best = tr;
      }
    }
    return best;
  };

  const hover = useSceneHover(canvasRef, (px, py) => transitionAt(px, py)?.key ?? null);
  const { activeKey, pointer } = hover;
  const pointed = pointer ? transitionAt(pointer.x, pointer.y) : null;
  const focusSeries: SeriesKey | null =
    SERIES.find((s) => s.key === activeKey)?.key ?? (activeKey === "series" ? seriesKey : null);
  const focusSelected = activeKey !== null && SELECTED_KEYS.has(activeKey);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    const isSel = (tr: Transition) => tr.key === selected.key && tr.nUpper === selected.nUpper;
    const isPointed = (tr: Transition) => pointed !== null && tr.key === pointed.key && tr.nUpper === pointed.nUpper;
    const dimmed = (tr: Transition) => focusSeries !== null && tr.key !== focusSeries;

    // ── Levels ──
    const yInf = yOfE(0);
    let lastLabelY = Infinity;
    for (let n = 1; n <= LEVELS_DRAWN; n++) {
      const e = hydrogenEnergyEv(n);
      const y = yOfE(e);
      const inPlay = n === selected.nUpper || n === selected.nLower;
      ctx.strokeStyle = inPlay ? tokens.magenta : hexToRgba(tokens.magenta, n <= 6 ? 0.55 : 0.3);
      ctx.lineWidth = u(inPlay ? 1.5 : 1);
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(width - padR, y);
      ctx.stroke();
      // Labels from the bottom up, while there is room above the last one and below the limit.
      if (lastLabelY - y >= u(13) && y - yInf >= u(13)) {
        drawLabel(ctx, `n=${n}  ${e.toFixed(2)}`, padL - u(6), y, {
          bounds,
          color: inPlay ? tokens.textBright : tokens.textLabel,
          align: "right",
          font: tokens.fontHudSmall,
        });
        lastLabelY = y;
      }
    }
    // The ionisation limit, E = 0.
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    ctx.moveTo(padL, yInf);
    ctx.lineTo(width - padR, yInf);
    ctx.stroke();
    ctx.setLineDash([]);
    drawLabel(ctx, "n=∞  0 eV", padL - u(6), yInf, {
      bounds,
      color: tokens.textLabel,
      align: "right",
      font: tokens.fontHudSmall,
    });
    drawLabel(ctx, "E (eV)", padL - u(6), diagTop + u(4), {
      bounds,
      color: tokens.textLabel,
      align: "right",
      font: tokens.fontHudSmall,
    });

    // ── Series titles and arrows ──
    for (const s of SERIES) {
      const [a, b] = COLUMNS[s.key];
      const focus = focusSeries === s.key;
      drawLabel(ctx, t(`series.${s.key}`), padL + plotW * ((a + b) / 2), yInf - u(12), {
        bounds,
        color: focus ? tokens.textBright : focusSeries !== null ? tokens.textMute : tokens.textDim,
        align: "center",
        font: tokens.fontHud,
        direction: "inherit",
      });
    }
    for (const tr of TRANSITIONS) {
      const x = arrowX(tr);
      const y0 = yOfE(hydrogenEnergyEv(tr.nUpper));
      const y1 = yOfE(hydrogenEnergyEv(tr.nLower));
      const ink = visibleLineColor(tr.vacuumNm) ?? tokens.textDim;
      const strong = isSel(tr) || isPointed(tr);
      ctx.globalAlpha = dimmed(tr) ? 0.25 : 1;
      drawArrow(ctx, x, y0, x, y1, ink, u(strong ? 2.5 : 1.3), u(strong ? 8 : 6));
      ctx.globalAlpha = 1;
      if (isSel(tr) && focusSelected) drawFocusRing(ctx, x, y1 - u(6), u(9), tokens.textBright, tokens.scale);
    }

    // ── Wavelength strip (log scale) ──
    const xUv = xOfLambda(VISIBLE_MIN_NM);
    const xIr = xOfLambda(VISIBLE_MAX_NM);
    ctx.fillStyle = hexToRgba(tokens.textDim, 0.08);
    ctx.fillRect(padL, stripTop, xUv - padL, stripH);
    ctx.fillRect(xIr, stripTop, width - padR - xIr, stripH);
    for (let x = Math.floor(xUv); x < xIr; x++) {
      const nm = LAMBDA_LO * Math.exp(((x - padL) / plotW) * Math.log(LAMBDA_HI / LAMBDA_LO));
      const { r, g, b } = wavelengthToRGB(nm);
      ctx.fillStyle = `rgba(${r},${g},${b},0.22)`;
      ctx.fillRect(x, stripTop, 1.5, stripH);
    }
    drawLabel(ctx, t("uv"), (padL + xUv) / 2, stripTop - u(9), {
      bounds,
      color: tokens.textLabel,
      align: "center",
      font: tokens.fontHudSmall,
      direction: "inherit",
    });
    drawLabel(ctx, t("visible"), (xUv + xIr) / 2, stripTop - u(9), {
      bounds,
      color: tokens.textLabel,
      align: "center",
      font: tokens.fontHudSmall,
      direction: "inherit",
    });
    drawLabel(ctx, t("ir"), (xIr + width - padR) / 2, stripTop - u(9), {
      bounds,
      color: tokens.textLabel,
      align: "center",
      font: tokens.fontHudSmall,
      direction: "inherit",
    });
    for (const tr of TRANSITIONS) {
      const x = xOfLambda(tr.vacuumNm);
      const ink = visibleLineColor(tr.vacuumNm) ?? tokens.textBright;
      const strong = isSel(tr) || isPointed(tr);
      ctx.globalAlpha = dimmed(tr) ? 0.25 : 1;
      ctx.strokeStyle = ink;
      ctx.lineWidth = u(strong ? 3 : 1.5);
      ctx.beginPath();
      ctx.moveTo(x, stripTop + (strong ? 0 : u(4)));
      ctx.lineTo(x, stripTop + stripH - (strong ? 0 : u(4)));
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    // Series limits: short ticks where each series piles up.
    for (const s of SERIES) {
      const x = xOfLambda(RANGES[s.key].limit);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(2), u(2)]);
      ctx.beginPath();
      ctx.moveTo(x, stripTop);
      ctx.lineTo(x, stripTop + stripH);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.lineWidth = 1;
    ctx.strokeRect(padL, stripTop, plotW, stripH);
    for (const tick of STRIP_TICKS) {
      const x = xOfLambda(tick);
      ctx.strokeStyle = tokens.axes;
      ctx.beginPath();
      ctx.moveTo(x, stripTop + stripH);
      ctx.lineTo(x, stripTop + stripH + u(4));
      ctx.stroke();
      drawLabel(ctx, String(tick), x, stripTop + stripH + u(12), {
        bounds,
        color: tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
      });
    }
    drawLabel(ctx, t("lambdaAxis"), padL - u(6), stripTop + stripH / 2, {
      bounds,
      color: tokens.textLabel,
      align: "right",
      font: tokens.fontHudSmall,
    });
    // Name of the selected line, above it in the strip.
    const selX = xOfLambda(selected.vacuumNm);
    drawLabel(ctx, selected.name, selX, stripTop + stripH + u(24), {
      bounds,
      color: tokens.textBright,
      align: "center",
      font: tokens.fontHudSmall,
      plate: tokens.bg,
      scale: tokens.scale,
    });
    if (focusSelected) drawFocusRing(ctx, selX, stripTop + stripH / 2, u(10), tokens.textBright, tokens.scale);
  });

  const select = (tr: Transition) => {
    setSeriesKey(tr.key);
    setUpper(tr.nUpper);
  };
  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const tr = transitionAt(e.clientX - rect.left, e.clientY - rect.top);
    if (tr) select(tr);
  };
  const pickSeries = (key: SeriesKey) => {
    const s = SERIES.find((x) => x.key === key)!;
    setSeriesKey(key);
    setUpper(s.lower + 1);
  };

  const range = (key: SeriesKey) => `${RANGES[key].limit.toFixed(1)}–${RANGES[key].first.toFixed(1)} nm`;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height, cursor: "pointer" }}
            onPointerDown={onPointerDown}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              {
                label: t("transition"),
                value: `${selected.name} · ${selected.nUpper} → ${selected.nLower}`,
                guideKey: "transition",
              },
              { label: t("vacuum"), value: `${selected.vacuumNm.toFixed(2)} nm`, guideKey: "vacuum" },
              {
                label: t("air"),
                value: selected.airNm === null ? t("vacuumOnly") : `${selected.airNm.toFixed(2)} nm`,
                guideKey: "air",
              },
              { label: "ΔE", value: `${selected.energyEv.toFixed(3)} eV`, guideKey: "energy" },
              { label: t("series.lyman"), value: range("lyman"), guideKey: "lyman" },
              { label: t("series.balmer"), value: range("balmer"), guideKey: "balmer" },
              { label: t("series.paschen"), value: range("paschen"), guideKey: "paschen" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="series">
            {SERIES.map((s) => (
              <Button key={s.key} active={seriesKey === s.key} onClick={() => pickSeries(s.key)}>
                {t(`series.${s.key}`)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("upper")}
            guideKey="upper"
            value={selected.nUpper}
            min={series.lower + 1}
            max={series.lower + LINES_PER_SERIES}
            step={1}
            onChange={setUpper}
            display={`n = ${selected.nUpper}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
