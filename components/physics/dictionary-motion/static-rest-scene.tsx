"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawArrow, drawFocusRing, drawLabel, hexToRgba,
  syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { COULOMB_REST, REST_MAX, REST_MIN, staticAfterRest, type RestPairId } from "@/lib/physics/dry-friction";
import { GuideRow, SceneFrame, dot, drawPlot, inside, makePlot, probe, trace } from "./friction-drag-kit";

const MU_MAX = 0.5;
const PAIRS = Object.keys(COULOMB_REST) as RestPairId[];
const TIME_TICKS = [[1, "1 s"], [60, "1 min"], [3600, "1 h"], [86400, "1 d"]] as const;

function formatRest(s: number): string {
  if (s < 9.95) return `${s.toFixed(1)} s`;
  if (s < 99.5) return `${s.toFixed(0)} s`;
  if (s < 5400) return `${(s / 60).toFixed(0)} min`;
  if (s < 129600) return `${(s / 3600).toFixed(0)} h`;
  return `${(s / 86400).toFixed(1)} d`;
}

/** Coulomb's sledge: the pull that starts it grows with the time it has been resting. Static drawing. */
export function StaticRestScene() {
  const t = useTranslations("scenes.staticRest");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66, maxHeight: 440, minHeight: 390, initialWidth: 640, fullView: "fill",
  });
  const [pair, setPair] = useState<RestPairId>("elm");
  const [logRest, setLogRest] = useState(0);
  const [pull, setPull] = useState(0.3);
  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  const rest = Math.min(REST_MAX, Math.max(REST_MIN, 10 ** logRest));
  const law = (s: number) => staticAfterRest(pair, s);
  const mu = law(rest);
  const holds = pull <= mu + 1e-9;

  // Coulomb's bench: sledge, cord, pulley and hanging weight.
  const benchY = height * 0.27;
  const benchL = u(20);
  const pulleyX = width * 0.8;
  const pulleyR = u(9);
  const sledgeW = Math.min(width * 0.2, u(130));
  const sledgeH = Math.min(u(40), benchY - u(34));
  const sledgeX = holds ? width * 0.24 : pulleyX - pulleyR - sledgeW - u(26);
  const cordY = benchY - pulleyR * 2;
  const weightY = benchY + (holds ? u(4) : u(16));
  const weightS = u(8) + u(20) * Math.sqrt(pull / MU_MAX);
  const forceLen = (f: number) => (f / MU_MAX) * width * 0.2;
  const plot = makePlot(
    { left: u(44), right: width - u(18), top: height * 0.27 + u(80), bottom: height - u(40) },
    [REST_MIN, REST_MAX], [0, MU_MAX], { x: true },
  );

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(plot, x, y)) {
      if (Math.abs(y - plot.y(law(plot.xAt(x)))) < u(9)) return "coefficient";
      return Math.hypot(x - plot.x(rest), y - plot.y(pull)) < u(10) ? "state" : "coefficient";
    }
    if (x > pulleyX - u(20) && y < weightY + weightS + u(8)) return "pull";
    if (x > sledgeX && x < sledgeX + sledgeW && y < benchY) return "state";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" } as const;
    const stateColor = holds ? tokens.cyan : tokens.orange;

    ctx.fillStyle = hexToRgba(tokens.axes, 0.6);
    ctx.fillRect(benchL, benchY, pulleyX - pulleyR - benchL, u(5));
    ctx.fillStyle = hexToRgba(stateColor, 0.3);
    ctx.strokeStyle = stateColor;
    ctx.lineWidth = u(1.5);
    ctx.fillRect(sledgeX, benchY - sledgeH, sledgeW, sledgeH);
    ctx.strokeRect(sledgeX, benchY - sledgeH, sledgeW, sledgeH);
    if (activeKey === "state") drawFocusRing(ctx, sledgeX + sledgeW / 2, benchY - sledgeH / 2, sledgeW * 0.6, stateColor, scale);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1);
    ctx.beginPath();
    ctx.moveTo(sledgeX + sledgeW, cordY);
    ctx.lineTo(pulleyX, cordY);
    ctx.arc(pulleyX, cordY + pulleyR, pulleyR, -Math.PI / 2, 0);
    ctx.lineTo(pulleyX + pulleyR, weightY);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(pulleyX, cordY + pulleyR, pulleyR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = tokens.amber;
    ctx.fillRect(pulleyX + pulleyR - weightS / 2, weightY, weightS, weightS);
    const pullOn = activeKey === "pull";
    drawArrow(ctx, sledgeX + sledgeW, cordY, sledgeX + sledgeW + Math.min(forceLen(pull), pulleyX - sledgeX - sledgeW - u(2)), cordY, tokens.amber, u(pullOn ? 3.5 : 2.5), u(8));
    if (holds) drawArrow(ctx, sledgeX, benchY - u(5), sledgeX - forceLen(pull), benchY - u(5), tokens.magenta, u(2.5), u(8));
    drawLabel(ctx, holds ? t("holds") : t("slips"), sledgeX + sledgeW / 2, benchY - sledgeH - u(12), {
      ...small, color: stateColor, align: "center",
    });

    drawPlot(ctx, tokens, plot, {
      xTicks: TIME_TICKS, yTicks: [0, 0.1, 0.2, 0.3, 0.4, 0.5].map((v) => [v, v.toFixed(1)] as const),
      xTitle: t("restAxis"), yTitle: t("muAxis"), bounds,
    });
    const curveOn = activeKey === "coefficient" || activeKey === "pair";
    for (const id of PAIRS) {
      if (id !== pair) trace(ctx, plot, (s) => staticAfterRest(id, s), [REST_MIN, REST_MAX], { color: hexToRgba(tokens.axes, 0.6), width: u(1) });
    }
    trace(ctx, plot, law, [REST_MIN, REST_MAX], { color: tokens.magenta, width: u(curveOn ? 3 : 2) });
    const { points, load } = COULOMB_REST[pair];
    // Iron on iron: he found the same value after any rest, so only the line is drawn.
    if (pair !== "iron") for (const [s, f] of points) dot(ctx, plot.x(s), plot.y(f / load), u(3.5), tokens.magenta, tokens.bg1);
    ctx.strokeStyle = hexToRgba(tokens.amber, 0.7);
    ctx.lineWidth = u(pullOn || activeKey === "rest" ? 2 : 1);
    ctx.setLineDash([u(4), u(3)]);
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.y(pull));
    ctx.lineTo(plot.x(rest), plot.y(pull));
    ctx.lineTo(plot.x(rest), plot.bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    dot(ctx, plot.x(rest), plot.y(pull), u(5), stateColor);
    if (pointer && inside(plot, pointer.x, pointer.y)) {
      probe(ctx, tokens, plot, pointer.x, law, { x: formatRest, y: (v) => v.toFixed(2) }, tokens.magenta, bounds);
    }
  });

  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: <>μ<sub>s</sub></>, value: mu.toFixed(2), color: "var(--color-magenta)", guideKey: "coefficient" },
            { label: t("needed"), value: `${(mu * 100).toFixed(0)}%`, guideKey: "coefficient" },
            { label: t("sledge"), value: holds ? t("holds") : t("slips"), color: holds ? "var(--color-cyan)" : "var(--color-orange)", guideKey: "state" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <GuideRow guideKey="pair">
          {PAIRS.map((id) => (
            <Button key={id} active={pair === id} aria-pressed={pair === id} onClick={() => setPair(id)}>{t(id)}</Button>
          ))}
        </GuideRow>
        <SceneSlider
          label={t("rest")} guideKey="rest" value={logRest} min={Math.log10(REST_MIN)} max={Math.log10(REST_MAX)} step={0.01}
          onChange={setLogRest} display={formatRest(rest)}
        />
        <SceneSlider
          label={t("pull")} guideKey="pull" value={pull} min={0.02} max={MU_MAX} step={0.01}
          onChange={setPull} display={`${(pull * 100).toFixed(0)}%`}
        />
      </SceneControlGroup>
    </SceneFrame>
  );
}
