"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  drawLabel,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { powerOfTen } from "@/lib/physics/thermodynamics/boltzmann-figures";
import { ICE_RESIDUAL_MOLAR } from "@/lib/physics/thermodynamics/third-law";
import {
  PATTERNS,
  SHEET,
  exactWays,
  nearCount,
  nearProtons,
  patternCounts,
  paulingWays,
  randomSheet,
  ruledSheet,
} from "@/lib/physics/thermodynamics/dictionary-m4-3";
import { strokeLine } from "./heat-kit";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, drawCross } from "./m33-kit";

const SITES = SHEET.columns * SHEET.rows;
/** Directions of the four bonds, in the order of `nearProtons`: across, down, back, up. */
const DIRECTIONS = [[1, 0], [0, 1], [-1, 0], [0, -1]] as const;
const whole = (n: number) => Math.round(n).toLocaleString("en-US");
let exact: number | undefined;
const exactForSheet = () => (exact ??= exactWays(SHEET.columns, SHEET.rows));

type Mode = "rule" | "any";

/**
 * Residual entropy, dictionary figure: a flat sheet of ice in which every bond
 * holds one proton. The rule "two near, two far" leaves many arrangements, and
 * the sixteen patterns round one oxygen show which survive.
 */
export function IceRuleScene() {
  const t = useTranslations("scenes.iceRule");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.8, maxHeight: 520, minHeight: 330, initialWidth: 640, fullView: "fill",
  });
  const [mode, setMode] = useState<Mode>("rule");
  const [step, setStep] = useState(12);
  const sheet = useMemo(() => (mode === "rule" ? ruledSheet(step) : randomSheet(step)), [mode, step]);
  const counts = useMemo(() => patternCounts(sheet), [sheet]);
  const good = useMemo(() => Array.from({ length: SITES }, (_, s) => nearCount(sheet, s)).filter((n) => n === 2).length, [sheet]);

  // ---- Layout: the sheet, then the sixteen patterns with their counts ----
  const u = (n: number) => n * tokens.scale;
  const perRow = width < u(480) ? 8 : 16;
  const tile = Math.min((width - u(12)) / perRow, u(44));
  const tileH = tile + u(16);
  const stripTop = height - u(4) - tileH * (16 / perRow);
  const titleY = stripTop - u(12);
  const area = { top: u(6), bottom: titleY - u(12) };
  const cell = Math.min((width - u(8)) / SHEET.columns, (area.bottom - area.top) / SHEET.rows);
  const sheetLeft = (width - cell * SHEET.columns) / 2;
  const sheetTop = area.top + (area.bottom - area.top - cell * SHEET.rows) / 2;
  const stripLeft = (width - tile * perRow) / 2;

  const { activeKey } = useSceneHover(canvasRef, (_x, y) => (y > titleY - u(8) ? "kept" : y < area.bottom ? "arrangement" : null));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const dot = (x: number, y: number, r: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    // ---- The sheet: half a bond on each side of every oxygen ----
    const changed = new Set(sheet.changed);
    const owner = (site: number, d: number) => {
      const row = Math.floor(site / SHEET.columns);
      const column = site % SHEET.columns;
      if (d < 2) return `${d === 0 ? "a" : "d"}${site}`;
      return d === 2
        ? `a${row * SHEET.columns + ((column + SHEET.columns - 1) % SHEET.columns)}`
        : `d${((row + SHEET.rows - 1) % SHEET.rows) * SHEET.columns + column}`;
    };
    for (let s = 0; s < SITES; s++) {
      const x = sheetLeft + ((s % SHEET.columns) + 0.5) * cell;
      const y = sheetTop + (Math.floor(s / SHEET.columns) + 0.5) * cell;
      const near = nearProtons(sheet, s);
      DIRECTIONS.forEach(([dx, dy], d) => {
        const fresh = changed.has(owner(s, d));
        ctx.strokeStyle = fresh ? tokens.amber : tokens.textDim;
        ctx.globalAlpha = fresh ? 0.9 : 0.55;
        ctx.lineWidth = u(fresh ? 2.6 : 1.2);
        strokeLine(ctx, x, y, x + dx * cell * 0.5, y + dy * cell * 0.5);
        ctx.globalAlpha = 1;
        if (near[d]) dot(x + dx * cell * 0.3, y + dy * cell * 0.3, cell * 0.075, tokens.textBright);
      });
      const ok = near.filter(Boolean).length === 2;
      dot(x, y, cell * 0.15, ok ? tokens.cyan : tokens.red);
      if (!ok) drawCross(ctx, x, y, cell * 0.2, tokens.red, u(1.8));
    }

    // ---- The sixteen patterns ----
    drawLabel(ctx, t("patterns"), width / 2, titleY, {
      bounds, font: tokens.fontHudSmall, color: activeKey === "kept" ? tokens.textBright : tokens.textDim, align: "center", direction: "inherit",
    });
    PATTERNS.forEach((pattern, i) => {
      const x = stripLeft + ((i % perRow) + 0.5) * tile;
      const y = stripTop + Math.floor(i / perRow) * tileH + tile / 2;
      const allowed = i < 6;
      ctx.globalAlpha = allowed ? 1 : 0.6;
      const reach = tile * 0.4;
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1);
      DIRECTIONS.forEach(([dx, dy], d) => {
        strokeLine(ctx, x, y, x + dx * reach, y + dy * reach);
        const at = pattern[d] ? 0.5 : 0.95;
        dot(x + dx * reach * at, y + dy * reach * at, tile * 0.065, tokens.textBright);
      });
      dot(x, y, tile * 0.1, allowed ? tokens.cyan : tokens.red);
      ctx.globalAlpha = 1;
      if (allowed) {
        ctx.strokeStyle = tokens.mint;
        ctx.lineWidth = u(activeKey === "kept" ? 2.4 : 1.4);
        ctx.strokeRect(x - tile * 0.47, y - tile * 0.47, tile * 0.94, tile * 0.94);
      }
      drawLabel(ctx, String(counts[i]), x, y + tile / 2 + u(8), {
        bounds, font: tokens.fontHudSmall, color: counts[i] === 0 ? tokens.textLabel : allowed ? tokens.mint : tokens.red, align: "center", margin: 0,
      });
    });
  });

  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("kept"), value: t("of", { n: good, all: SITES }), color: good === SITES ? "var(--color-cyan)" : "var(--color-red)", guideKey: "kept" },
            { label: t("free"), value: powerOfTen(4 ** SITES), guideKey: "free" },
            { label: t("pauling"), value: whole(paulingWays(SITES)), color: "var(--color-mint)", guideKey: "pauling" },
            { label: t("exact"), value: whole(exactForSheet()), guideKey: "exact" },
            { label: t("entropy"), value: `${ICE_RESIDUAL_MOLAR.toFixed(2)} J/(mol·K)`, color: "var(--color-mint)", guideKey: "entropy" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow guideKey="placing" label={t("placing")} options={[{ key: "rule", label: t("rule") }, { key: "any", label: t("any") }]} value={mode} onChange={setMode} />
        <SceneSlider label={t("arrangement")} guideKey="arrangement" value={step} min={0} max={40} step={1} onChange={setStep} display={String(step + 1)} />
      </SceneControlGroup>
    </SceneShell>
  );
}
