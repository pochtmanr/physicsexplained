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
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { formatFraction, powerOfTen } from "@/components/physics/the-maxwell-boltzmann-distribution/plot";
import {
  RED_CELL,
  atpEquilibriumRatio,
  atpFreeEnergy,
  glucosePhosphateFreeEnergy,
  highestProductRatio,
} from "@/lib/physics/thermodynamics/life-figures";

/** Below this canvas width (at scale 1) the two drawings stand one above the other. */
const SIDE_BY_SIDE = 560;
const G_MIN = -80;
const G_MAX = 62;
const G_TICKS = [-80, -40, 0, 40];
const RATIO_MIN = -10;
const RATIO_MAX = 4;
const RATIO_TICKS = [-9, -6, -3, 0, 3];

const signed = (v: number) => {
  const text = Math.abs(v).toFixed(1);
  return `${v < 0 && Number(text) !== 0 ? "−" : "+"}${text}`;
};
const kJ = (v: number) => `${signed(v)} kJ/mol`;
const ratioText = (v: number) => {
  if (v >= 0.001 && v < 1000) return String(Number(v.toPrecision(3)));
  const exponent = Math.floor(Math.log10(v));
  return `${(v / 10 ** exponent).toFixed(1)} × ${powerOfTen(exponent)}`;
};

/**
 * FIG.33c — the uphill step glucose → glucose 6-phosphate, the downhill step
 * ATP → ADP, and their sum. The graph shows how much ATP can give, against
 * the ratio of ATP to ADP that the cell maintains.
 */
