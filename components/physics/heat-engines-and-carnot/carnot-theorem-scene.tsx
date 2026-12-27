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
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { signedJoules } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { carnotEfficiency } from "@/lib/physics/thermodynamics/carnot";
import { coupledEngines } from "@/lib/physics/thermodynamics/carnot-theorem";

const HEAT = 1000;
const T_HOT = 600;
const T_COLD = 300;
const LIMIT = carnotEfficiency(T_HOT, T_COLD) * 100;

type View = "two" | "one";

/**
 * FIG.09b — the proof of Carnot's theorem. An engine of claimed efficiency
 * spends all its work on a Carnot engine run backwards between the same
 * reservoirs. "As one machine" shows only what the pair does to them.
 */
export function CarnotTheoremScene() {
  const t = useTranslations("scenes.carnotTheorem");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 400,
    minHeight: 310,
    initialWidth: 600,
    fullView: "fill",
  });
  const [claimed, setClaimed] = useState(60);
  const [view, setView] = useState<View>("two");
  const pair = coupledEngines(claimed / 100, HEAT, T_HOT, T_COLD);
  const uphill = Math.round(pair.uphill);
  const verdict = uphill > 0 ? "forbidden" : uphill < 0 ? "allowed" : "undone";

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const bar = u(28);
  const hotTop = u(8);
  const coldTop = height - u(8) - bar;
  const midY = height / 2;
  const boxW = Math.min(width * 0.4, u(210));
  const boxH = u(48);
  const leftX = width / 2 - Math.max(boxW / 2 + u(14), width * 0.22);
  const rightX = width - leftX;
  const top = midY - boxH / 2;
  const bottom = midY + boxH / 2;
  const arrowWidth = (joules: number) => Math.max(u(1.5), u((joules / HEAT) * 9));

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y < hotTop + bar) return "hotNet";
    if (y > coldTop) return "coldNet";
    if (view === "one") return Math.abs(x - width / 2) < u(60) || (y > top && y < bottom) ? "net" : null;
    if (y > top - u(24) && y < bottom && Math.abs(x - width / 2) < u(30)) return "work";
    if (Math.abs(x - leftX) < boxW / 2) return "claimed";
    if (Math.abs(x - rightX) < boxW / 2) return "reversed";
    return null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const words = { bounds, color: tokens.textBright, font: tokens.fontLabel, align: "center", direction: "inherit" } as const;
    const number = { bounds, color: tokens.textBright, font: tokens.fontLabel, plate: tokens.bg, scale: tokens.scale } as const;

    for (const [key, y, color, T] of [
      ["hot", hotTop, tokens.red, T_HOT],
      ["cold", coldTop, tokens.blue, T_COLD],
    ] as const) {
      ctx.fillStyle = hexToRgba(color, on(`${key}Net`) ? 0.45 : 0.25);
      ctx.fillRect(u(8), y, width - u(16), bar);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on(`${key}Net`) ? 2 : 1);
      ctx.strokeRect(u(8), y, width - u(16), bar);
      drawLabel(ctx, t(key, { T }), width / 2, y + bar / 2, words);
    }

    const box = (x: number, w: number, color: string, strong: boolean, dashed: boolean, lines: readonly string[]) => {
      ctx.fillStyle = hexToRgba(color, strong ? 0.28 : 0.12);
      ctx.fillRect(x - w / 2, top, w, boxH);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(strong ? 2.5 : 1.5);
      ctx.setLineDash(dashed ? [u(6), u(4)] : []);
      ctx.strokeRect(x - w / 2, top, w, boxH);
      ctx.setLineDash([]);
      drawLabel(ctx, lines[0], x, midY - u(9), words);
      drawLabel(ctx, lines[1], x, midY + u(10), { ...words, color: tokens.textLabel });
    };
    /** A heat arrow along x, with its amount beside it. */
    const heat = (x: number, y0: number, y1: number, joules: number, color: string) => {
      if (Math.round(joules) === 0) return;
      const w = arrowWidth(joules);
      // The round cap reaches half a width past the start.
      const from = y0 + (Math.sign(y1 - y0) * w) / 2;
      drawArrow(ctx, x, from, x, y1, color, w, Math.max(u(10), w * 1.7));
      drawLabel(ctx, `${Math.round(joules)} J`, x + Math.max(u(7), w) + u(3), (y0 + y1) / 2, number);
    };
    const gap = u(5);
    const hotEdge = hotTop + bar + gap;
    const coldEdge = coldTop - gap;

    if (view === "one") {
      const color = verdict === "forbidden" ? tokens.magenta : tokens.textLabel;
      if (uphill > 0) {
        heat(width / 2, coldEdge, bottom + gap, uphill, color);
        heat(width / 2, top - gap, hotEdge, uphill, color);
      } else {
        heat(width / 2, hotEdge, top - gap, -uphill, color);
        heat(width / 2, bottom + gap, coldEdge, -uphill, color);
      }
      box(width / 2, Math.min(width - u(24), u(420)), color, on("net"), true, [t("pair"), t(`${verdict}Short`)]);
      return;
    }

    heat(leftX, hotEdge, top - gap, HEAT, tokens.amber);
    heat(leftX, bottom + gap, coldEdge, pair.claimedCold, tokens.amber);
    heat(rightX, coldEdge, bottom + gap, pair.reversedCold, tokens.amber);
    heat(rightX, top - gap, hotEdge, pair.reversedHot, tokens.amber);
    box(leftX, boxW, tokens.magenta, on("claimed"), true, [t("claimedBox"), `${claimed} %`]);
    box(rightX, boxW, tokens.cyan, on("reversed"), false, [t("carnotBox"), t("backwards")]);
    drawArrow(ctx, leftX + boxW / 2 + u(2), midY, rightX - boxW / 2 - u(2), midY, tokens.mint, u(on("work") ? 5 : 3), u(10));
    drawLabel(ctx, `W ${Math.round(pair.work)} J`, width / 2, top - u(12), { ...number, align: "center", color: tokens.mint });
  });

  const triple = (h: number, w: number, c: number) => `${Math.round(h)} J, ${Math.round(w)} J, ${Math.round(c)} J`;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("claimed"), value: triple(HEAT, pair.work, pair.claimedCold), guideKey: "claimed" },
              { label: t("reversed"), value: triple(pair.reversedHot, pair.work, pair.reversedCold), color: "var(--color-cyan)", guideKey: "reversed" },
              { label: t("limit"), value: `${LIMIT.toFixed(0)} %`, guideKey: "limit" },
              { label: t("hotNet"), value: signedJoules(uphill), guideKey: "hotNet" },
              { label: t("coldNet"), value: signedJoules(-uphill), guideKey: "coldNet" },
              { label: t("workNet"), value: "0 J", guideKey: "work" },
              { label: t("net"), value: <span dir="auto">{t(verdict)}</span>, color: verdict === "forbidden" ? "var(--color-magenta)" : undefined, guideKey: "net" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("claim")} guideKey="claim" value={claimed} min={20} max={80} step={1} onChange={setClaimed} display={`${claimed} %`} />
          <OptionRow
            guideKey="view"
            label={t("view")}
            options={[
              { key: "two", label: t("two") },
              { key: "one", label: t("one") },
            ]}
            value={view}
            onChange={setView}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
