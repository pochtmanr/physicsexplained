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
import { combinedCycle } from "@/lib/physics/thermodynamics/engine-cycles";

/** Heat supplied to the first engine, MJ: every other amount is a share of it. */
const SUPPLIED = 100;

/**
 * FIG.10d — energy through two engines in series: the heat the first engine
 * gives out drives the second. Every band is as wide as the energy it carries.
 */
export function CombinedCycleScene() {
  const t = useTranslations("scenes.combinedCycle");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.6, maxHeight: 400, minHeight: 360, initialWidth: 600, fullView: "fill" });
  const [eta1, setEta1] = useState(40);
  const [eta2, setEta2] = useState(38);
  const flow = combinedCycle(eta1 / 100, eta2 / 100);

  const u = (n: number) => n * tokens.scale;
  const full = Math.min(width * 0.3, height * 0.28);
  const boxH = full * 0.5;
  const boxW = Math.max(full + u(16), u(112));
  const cx = Math.max(boxW / 2 + u(8), width * 0.34);
  // Three stretches of heat with an engine between each two.
  const stretch = (height - u(16) - 2 * boxH) / 3;
  const y0 = u(8);
  const box1 = y0 + stretch;
  const box2 = box1 + boxH + stretch;
  const end = box2 + boxH + stretch;
  const reach = Math.max(u(34), full * 0.55);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const side = x > cx + boxW / 2;
    if (y > box1 && y < box1 + boxH) return side ? "work1" : x > cx - boxW / 2 ? "eta1" : null;
    if (y > box2 && y < box2 + boxH) return side ? "work2" : x > cx - boxW / 2 ? "eta2" : null;
    if (Math.abs(x - cx) > full / 2 + u(90)) return null;
    return y < box1 ? "supplied" : y < box2 ? "passed" : "rejected";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const label = { bounds, font: tokens.fontLabel, color: tokens.textLabel };
    const amount = (share: number) => (share * SUPPLIED).toFixed(1);

    const down = (from: number, to: number, share: number, on: boolean, pointed: boolean) => {
      const w = share * full;
      const tip = pointed ? Math.min(u(14), (to - from) * 0.4) : 0;
      ctx.fillStyle = hexToRgba(tokens.amber, on ? 0.75 : 0.45);
      ctx.beginPath();
      ctx.moveTo(cx - w / 2, from);
      ctx.lineTo(cx + w / 2, from);
      ctx.lineTo(cx + w / 2, to - tip);
      ctx.lineTo(cx, to);
      ctx.lineTo(cx - w / 2, to - tip);
      ctx.closePath();
      ctx.fill();
    };
    down(y0, box1, 1, activeKey === "supplied", false);
    down(box1 + boxH, box2, flow.passed, activeKey === "passed", false);
    down(box2 + boxH, end, flow.rejected, activeKey === "rejected", true);

    const engine = (y: number, name: string, share: number, workKey: string, etaKey: string) => {
      const on = activeKey === workKey;
      const x = cx + boxW / 2;
      const w = share * full;
      const mid = y + boxH / 2;
      const tip = Math.min(u(12), reach * 0.4);
      ctx.fillStyle = hexToRgba(tokens.cyan, on ? 1 : 0.75);
      if (w > 0) {
        ctx.beginPath();
        ctx.moveTo(x, mid - w / 2);
        ctx.lineTo(x + reach - tip, mid - w / 2);
        ctx.lineTo(x + reach, mid);
        ctx.lineTo(x + reach - tip, mid + w / 2);
        ctx.lineTo(x, mid + w / 2);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = tokens.bg1;
      ctx.fillRect(cx - boxW / 2, y, boxW, boxH);
      ctx.strokeStyle = activeKey === etaKey ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(activeKey === etaKey ? 2.5 : 1.5);
      ctx.strokeRect(cx - boxW / 2, y, boxW, boxH);
      drawLabel(ctx, name, cx, mid, { ...label, color: tokens.textBright, align: "center" });
      const tx = x + reach + u(8);
      drawLabel(ctx, t("work"), tx, mid - u(8), label);
      drawLabel(ctx, `${amount(share)} MJ`, tx, mid + u(8), { ...label, color: tokens.textBright });
    };
    engine(box1, t("first"), flow.first, "work1", "eta1");
    engine(box2, t("second"), flow.second, "work2", "eta2");

    const beside = (y: number, share: number, text: string) => {
      const x = cx + (share * full) / 2 + u(8);
      drawLabel(ctx, text, x, y - u(8), label);
      drawLabel(ctx, `${amount(share)} MJ`, x, y + u(8), { ...label, color: tokens.textBright });
    };
    beside(y0 + stretch / 2, 1, t("suppliedMark"));
    beside(box1 + boxH + stretch / 2, flow.passed, t("passedMark"));
    beside(box2 + boxH + stretch / 2, flow.rejected, t("rejectedMark"));
  });

  const MJ = (share: number) => `${(share * SUPPLIED).toFixed(1)} MJ`;
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("total"), value: `${(100 * flow.total).toFixed(1)} %`, color: "var(--color-cyan)", guideKey: "total" },
              { label: t("work1"), value: MJ(flow.first), guideKey: "work1" },
              { label: t("work2"), value: MJ(flow.second), guideKey: "work2" },
              { label: t("passed"), value: MJ(flow.passed), guideKey: "passed" },
              { label: t("rejected"), value: MJ(flow.rejected), guideKey: "rejected" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("eta1")} guideKey="eta1" value={eta1} min={0} max={45} step={1} onChange={setEta1} display={`${eta1} %`} />
          <SceneSlider label={t("eta2")} guideKey="eta2" value={eta2} min={0} max={45} step={1} onChange={setEta2} display={`${eta2} %`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
