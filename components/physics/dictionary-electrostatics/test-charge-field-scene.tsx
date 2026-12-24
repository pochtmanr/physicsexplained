"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneReadout,
  SceneSlider,
  drawArrow,
  drawChargeGlyph,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  useSceneHover,
} from "@/components/physics/_shared";
import { electricFieldAtPoint } from "@/lib/physics/electric-field";
import { formatSi } from "@/lib/physics/format-si";
import { fixed } from "@/components/physics/term-plot-kit";
import { Hint, TermFigureCards, useDrawing, useTermFigure } from "./field-terms-kit";

const SOURCE = { q: 5e-9, x: 0, y: 0 }; // C, m
/** Metres always shown across and up. */
const VIEW_W = 1.5;
const VIEW_H = 0.9;
/** The test charge comes no closer than this, m. */
const NEAREST = 0.12;
const CELL = 0.15;

/** What a field is: the force on a test charge changes with that charge, force divided by charge does not. */
export function TestChargeFieldScene() {
  const t = useTranslations("scenes.testChargeField");
  const figure = useTermFigure({ ratio: 0.58, maxHeight: 380, minHeight: 230 });
  const { width, height, u, tokens } = figure;
  const [q, setQ] = useState(1); // nC
  const [place, setPlace] = useState({ x: 0.3, y: 0 });

  const pxPerM = Math.min(width / VIEW_W, height / VIEW_H);
  const cx = width / 2;
  const cy = height / 2;
  const at = { x: cx + place.x * pxPerM, y: cy - place.y * pxPerM };
  const o = Math.min(2, Math.max(tokens.scale, height / 380));
  const e = electricFieldAtPoint([SOURCE], place);
  const eSize = Math.hypot(e.x, e.y);
  const r = Math.hypot(place.x, place.y);
  const force = eSize * q * 1e-9;
  const dir = { x: e.x / eSize, y: -e.y / eSize };
  // Both arrows are linear in what they show, and kept inside the drawing near the source.
  const eLen = Math.min(eSize * u(0.07), u(90));
  const fLen = Math.min(eSize * Math.abs(q) * u(0.07), u(180)) * Math.sign(q);
  // The two arrows start side by side so that neither hides the other.
  const side = { x: -dir.y * u(5), y: dir.x * u(5) };

  const { activeKey } = useSceneHover(figure.canvasRef, (x, y) => {
    if (Math.hypot(x - at.x, y - at.y) < u(16)) return "test";
    if (Math.hypot(x - cx, y - cy) < u(24)) return "source";
    const along = (x - at.x) * dir.x + (y - at.y) * dir.y;
    const across = (x - at.x) * side.x + (y - at.y) * side.y;
    if (Math.abs(across) < u(80) && along > 0 && along < eLen && across < 0) return "field";
    if (Math.abs(across) < u(80) && along * Math.sign(q || 1) > 0 && Math.abs(along) < Math.abs(fLen)) return "force";
    return "map";
  });

  useDrawing(figure, ({ ctx, bounds }) => {
    const on = (k: string) => activeKey === k;
    // Direction of the field over the whole view, all arrows of one length.
    const cols = Math.ceil(width / pxPerM / CELL / 2);
    const rows = Math.ceil(height / pxPerM / CELL / 2);
    for (let i = -cols; i <= cols; i++) {
      for (let j = -rows; j <= rows; j++) {
        const p = { x: (i + 0.5) * CELL, y: (j + 0.5) * CELL };
        const f = electricFieldAtPoint([SOURCE], p);
        const m = Math.hypot(f.x, f.y);
        const x = cx + p.x * pxPerM;
        const y = cy - p.y * pxPerM;
        const half = u(7);
        const strength = Math.min(1, m / 700);
        drawArrow(ctx, x - (f.x / m) * half, y + (f.y / m) * half, x + (f.x / m) * half, y - (f.y / m) * half,
          hexToRgba(tokens.cyan, on("map") ? 0.85 : 0.2 + 0.5 * strength), u(1.2), u(5));
      }
    }
    ctx.strokeStyle = on("distance") ? tokens.textBright : hexToRgba(tokens.axes, 0.6);
    ctx.lineWidth = on("distance") ? u(2) : 1;
    ctx.setLineDash([u(4), u(4)]);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(at.x, at.y);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = tokens.bg;
    ctx.beginPath();
    ctx.arc(cx, cy, 15 * o, 0, Math.PI * 2);
    ctx.fill();
    drawChargeGlyph(ctx, tokens, cx, cy, 15 * o, 1, u(1.5));
    if (on("source")) drawFocusRing(ctx, cx, cy, 15 * o + u(5), tokens.cyan, tokens.scale);

    const fieldEnd = { x: at.x - side.x + dir.x * eLen, y: at.y - side.y + dir.y * eLen };
    drawArrow(ctx, at.x - side.x, at.y - side.y, fieldEnd.x, fieldEnd.y, tokens.cyan, u(on("field") || on("ratio") ? 4 : 2.5), u(9));
    const forceEnd = { x: at.x + side.x + dir.x * fLen, y: at.y + side.y + dir.y * fLen };
    if (q !== 0) drawArrow(ctx, at.x + side.x, at.y + side.y, forceEnd.x, forceEnd.y, tokens.amber, u(on("force") ? 4 : 2.5), u(9));
    ctx.fillStyle = tokens.bg;
    ctx.beginPath();
    ctx.arc(at.x, at.y, 8 * o, 0, Math.PI * 2);
    ctx.fill();
    drawChargeGlyph(ctx, tokens, at.x, at.y, 8 * o, q, u(1.5));
    if (on("test") || on("charge")) drawFocusRing(ctx, at.x, at.y, 8 * o + u(5), tokens.cyan, tokens.scale);
    const label = { bounds, font: tokens.fontHudLarge, align: "center", plate: tokens.bg1, scale: tokens.scale } as const;
    drawLabel(ctx, "E", fieldEnd.x + dir.x * u(12) - side.x * 1.6, fieldEnd.y + dir.y * u(12) - side.y * 1.6, { ...label, color: tokens.cyan });
    if (q !== 0) {
      const s = Math.sign(q);
      drawLabel(ctx, "F", forceEnd.x + s * dir.x * u(12) + side.x * 1.6, forceEnd.y + s * dir.y * u(12) + side.y * 1.6, { ...label, color: tokens.amber });
    }
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      onPoint={(x, y) => {
        const p = {
          x: (Math.min(Math.max(x, u(12)), width - u(12)) - cx) / pxPerM,
          y: (cy - Math.min(Math.max(y, u(12)), height - u(12))) / pxPerM,
        };
        if (Math.hypot(p.x, p.y) >= NEAREST) setPlace(p);
      }}
      panel={
        <SceneReadout
          items={[
            { label: "r", value: `${fixed(r, 2)} m`, guideKey: "distance" },
            { label: "F", value: q === 0 ? "0 N" : formatSi(force, "N"), color: "var(--color-amber)", guideKey: "force" },
            { label: "F / q", value: q === 0 ? "—" : formatSi(force / (q * 1e-9), "N/C"), guideKey: "ratio" },
            { label: "E", value: formatSi(eSize, "N/C"), color: "var(--color-cyan)", guideKey: "field" },
          ]}
        />
      }
    >
      <SceneSlider
        label={t("charge")}
        guideKey="charge"
        value={q}
        min={-2}
        max={2}
        step={0.5}
        onChange={setQ}
        display={`${fixed(q, 1)} nC`}
      />
      <Hint>{t("hint")}</Hint>
    </TermFigureCards>
  );
}
