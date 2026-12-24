"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover,
  useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  AIR_BALLS, CRISIS_END, CRISIS_START, SPHERE_RE_MAX, airBallReynolds, sphereDragCoefficient, stokesCoefficient,
  type AirBallId,
} from "@/lib/physics/fluid-drag";
import { formatPow } from "@/lib/physics/format-pow";
import { GuideRow, SceneFrame, dot, drawPlot, inside, makePlot, probe, trace } from "./friction-drag-kit";

const RE_MIN = 0.01;
const CD_MIN = 0.03;
const CD_MAX = 3000;
const BALLS = Object.keys(AIR_BALLS) as AirBallId[];

/** Drag coefficient of a smooth sphere against Reynolds number, from a cloud droplet to a hard-kicked ball. Static. */
export function SphereDragScene() {
  const t = useTranslations("scenes.sphereDrag");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.64, maxHeight: 440, minHeight: 340, initialWidth: 640, fullView: "fill",
  });
  const [ball, setBall] = useState<AirBallId | null>("tableTennis");
  const [logRe, setLogRe] = useState(() => Math.log10(airBallReynolds("tableTennis")));
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const re = 10 ** logRe;
  const cd = sphereDragCoefficient(re);
  const plot = makePlot(
    { left: u(52), right: width - u(20), top: u(34), bottom: height - u(42) },
    [RE_MIN, SPHERE_RE_MAX], [CD_MIN, CD_MAX], { x: true, y: true },
  );

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inside(plot, x, y)) return null;
    const at = plot.xAt(x);
    if (at > CRISIS_START * 0.7) return "crisis";
    const stokesY = plot.y(stokesCoefficient(at));
    return at > 3 && Math.abs(y - stokesY) < u(12) ? "stokes" : "coefficient";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" } as const;
    const crisisOn = activeKey === "crisis";
    ctx.fillStyle = hexToRgba(tokens.orange, crisisOn ? 0.32 : 0.16);
    ctx.fillRect(plot.x(CRISIS_START), plot.top, Math.max(u(3), plot.x(CRISIS_END) - plot.x(CRISIS_START)), plot.bottom - plot.top);
    drawPlot(ctx, tokens, plot, {
      xTicks: ([[0.01, "10⁻²"], [1, "1"], [100, "10²"], [1e4, "10⁴"], [1e6, "10⁶"]] as const),
      yTicks: ([[0.1, "0.1"], [1, "1"], [10, "10"], [100, "100"], [1000, "1000"]] as const),
      xTitle: t("reynoldsAxis"), yTitle: t("coefficientAxis"), bounds,
    });
    drawLabel(ctx, t("crisisLabel"), plot.x(CRISIS_START) - u(6), plot.y(8), { ...small, color: tokens.orange, align: "right" });
    trace(ctx, plot, stokesCoefficient, [RE_MIN, SPHERE_RE_MAX], {
      color: tokens.cyan, width: u(activeKey === "stokes" ? 3 : 1.5), dash: [u(6), u(4)],
    });
    drawLabel(ctx, "24/Re", plot.x(20), plot.y(0.35), { ...small, color: tokens.cyan, align: "right", direction: "ltr" });
    trace(ctx, plot, sphereDragCoefficient, [RE_MIN, SPHERE_RE_MAX], {
      color: tokens.magenta, width: u(activeKey === "coefficient" ? 3.5 : 2.5),
    });
    for (const id of BALLS) {
      const r = airBallReynolds(id);
      dot(ctx, plot.x(r), plot.y(sphereDragCoefficient(r)), u(3.5), tokens.magenta, tokens.bg1);
    }
    dot(ctx, plot.x(re), plot.y(cd), u(activeKey === "reynolds" ? 7 : 5.5), tokens.textBright);
    if (pointer && inside(plot, pointer.x, pointer.y)) {
      const f = activeKey === "stokes" ? stokesCoefficient : sphereDragCoefficient;
      probe(ctx, tokens, plot, pointer.x, f, { x: (v) => formatPow(v, 2), y: (v) => formatPow(v, 2) }, activeKey === "stokes" ? tokens.cyan : tokens.magenta, bounds);
    }
  });

  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: <>C<sub>d</sub></>, value: formatPow(cd, 2), color: "var(--color-magenta)", guideKey: "coefficient" },
            { label: t("stokes"), value: formatPow(stokesCoefficient(re), 2), color: "var(--color-cyan)", guideKey: "stokes" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <GuideRow guideKey="ball">
          {BALLS.map((id) => (
            <Button key={id} active={ball === id} aria-pressed={ball === id}
              onClick={() => { setBall(id); setLogRe(Math.log10(airBallReynolds(id))); }}>{t(id)}</Button>
          ))}
        </GuideRow>
        <SceneSlider label={t("reynolds")} guideKey="reynolds" value={logRe} min={-2} max={6} step={0.01}
          onChange={(v) => { setLogRe(v); setBall(null); }} display={formatPow(re, 2)} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
