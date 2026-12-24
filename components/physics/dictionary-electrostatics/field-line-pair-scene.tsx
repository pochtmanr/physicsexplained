"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawChargeGlyph,
  drawFocusRing,
  hexToRgba,
  useSceneHover,
} from "@/components/physics/_shared";
import { chargePair, neutralPoint, pairFieldLines, type PairLine } from "@/lib/physics/field-and-flux-terms";
import { alongPolyline, visiblePrefix } from "@/lib/physics/field-lines";
import { fixed } from "@/components/physics/term-plot-kit";
import { TermFigureCards, strokePath, useDrawing, useTermFigure } from "./field-terms-kit";

/** The first charge, in units; the second is set by the slider. */
const FIRST = 2;
const GAP = 2; // distance between the charges, in the drawing's own units
/** Lines for each unit of charge in the upper half; the lower half is its mirror image. */
const PER_UNIT = 4;
const VIEW_W = 13;
const VIEW_H = 6.4;

/** Field lines of two charges: how many leave, how many arrive, how many run far away. */
export function FieldLinePairScene() {
  const t = useTranslations("scenes.fieldLinePair");
  const figure = useTermFigure({ ratio: 0.6, maxHeight: 400, minHeight: 230 });
  const { width, height, u, tokens } = figure;
  const [q2, setQ2] = useState(-1);

  const pair = useMemo(() => chargePair(FIRST, q2, GAP), [q2]);
  const lines = useMemo(
    () => pairFieldLines(pair, { unit: 1, perUnit: PER_UNIT, start: 0.06, reach: 24, step: 0.03 }),
    [pair],
  );
  const joined = 2 * lines.filter((l) => l.joins).length;
  const away = 2 * PER_UNIT * (FIRST + q2);
  const zero = neutralPoint(FIRST, q2, GAP);

  const pxPer = Math.min(width / VIEW_W, height / VIEW_H);
  const cx = width / 2;
  const cy = height / 2;
  const sx = (x: number) => cx + x * pxPer;
  const ball = Math.min(2, Math.max(tokens.scale, height / 400)) * 11;
  const zeroSeen = zero !== null && Math.abs(sx(zero) - cx) < width / 2 - u(8);

  const { activeKey } = useSceneHover(figure.canvasRef, (x, y) => {
    if (zeroSeen && Math.hypot(x - sx(zero), y - cy) < u(12)) return "zero";
    if (Math.hypot(x - sx(pair[0].x), y - cy) < ball + u(8)) return "first";
    if (Math.hypot(x - sx(pair[1].x), y - cy) < ball + u(8)) return "second";
    return null;
  });

  useDrawing(figure, ({ ctx }) => {
    const on = (k: string) => activeKey === k;
    const strong = (l: PairLine) => (on("joined") && l.joins) || (on("away") && !l.joins);
    const dimmed = on("joined") || on("away");
    for (const l of lines) {
      const color = hexToRgba(tokens.cyan, strong(l) ? 1 : dimmed ? 0.25 : 0.7);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(strong(l) ? 2.2 : 1.3);
      const seen = visiblePrefix(l.points, width / 2 / pxPer, height / 2 / pxPer);
      const mark = alongPolyline(seen, l.joins ? 0.5 : 0.55);
      for (const flip of [1, -1]) {
        strokePath(ctx, seen.map((p) => ({ x: sx(p.x), y: cy - flip * p.y * pxPer })));
        if (!mark) continue;
        const s = (l.direction * u(8)) / 2;
        const x = sx(mark.at.x);
        const y = cy - flip * mark.at.y * pxPer;
        drawArrow(ctx, x - mark.dir.x * s, y + flip * mark.dir.y * s, x + mark.dir.x * s, y - flip * mark.dir.y * s, color, u(1.3), u(7));
      }
    }
    pair.forEach((c, i) => {
      if (c.q === 0) return;
      ctx.fillStyle = tokens.bg;
      ctx.beginPath();
      ctx.arc(sx(c.x), cy, ball, 0, Math.PI * 2);
      ctx.fill();
      drawChargeGlyph(ctx, tokens, sx(c.x), cy, ball, c.q, u(1.5));
      if (on(i === 0 ? "first" : "second")) drawFocusRing(ctx, sx(c.x), cy, ball + u(5), tokens.cyan, tokens.scale);
    });
    if (zeroSeen) {
      const r = u(on("zero") ? 7 : 5);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on("zero") ? 2.5 : 1.8);
      for (const s of [1, -1]) {
        ctx.beginPath();
        ctx.moveTo(sx(zero) - r, cy - s * r);
        ctx.lineTo(sx(zero) + r, cy + s * r);
        ctx.stroke();
      }
    }
  });

  const signed = (v: number) => (v > 0 ? `+${v}` : fixed(v, 0));
  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("joined"), value: String(joined), color: "var(--color-cyan)", guideKey: "joined" },
            { label: t("away"), value: away > 0 ? `${away} ${t("out")}` : away < 0 ? `${-away} ${t("in")}` : "0", color: "var(--color-cyan)", guideKey: "away" },
            {
              label: t("zero"),
              value: zero === null ? "—" : `${(Math.abs(zero - pair[0].x) / GAP).toFixed(2)} d`,
              color: "var(--color-amber)",
              guideKey: "zero",
            },
          ]}
        />
      }
    >
      <SceneSlider
        label={t("second")}
        guideKey="second"
        value={q2}
        min={-4}
        max={4}
        step={1}
        onChange={setQ2}
        display={signed(q2)}
      />
    </TermFigureCards>
  );
}
