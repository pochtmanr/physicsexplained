"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, drawArrow, drawFocusRing, drawLabel, hexToRgba, useSceneHover } from "@/components/physics/_shared";
import { TermFigureCards, useDrawing, useTermFigure } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { dot, line } from "@/components/physics/term-plot-kit";
import { AETHER_SEARCHES, windLimit } from "@/lib/physics/aether-terms";

const FROM = Math.log10(1e-4);
const TO = Math.log10(3);
const TICKS = [0.0001, 0.001, 0.01, 0.1, 1] as const;

/** Fringe shift expected and largest shift allowed by the readings, for eight runs from 1881 to 1930. Static. */
export function AetherSearchesScene() {
  const t = useTranslations("scenes.aetherSearches");
  const figure = useTermFigure({ ratio: 0.6, maxHeight: 400, minHeight: 370 });
  const { width, height, u, tokens } = figure;
  const [index, setIndex] = useState(1);
  const run = AETHER_SEARCHES[index];

  const left = u(74);
  const right = width - u(24);
  const top = u(12);
  const bottom = height - u(46);
  const row = (bottom - top) / AETHER_SEARCHES.length;
  const px = (v: number) => left + ((Math.log10(v) - FROM) / (TO - FROM)) * (right - left);
  const py = (i: number) => top + row * (i + 0.5);

  const { activeKey } = useSceneHover(figure.canvasRef, (x, y) => {
    if (y < top || y > bottom) return null;
    const { expected, limit } = AETHER_SEARCHES[Math.min(AETHER_SEARCHES.length - 1, Math.floor((y - top) / row))];
    if (x < left) return "run";
    return Math.abs(x - px(expected)) < Math.abs(x - px(limit)) ? "expected" : "limit";
  });

  useDrawing(figure, ({ ctx, bounds }) => {
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    const on = (k: string) => activeKey === k;
    ctx.fillStyle = hexToRgba(tokens.cyan, on("run") ? 0.2 : 0.1);
    ctx.fillRect(0, top + index * row, width, row);
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    for (const v of TICKS) {
      line(ctx, px(v), top, px(v), bottom + u(4));
      drawLabel(ctx, String(v), px(v), bottom + u(14), { ...small, align: "center" });
    }
    ctx.strokeStyle = tokens.axes;
    line(ctx, left, bottom, right, bottom);
    drawLabel(ctx, t("axis"), (left + right) / 2, bottom + u(32), { ...small, align: "center", direction: "inherit" });
    AETHER_SEARCHES.forEach((s, i) => {
      const y = py(i);
      const chosen = i === index;
      drawLabel(ctx, s.year, left - u(10), y, { ...small, align: "right", color: chosen ? tokens.textBright : tokens.textLabel });
      // Gap between the wind that was expected and what the readings leave room for
      ctx.strokeStyle = hexToRgba(tokens.axes, chosen ? 0.8 : 0.35);
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(2), u(4)]);
      line(ctx, px(s.limit), y, px(s.expected), y);
      ctx.setLineDash([]);
      // An upper limit: the true value lies at the bar or anywhere below it.
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(on("limit") ? 3.5 : 2.5);
      line(ctx, px(s.limit), y - u(6), px(s.limit), y + u(6));
      drawArrow(ctx, px(s.limit), y, Math.max(left + u(2), px(s.limit) - u(24)), y, tokens.mint, u(on("limit") ? 2.5 : 1.6), u(7));
      dot(ctx, px(s.expected), y, u(on("expected") ? 6 : 5), tokens.bg, tokens.amber, u(2));
      if (chosen) drawFocusRing(ctx, px(s.expected), y, u(10), tokens.textBright, tokens.scale);
    });
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      onPoint={(_, y) => {
        if (y >= top && y < bottom) setIndex(Math.floor((y - top) / row));
      }}
      panel={
        <SceneReadout
          items={[
            { label: t("arm"), value: `${run.arm} m`, guideKey: "arm" },
            { label: t("expected"), value: String(run.expected), color: "var(--color-amber)", guideKey: "expected" },
            { label: t("limit"), value: `≤ ${run.limit}`, color: "var(--color-mint)", guideKey: "limit" },
            { label: t("wind"), value: `≤ ${(windLimit(run) / 1000).toPrecision(2)} km/s`, guideKey: "wind" },
          ]}
        />
      }
    >
      <SceneSlider label={t("run")} guideKey="run" value={index} min={0} max={AETHER_SEARCHES.length - 1} onChange={setIndex} display={run.year} />
      <p className="m-0 text-sm text-[var(--color-fg-1)]">{t(`runs.${run.id}`)}</p>
    </TermFigureCards>
  );
}