export function AtpCouplingScene() {
  const t = useTranslations("scenes.atpCoupling");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.5, maxHeight: 440, minHeight: 430, fullView: "fill" });
  const [logAtp, setLogAtp] = useState(Math.round(Math.log10(RED_CELL.atp / RED_CELL.adp) * 10) / 10);
  const [logProduct, setLogProduct] = useState(Math.round(Math.log10(RED_CELL.g6p / RED_CELL.glucose) * 10) / 10);
  const atp = atpFreeEnergy(10 ** logAtp);
  const uphill = glucosePhosphateFreeEnergy(10 ** logProduct);
  const total = atp + uphill;
  const runs = total < -0.05 ? "forward" : total > 0.05 ? "backward" : "balance";

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const beside = width >= u(SIDE_BY_SIDE);
  const box = { width: beside ? width / 2 : width, height: beside ? height : height / 2 };
  const bars = { left: u(44), top: u(28), width: box.width - u(56), height: box.height - u(28 + 40) };
  const graph = { ...bars, left: bars.left + (beside ? box.width : 0), top: bars.top + (beside ? 0 : box.height) };
  const toY = (p: typeof bars, g: number) => p.top + ((G_MAX - g) / (G_MAX - G_MIN)) * p.height;
  const toX = (log: number) => graph.left + ((log - RATIO_MIN) / (RATIO_MAX - RATIO_MIN)) * graph.width;
  const column = (i: number) => bars.left + (bars.width * (i + 0.5)) / 3;
  const equilibrium = Math.log10(atpEquilibriumRatio());

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x >= bars.left && x <= bars.left + bars.width && y >= bars.top - u(8) && y <= bars.top + bars.height + u(20))
      return ["uphill", "atp", "total"][Math.min(2, Math.floor(((x - bars.left) / bars.width) * 3))];
    if (x < graph.left || x > graph.left + graph.width || y < graph.top || y > graph.top + graph.height) return null;
    if (Math.abs(y - toY(graph, -uphill)) < u(7)) return "uphill";
    return "atp";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (...keys: string[]) => activeKey !== null && keys.includes(activeKey);
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const prose = { ...small, direction: "inherit" } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };
    const frame = (p: typeof bars, title: string) => {
      ctx.lineWidth = 1;
      for (const g of G_TICKS) {
        ctx.strokeStyle = g === 0 ? tokens.axes : tokens.grid;
        line(p.left, toY(p, g), p.left + p.width, toY(p, g));
        drawLabel(ctx, String(g).replace("-", "−"), p.left - u(6), toY(p, g), { ...small, align: "right" });
      }
      ctx.strokeStyle = tokens.axes;
      line(p.left, p.top, p.left, p.top + p.height);
      drawLabel(ctx, title, p.left - u(36), p.top - u(15), prose);
    };

    // ---- Three steps in free energy ----
    frame(bars, t("energyAxis"));
    const zero = toY(bars, 0);
    const step = (i: number, g: number, color: string, key: string, name: string) => {
      const x = column(i);
      const y = toY(bars, g);
      ctx.fillStyle = hexToRgba(color, on(key) ? 0.4 : 0.2);
      const half = Math.min(u(24), bars.width / 9);
      ctx.fillRect(x - half, Math.min(zero, y), half * 2, Math.abs(y - zero));
      if (Math.abs(y - zero) > u(3)) drawArrow(ctx, x, zero, x, y, color, u(on(key) ? 3.5 : 2.5), Math.min(u(9), Math.abs(y - zero)));
      // The value stands beyond the tip of the arrow.
      drawLabel(ctx, signed(g), x, y + (g >= 0 ? -u(9) : u(9)), { ...small, color, align: "center" });
      drawLabel(ctx, name, x, bars.top + bars.height + u(14), { ...prose, color: on(key) ? tokens.textBright : tokens.textLabel, align: "center" });
    };
    step(0, uphill, tokens.magenta, "uphill", t("uphillShort"));
    step(1, atp, tokens.amber, "atp", t("atpShort"));
    step(2, total, tokens.mint, "total", t("totalShort"));

    // ---- What ATP can give ----
    frame(graph, t("atpAxis"));
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (const log of RATIO_TICKS) {
      line(toX(log), graph.top, toX(log), graph.top + graph.height);
      drawLabel(ctx, log === 0 ? "1" : powerOfTen(log), toX(log), graph.top + graph.height + u(12), { ...small, align: "center" });
    }
    drawLabel(ctx, t("ratioAxis"), graph.left + graph.width, graph.top + graph.height + u(28), { ...prose, align: "right" });
    const need = toY(graph, -uphill);
    ctx.fillStyle = hexToRgba(tokens.mint, 0.1);
    ctx.fillRect(graph.left, need, graph.width, graph.top + graph.height - need);
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(on("uphill") ? 3 : 1.5);
    ctx.setLineDash([u(5), u(4)]);
    line(graph.left, need, graph.left + graph.width, need);
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("atp") ? 3.5 : 2.25);
    line(toX(RATIO_MIN), toY(graph, atpFreeEnergy(10 ** RATIO_MIN)), toX(RATIO_MAX), toY(graph, atpFreeEnergy(10 ** RATIO_MAX)));
    const at = { x: toX(logAtp), y: toY(graph, atp) };
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(at.x, at.y, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (on("atp", "atpRatio")) drawFocusRing(ctx, at.x, at.y, u(11), tokens.textBright, tokens.scale);
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("equilibrium") ? 3 : 1.75);
    ctx.beginPath();
    ctx.arc(toX(equilibrium), toY(graph, 0), u(5), 0, Math.PI * 2);
    ctx.stroke();
    drawLabel(ctx, t("equilibriumShort"), toX(equilibrium) + u(9), toY(graph, 0) - u(11), { ...prose, color: tokens.textBright });

    if (pointer && on("atp") && pointer.x >= graph.left && pointer.x <= graph.left + graph.width && pointer.y >= graph.top) {
      const log = RATIO_MIN + ((pointer.x - graph.left) / graph.width) * (RATIO_MAX - RATIO_MIN);
      const g = atpFreeEnergy(10 ** log);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(graph.left, toY(graph, g), pointer.x, toY(graph, g));
      line(pointer.x, toY(graph, g), pointer.x, graph.top + graph.height);
      ctx.setLineDash([]);
      const plate = { ...small, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, signed(g), graph.left - u(2), toY(graph, g), { ...plate, align: "right" });
      drawLabel(ctx, formatFraction(10 ** log), pointer.x, graph.top + graph.height - u(10), { ...plate, align: "center" });
    }
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("uphill"), value: kJ(uphill), color: "var(--color-magenta)", guideKey: "uphill" },
              { label: t("atp"), value: kJ(atp), color: "var(--color-amber)", guideKey: "atp" },
              { label: t("total"), value: kJ(total), color: "var(--color-mint)", guideKey: "total" },
              { label: t("direction"), value: <span dir="auto">{t(runs)}</span>, guideKey: "direction" },
              { label: t("equilibrium"), value: ratioText(atpEquilibriumRatio()), guideKey: "equilibrium" },
              { label: t("highest"), value: ratioText(highestProductRatio(10 ** logAtp)), guideKey: "highest" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("atpRatio")}
            guideKey="atpRatio"
            value={logAtp}
            min={-9}
            max={3}
            step={0.1}
            onChange={setLogAtp}
            display={ratioText(10 ** logAtp)}
          />
          <SceneSlider
            label={t("productRatio")}
            guideKey="productRatio"
            value={logProduct}
            min={-6}
            max={3}
            step={0.1}
            onChange={setLogProduct}
            display={ratioText(10 ** logProduct)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
