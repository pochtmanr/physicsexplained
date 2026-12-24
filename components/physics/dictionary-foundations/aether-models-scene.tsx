"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, drawArrow, drawLabel, hexToRgba, useSceneHover } from "@/components/physics/_shared";
import { Choices, TermFigureCards, useDrawing, useTermFigure } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { dot, fixed, line } from "@/components/physics/term-plot-kit";
import {
  AETHER_MEASURED, aetherAgrees, aetherPrediction, flowLineHeight, type AetherModel, type AetherTest,
} from "@/lib/physics/aether-terms";

const MODELS: readonly AetherModel[] = ["still", "carried", "partial", "none"];
const TESTS: readonly { id: AetherTest; max: number; digits: number; unit: string }[] = [
  { id: "aberration", max: 24, digits: 1, unit: "″" },
  { id: "water", max: 1.15, digits: 2, unit: "" },
  { id: "fringe", max: 0.46, digits: 1, unit: "" },
];

/** Three ideas of the aether, and relativity, each held against the same three measurements. Static. */
export function AetherModelsScene() {
  const t = useTranslations("scenes.aetherModels");
  const figure = useTermFigure({ ratio: 0.66, maxHeight: 440, minHeight: 400 });
  const { width, height, u, tokens } = figure;
  const [model, setModel] = useState<AetherModel>("still");

  const split = height * 0.42;
  const cx = width / 2;
  const cy = split / 2;
  const earth = split * 0.17;
  const left = u(18);
  const right = width - u(18);
  const row = (height - split - u(8)) / TESTS.length;
  const track = (i: number) => split + row * i + row * 0.66;

  const { activeKey } = useSceneHover(figure.canvasRef, (_, y) => {
    if (y < split) return "model";
    return TESTS[Math.min(TESTS.length - 1, Math.max(0, Math.floor((y - split) / row)))].id;
  });

  useDrawing(figure, ({ ctx, bounds }) => {
    const prose = { bounds, font: tokens.fontLabel, color: tokens.textDim, direction: "inherit" } as const;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, split);
    ctx.clip();
    const glow = activeKey === "model";
    if (model === "none") {
      // No medium: a flash leaves the laboratory at c in every direction.
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const [far, near] = [split * 0.42, earth + u(6)];
        drawArrow(ctx, cx + near * Math.cos(a), cy + near * Math.sin(a), cx + far * Math.cos(a), cy + far * Math.sin(a),
          tokens.amber, u(glow ? 2.6 : 1.8), u(7));
      }
    } else {
      const lines = 9;
      ctx.strokeStyle = hexToRgba(tokens.purple, glow ? 1 : 0.7);
      ctx.lineWidth = u(1.4);
      const halo = model === "carried" ? earth * 1.7 : 0;
      for (let i = 0; i < lines; i++) {
        const y0 = ((i + 0.5) / lines - 0.5) * split * 0.96 + 0.01;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 4) ctx.lineTo(x, cy + (halo ? flowLineHeight(x - cx, y0, halo) : y0));
        ctx.stroke();
        for (const x of [width * 0.12, width * 0.86]) {
          const y = cy + (halo ? flowLineHeight(x - cx, y0, halo) : y0);
          drawArrow(ctx, x + u(5), y, x - u(5), y, hexToRgba(tokens.purple, glow ? 1 : 0.8), u(1.4), u(7));
        }
      }
      if (halo) {
        ctx.fillStyle = hexToRgba(tokens.purple, 0.22);
        ctx.beginPath();
        ctx.arc(cx, cy, halo, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    dot(ctx, cx, cy, earth, tokens.bg1, tokens.cyan, u(2));
    drawLabel(ctx, t("earth"), cx, cy, { ...prose, align: "center", color: tokens.textBright });
    if (model !== "none") {
      drawArrow(ctx, cx + earth + u(4), cy, cx + earth + u(44), cy, tokens.cyan, u(2.4), u(9));
      drawLabel(ctx, "v", cx + earth + u(52), cy, { bounds, font: tokens.fontHudLarge, color: tokens.cyan, plate: tokens.bg, scale: tokens.scale });
    }
    if (model === "partial") {
      // A tank of water that travels with the Earth: the wind inside it is weaker.
      const w = u(64);
      const h = split * 0.3;
      const x = Math.max(u(8), cx - earth - w - u(26));
      ctx.fillStyle = tokens.bg1;
      ctx.fillRect(x, cy - h / 2, w, h);
      ctx.fillStyle = hexToRgba(tokens.blue, 0.3);
      ctx.fillRect(x, cy - h / 2, w, h);
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      ctx.strokeRect(x, cy - h / 2, w, h);
      const full = w * 0.7;
      drawArrow(ctx, x + w * 0.85, cy + h * 0.22, x + w * 0.85 - full * (1 - aetherPrediction("partial", "water")), cy + h * 0.22, tokens.purple, u(2), u(7));
      drawLabel(ctx, t("waterTank"), x + w / 2, cy - h * 0.18, { ...prose, font: tokens.fontHudSmall, align: "center", color: tokens.textBright });
    }
    ctx.restore();

    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    line(ctx, 0, split, width, split);
    TESTS.forEach(({ id, max }, i) => {
      const y = track(i);
      const px = (v: number) => left + (v / max) * (right - left);
      const on = activeKey === id;
      const agrees = aetherAgrees(model, id);
      drawLabel(ctx, t(`tests.${id}`), left, y - u(18), { ...prose, color: on ? tokens.textBright : tokens.textDim });
      drawLabel(ctx, agrees ? "✓" : "✗", right, y - u(18), {
        bounds, font: tokens.fontHudLarge, align: "right", color: agrees ? tokens.mint : tokens.red,
      });
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(on ? 2 : 1);
      line(ctx, left, y, right, y);
      const { value, error } = AETHER_MEASURED[id];
      ctx.fillStyle = hexToRgba(tokens.mint, 0.45);
      ctx.fillRect(px(value - error), y - u(6), px(value + error) - px(value - error), u(12));
      dot(ctx, px(value), y, u(5), tokens.mint);
      const s = u(9);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(on ? 3 : 2);
      ctx.strokeRect(px(aetherPrediction(model, id)) - s, y - s, 2 * s, 2 * s);
    });
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={TESTS.map(({ id, digits, unit }) => ({
            label: t(`short.${id}`),
            value: `${fixed(aetherPrediction(model, id), digits)}${unit}`,
            color: "var(--color-amber)",
            guideKey: id,
          }))}
        />
      }
    >
      <Choices guideKey="model" value={model} onChange={setModel} options={MODELS.map((m) => ({ value: m, label: t(`models.${m}`) }))} />
    </TermFigureCards>
  );
}
