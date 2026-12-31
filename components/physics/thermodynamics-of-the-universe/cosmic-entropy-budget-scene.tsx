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
  ENTROPY_BUDGET,
  budgetTotal,
  type BudgetScheme,
  type EntropyKind,
} from "@/lib/physics/thermodynamics/cosmic-entropy";
import { powerOfTen, scientific } from "./format";

/** Ends of the axis, powers of ten of S/k_B. */
const LOW = 76;
const HIGH = 126;
const TICKS = [80, 90, 100, 110, 120];
const ROWS = ENTROPY_BUDGET.horizon.length;
const GLYPH: Record<EntropyKind, string> = { holes: "●", radiation: "■", matter: "◆", horizon: "▲" };

/**
 * FIG.32a — what the entropy of the universe is made of today, on a logarithmic
 * axis, after Egan and Lineweaver (2010): in the volume we can see, or inside
 * the cosmic event horizon with the horizon itself.
 */
export function CosmicEntropyBudgetScene() {
  const t = useTranslations("scenes.cosmicEntropyBudget");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.55, maxHeight: 390, minHeight: 330, fullView: "fill" });
  const [scheme, setScheme] = useState<BudgetScheme>("observable");
  const [index, setIndex] = useState(0);
  const rows = ENTROPY_BUDGET[scheme];
  const chosen = rows[index]!;
  const light = rows.find((r) => r.key === "photons")!;
  const total = budgetTotal(scheme);

  // ---- Layout: names in a column, then the axis ----
  const u = (n: number) => n * tokens.scale;
  const left = u(134);
  const right = width - u(14);
  const top = u(10);
  const bottom = height - u(40);
  const rowHeight = (bottom - top) / ROWS;
  const rowY = (i: number) => top + (i + 0.5) * rowHeight;
  const toX = (entropy: number) =>
    left + ((Math.min(HIGH, Math.max(LOW, Math.log10(entropy))) - LOW) / (HIGH - LOW)) * (right - left);
  const colour: Record<EntropyKind, string> = {
    holes: tokens.magenta,
    radiation: tokens.amber,
    matter: tokens.cyan,
    horizon: tokens.mint,
  };
  const rowAt = (y: number) => {
    const i = Math.floor((y - top) / rowHeight);
    return i >= 0 && i < rows.length ? i : -1;
  };

  const { activeKey } = useSceneHover(canvasRef, (_x, y) => rows[rowAt(y)]?.kind ?? null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;

    // ---- Axis ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (const tick of TICKS) {
      const x = toX(10 ** tick);
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x, bottom);
      ctx.stroke();
      drawLabel(ctx, powerOfTen(tick), x, bottom + u(12), { ...small, align: "center" });
    }
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();
    drawLabel(ctx, t("axis"), right, bottom + u(29), { ...small, align: "right", direction: "inherit" });

    // ---- One line for each part, with its error ----
    const kinds: readonly string[] = ["holes", "radiation", "matter", "horizon"];
    const oneKind = activeKey !== null && kinds.includes(activeKey);
    rows.forEach((row, i) => {
      const y = rowY(i);
      const x = toX(row.value);
      const strong = oneKind ? activeKey === row.kind : i === index;
      const ink = hexToRgba(colour[row.kind], oneKind && !strong ? 0.35 : 1);
      if (i === index) {
        ctx.fillStyle = hexToRgba(tokens.axes, 0.14);
        ctx.fillRect(u(2), y - rowHeight / 2 + u(1), width - u(4), rowHeight - u(2));
      }
      drawLabel(ctx, t(`parts.${row.key}`), left - u(8), y, {
        ...small,
        color: i === index ? tokens.textBright : tokens.textDim,
        align: "right",
        direction: "inherit",
      });
      ctx.strokeStyle = ink;
      ctx.lineWidth = u(strong ? 3 : 1.5);
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(x, y);
      ctx.stroke();
      // The error, as a thin bar with end marks under the line's end.
      ctx.lineWidth = u(1);
      const [a, b] = [toX(row.value - row.down), toX(row.value + row.up)];
      if (b - a > u(6)) {
        ctx.beginPath();
        for (const end of [a, b]) {
          ctx.moveTo(end, y - u(5));
          ctx.lineTo(end, y + u(5));
        }
        ctx.moveTo(x, y);
        ctx.lineTo(b, y);
        ctx.stroke();
      }
      const r = u(4.5);
      ctx.fillStyle = ink;
      ctx.beginPath();
      if (row.kind === "holes") ctx.arc(x, y, r, 0, Math.PI * 2);
      else if (row.kind === "radiation") ctx.rect(x - r, y - r, 2 * r, 2 * r);
      else {
        const tip = r * 1.35;
        ctx.moveTo(x, y - tip);
        ctx.lineTo(x + tip, row.kind === "matter" ? y : y + tip);
        if (row.kind === "matter") ctx.lineTo(x, y + tip);
        ctx.lineTo(x - tip, row.kind === "matter" ? y : y + tip);
        ctx.closePath();
      }
      ctx.fill();
      if (i === index) drawFocusRing(ctx, x, y, u(10), colour[row.kind], tokens.scale);
    });
  });

  const ratio = chosen.value / light.value;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={`${SCENE_CANVAS_CLASS} cursor-pointer`}
            style={{ width, height }}
            onClick={(event) => {
              const i = rowAt(event.clientY - event.currentTarget.getBoundingClientRect().top);
              if (i >= 0) setIndex(i);
            }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("part"), value: <span dir="auto">{`${GLYPH[chosen.kind]} ${t(`parts.${chosen.key}`)}`}</span>, guideKey: chosen.kind },
              { label: t("entropy"), value: `${scientific(chosen.value)} k`, guideKey: "entropy" },
              { label: t("share"), value: scientific(chosen.value / total), guideKey: "share" },
              { label: t("ratio"), value: `× ${scientific(ratio)}`, guideKey: "ratio" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("choose")}
            guideKey="choose"
            value={index}
            min={0}
            max={rows.length - 1}
            step={1}
            onChange={setIndex}
            display={`${index + 1} / ${rows.length}`}
          />
          <ChoiceRow
            guideKey="region"
            value={scheme}
            options={[
              { id: "observable", label: t("observable") },
              { id: "horizon", label: t("withHorizon") },
            ]}
            onChange={(next: BudgetScheme) => {
              // The same part stays chosen; the horizon is chosen when it appears.
              setScheme(next);
              const same = ENTROPY_BUDGET[next].findIndex((r) => r.key === chosen.key);
              setIndex(next === "horizon" && scheme !== next ? 0 : Math.max(0, same));
            }}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
