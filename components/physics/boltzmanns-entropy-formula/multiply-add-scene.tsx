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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { COINS, coinFaces, pairAt, pairLedger, powerOfTen } from "@/lib/physics/thermodynamics/boltzmann-figures";

/** Heights of the bar block, before scaling: two groups of a title and two rows. */
const TITLE = 18;
const ROW = 30;
const GROUP = TITLE + 2 * ROW;
const BARS = 2 * GROUP + 6;
const LN_MAX = pairLedger(COINS.max, COINS.max).ln;

/**
 * FIG.14a — two independent sets of coins. Every arrangement of A goes with
 * every arrangement of B, so the numbers of arrangements multiply. Laid end to
 * end, the logarithms of the two counts are exactly as long as the logarithm
 * of the count for both; the counts themselves are not.
 */
export function MultiplyAddScene() {
  const t = useTranslations("scenes.multiplyAdd");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5,
    maxHeight: 400,
    minHeight: 380,
    fullView: "fill",
  });
  const [coinsA, setCoinsA] = useState(3);
  const [coinsB, setCoinsB] = useState(2);
  const [choice, setChoice] = useState(11);
  const ledger = pairLedger(coinsA, coinsB);
  const { omegaA, omegaB, omega } = ledger;
  const pair = Math.min(choice, omega);
  const at = pairAt(pair - 1, omegaA);

  // ---- Layout: coins and table, then the bars, beside or below ----
  const u = (n: number) => n * tokens.scale;
  const wide = width > u(540);
  const start = u(8);
  const table = {
    left: start + u(28),
    top: u(60),
    right: wide ? width * 0.46 : width - u(8),
    bottom: wide ? height - u(10) : height - u(BARS) - u(10),
  };
  const cell = Math.min((table.right - table.left) / omegaA, (table.bottom - table.top) / omegaB, u(26));
  const coinStep = Math.min(u(20), (table.bottom - table.top - u(18)) / COINS.max);
  const coinRadius = Math.min(u(7), coinStep * 0.42);
  const bars = {
    left: wide ? width * 0.51 : start,
    right: width - u(8),
    top: wide ? Math.max(u(6), (height - u(BARS)) / 2) : height - u(BARS),
  };
  const groupTop = (i: number) => bars.top + i * u(GROUP + 6);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x >= bars.left && y >= bars.top) {
      if (y >= groupTop(1) + u(TITLE + ROW)) return "joined";
      if (y >= groupTop(1)) return "sum";
      return y >= groupTop(0) + u(TITLE + ROW) ? "omega" : null;
    }
    if (y < table.top) return y > table.top - u(24) ? "omegaA" : null;
    if (x < table.left) return "omegaB";
    if (x < table.left + cell * omegaA && y < table.top + cell * omegaB) return "omega";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, margin: 0 } as const;

    // ---- Table of pairs ----
    drawLabel(ctx, t("pairs"), start, u(10), { bounds, font: tokens.fontLabel, color: tokens.textDim, direction: "inherit" });
    drawLabel(ctx, `${omegaA} × ${omegaB} = ${omega}`, start, u(27), {
      bounds, font: tokens.fontLabel, color: activeKey === "omega" ? tokens.textBright : tokens.mint,
    });
    const gap = Math.min(u(2), cell * 0.16);
    for (let row = 0; row < omegaB; row++) {
      for (let column = 0; column < omegaA; column++) {
        const chosen = row === at.row && column === at.column;
        const along = row === at.row || column === at.column;
        ctx.fillStyle = chosen
          ? tokens.textBright
          : hexToRgba(tokens.mint, (along ? 0.6 : 0.28) + (activeKey === "omega" ? 0.2 : 0));
        ctx.fillRect(table.left + column * cell, table.top + row * cell, cell - gap, cell - gap);
      }
    }
    const coin = (x: number, y: number, heads: boolean, color: string, on: boolean) => {
      ctx.beginPath();
      ctx.arc(x, y, coinRadius, 0, Math.PI * 2);
      ctx.lineWidth = u(on ? 2.5 : 1.5);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      if (heads) ctx.fill();
      ctx.stroke();
    };
    const middle = start + u(10);
    const onA = activeKey === "omegaA" || activeKey === "coinsA";
    const onB = activeKey === "omegaB" || activeKey === "coinsB";
    drawLabel(ctx, "A", middle, u(46), { ...small, font: tokens.fontHudLarge, color: tokens.cyan, align: "center" });
    coinFaces(at.column, coinsA).forEach((h, i) => coin(table.left + coinRadius + i * coinStep, u(46), h, tokens.cyan, onA));
    drawLabel(ctx, "B", middle, table.top + u(7), { ...small, font: tokens.fontHudLarge, color: tokens.amber, align: "center" });
    coinFaces(at.row, coinsB).forEach((h, i) =>
      coin(middle, table.top + u(18) + (i + 0.5) * coinStep, h, tokens.amber, onB),
    );

    // ---- Counts and logarithms, end to end and together ----
    const span = bars.right - bars.left;
    const group = (index: number, title: string, a: number, b: number, both: number, max: number, show: (v: number) => string, keys: [string | null, string]) => {
      const top = groupTop(index);
      drawLabel(ctx, title, bars.left, top + u(7), { ...small, font: tokens.fontLabel, color: tokens.textDim, direction: "inherit" });
      const row = (i: number, name: string, value: string, parts: [number, string][]) => {
        const y = top + u(TITLE + i * ROW);
        const on = keys[i] !== null && activeKey === keys[i];
        drawLabel(ctx, name, bars.left, y + u(6), { ...small, color: on ? tokens.textBright : tokens.textLabel, direction: "inherit" });
        drawLabel(ctx, value, bars.right, y + u(6), { ...small, color: tokens.textBright, align: "right" });
        ctx.fillStyle = hexToRgba(tokens.textLabel, on ? 0.22 : 0.09);
        ctx.fillRect(bars.left, y + u(14), span, u(10));
        let x = bars.left;
        for (const [length, color] of parts) {
          const w = (length / max) * span;
          ctx.fillStyle = color;
          ctx.fillRect(x, y + u(14), Math.max(w - (parts.length > 1 ? u(1) : 0), 1), u(10));
          x += w;
        }
      };
      row(0, t("endToEnd"), `${show(a)} + ${show(b)} = ${show(a + b)}`, [[a, tokens.cyan], [b, tokens.amber]]);
      row(1, t("together"), show(both), [[both, tokens.mint]]);
    };
    group(0, t("counts"), omegaA, omegaB, omega, omega, String, [null, "omega"]);
    group(1, t("logs"), ledger.lnA, ledger.lnB, ledger.ln, LN_MAX, (v) => v.toFixed(2), ["sum", "joined"]);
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
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("omegaA"), value: omegaA, color: "var(--color-cyan)", guideKey: "omegaA" },
              { label: t("omegaB"), value: omegaB, color: "var(--color-amber)", guideKey: "omegaB" },
              { label: t("omega"), value: omega, color: "var(--color-mint)", guideKey: "omega" },
              { label: t("sum"), value: (ledger.lnA + ledger.lnB).toFixed(2), guideKey: "sum" },
              { label: t("joined"), value: ledger.ln.toFixed(2), color: "var(--color-mint)", guideKey: "joined" },
              { label: t("entropy"), value: `${powerOfTen(ledger.entropy, 2)} J/K`, guideKey: "entropy" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("coinsA")} guideKey="coinsA" value={coinsA} min={COINS.min} max={COINS.max} onChange={setCoinsA} />
          <SceneSlider label={t("coinsB")} guideKey="coinsB" value={coinsB} min={COINS.min} max={COINS.max} onChange={setCoinsB} />
          <SceneSlider
            label={t("pair")}
            guideKey="pair"
            value={pair}
            min={1}
            max={omega}
            onChange={setChoice}
            display={`${pair} / ${omega}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
