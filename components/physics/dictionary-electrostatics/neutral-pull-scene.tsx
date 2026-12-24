"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawArrow, drawFocusRing, syncCanvas, useSceneHover,
  useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  GuideRow, SceneFrame, dot, drawPlot, inside, makePlot, probe, trace,
} from "@/components/physics/dictionary-motion/friction-drag-kit";
import { formatSi } from "@/lib/physics/format-si";
import { forceBetweenChargeAndBall, groundedBallCharge } from "@/lib/physics/induced-on-sphere";
import { BALL_RADIUS, ROD_CHARGE, drawChargedBall, drawEarth, drawRod } from "./induction-kit";

type Case = "neutral" | "grounded" | "same";
const CASES: readonly Case[] = ["neutral", "grounded", "same"];
const SAME_SIGN = -10e-9;
/** Range of the distance, cm. */
const NEAR = 10;
const FAR = 25;

const netCharge = (kind: Case, a: number) =>
  kind === "neutral" ? 0 : kind === "same" ? SAME_SIGN : groundedBallCharge(ROD_CHARGE, a, BALL_RADIUS);
/** Force on the ball in millinewtons, positive for a pull towards the rod. */
const pull = (kind: Case, a: number) => -forceBetweenChargeAndBall(netCharge(kind, a), ROD_CHARGE, a, BALL_RADIUS) * 1e3;

/** Pull between a charged rod and a metal ball that is neutral, grounded, or charged with the same sign, against distance. Static. */
export function NeutralPullScene() {
  const t = useTranslations("scenes.neutralPull");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.74, maxHeight: 460, minHeight: 400, initialWidth: 640, fullView: "fill",
  });
  const [kind, setKind] = useState<Case>("neutral");
  const [a, setA] = useState(0.12);
  const force = pull(kind, a);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const split = height * 0.36;
  const r = Math.min(split * 0.3, width * 0.075);
  const ball = { x: width * 0.56, y: split * 0.5, r, toCharge: Math.PI };
  const tipX = ball.x - (a / BALL_RADIUS) * r;
  const plot = makePlot(
    { left: u(52), right: width - u(18), top: split + u(34), bottom: height - u(42) }, [NEAR, FAR], [-0.25, 2],
  );
  const color = { neutral: tokens.cyan, grounded: tokens.mint, same: tokens.magenta };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(plot, x, y)) {
      const cm = plot.xAt(x) / 100;
      const best = CASES.map((c) => [c, Math.abs(plot.y(pull(c, cm)) - y)] as const).sort((p, q) => p[1] - q[1])[0];
      return best[1] < u(14) ? best[0] : "force";
    }
    return Math.hypot(x - ball.x, y - ball.y) <= r + u(5) ? "charge" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawRod(ctx, tokens, tipX, ball.y, tipX + u(20), activeKey === "distance");
    if (kind === "grounded") {
      drawEarth(ctx, ball.x + r, ball.y, ball.x + r + u(30), split - u(20), tokens.mint, u(2), u(9));
    }
    drawChargedBall(ctx, tokens, ball, { net: netCharge(kind, a), Q: ROD_CHARGE, a }, activeKey === "charge");
    // The force on the ball: towards the rod for a pull, away from it for a push
    const size = u(12) + Math.min(u(46), Math.abs(force) * u(46));
    const y = ball.y + r + u(12);
    if (Math.abs(force) > 1e-4) {
      drawArrow(ctx, ball.x, y, ball.x - Math.sign(force) * size, y, tokens.amber, u(activeKey === "force" ? 3.5 : 2.2), u(8));
    }

    drawPlot(ctx, tokens, plot, {
      xTicks: [[10, "10"], [15, "15"], [20, "20"], [25, "25"]],
      yTicks: [[0, "0"], [0.5, "0.5"], [1, "1.0"], [1.5, "1.5"], [2, "2.0"]],
      xTitle: t("distanceAxis"), yTitle: t("forceAxis"), bounds,
    });
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(1.2);
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.y(0));
    ctx.lineTo(plot.right, plot.y(0));
    ctx.stroke();
    const lit = CASES.find((c) => c === activeKey);
    for (const c of CASES) {
      ctx.globalAlpha = lit && lit !== c ? 0.35 : 1;
      trace(ctx, plot, (cm) => pull(c, cm / 100), [NEAR, FAR], {
        color: color[c], width: u(lit === c ? 3.4 : c === kind ? 2.6 : 1.5), dash: c === kind ? [] : [u(6), u(4)],
      });
    }
    ctx.globalAlpha = 1;
    const dotY = Math.max(plot.top, plot.y(force));
    dot(ctx, plot.x(a * 100), dotY, u(5), tokens.textBright);
    if (activeKey === "distance") drawFocusRing(ctx, plot.x(a * 100), dotY, u(10), tokens.cyan, scale);
    if (pointer && inside(plot, pointer.x, pointer.y)) {
      const c = lit ?? kind;
      probe(ctx, tokens, plot, pointer.x, (cm) => pull(c, cm / 100), {
        x: (v) => `${v.toFixed(1)} cm`, y: (v) => v.toFixed(2).replace("-", "−"),
      }, color[c], bounds);
    }
  });

  const net = netCharge(kind, a);
  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: force >= 0 ? t("pull") : t("push"), value: formatSi(Math.abs(force) / 1e3, "N"), color: "var(--color-amber)", guideKey: "force" },
            { label: t("charge"), value: formatSi(net, "C"), guideKey: "charge" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <GuideRow guideKey="ball">
          {CASES.map((c) => (
            <Button key={c} active={kind === c} aria-pressed={kind === c} onClick={() => setKind(c)}>{t(`cases.${c}`)}</Button>
          ))}
        </GuideRow>
        <SceneSlider label={t("distance")} guideKey="distance" value={a * 100} min={NEAR} max={FAR} step={0.5}
          onChange={(v) => setA(v / 100)} display={`${(a * 100).toFixed(1)} cm`} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
