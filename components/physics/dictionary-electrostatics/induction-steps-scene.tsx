"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawArrow, drawLabel, syncCanvas, useSceneHover,
  useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { GuideRow, SceneFrame } from "@/components/physics/dictionary-motion/friction-drag-kit";
import { formatSi } from "@/lib/physics/format-si";
import {
  ballPotential, forceBetweenChargeAndBall, inductionState, type InductionOrder, type InductionStage,
} from "@/lib/physics/induced-on-sphere";
import { BALL_RADIUS, ROD_CHARGE, drawChargedBall, drawEarth, drawRod } from "./induction-kit";

/** A metal ball charged by induction in five steps, and the same steps in the wrong order. Static at each step. */
export function InductionStepsScene() {
  const t = useTranslations("scenes.inductionSteps");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5, maxHeight: 340, minHeight: 230, initialWidth: 640, fullView: "fill",
  });
  const [stage, setStage] = useState<InductionStage>(1);
  const [order, setOrder] = useState<InductionOrder>("right");
  const [a, setA] = useState(0.1);

  const state = inductionState(stage, order, ROD_CHARGE, a, BALL_RADIUS);
  const Q = state.rodNear ? ROD_CHARGE : 0;
  const potential = state.touched ? 0 : ballPotential(state.net, Q, a, BALL_RADIUS);
  const force = state.rodNear ? forceBetweenChargeAndBall(state.net, Q, a, BALL_RADIUS) : 0;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const r = Math.min(width * 0.135, height * 0.24);
  const ball = { x: width * 0.58, y: height * 0.42, r, toCharge: Math.PI };
  const tipX = ball.x - (a / BALL_RADIUS) * r;
  const floorY = height - u(26);
  const earthX = ball.x + r + Math.max(u(26), r * 0.8);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - ball.x, y - ball.y) <= r + u(6)) return "charge";
    if (state.rodNear && x <= tipX + u(9) && Math.abs(y - ball.y) <= u(17)) return "rod";
    if (state.touched && x > ball.x + r && y > ball.y - u(10)) return "earth";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const text = { bounds, font: tokens.fontLabel, color: tokens.textDim, direction: "inherit", scale } as const;

    // Insulating stand
    ctx.strokeStyle = tokens.textMute;
    ctx.lineWidth = u(5);
    ctx.beginPath();
    ctx.moveTo(ball.x, ball.y + r);
    ctx.lineTo(ball.x, floorY);
    ctx.stroke();
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.moveTo(ball.x - r, floorY);
    ctx.lineTo(ball.x + r, floorY);
    ctx.stroke();
    drawLabel(ctx, t("stand"), ball.x - u(8), (ball.y + r + floorY) / 2, { ...text, font: tokens.fontHudSmall, color: tokens.textLabel, align: "right" });

    if (state.touched) {
      drawEarth(ctx, ball.x + r, ball.y, earthX, floorY - u(4), activeKey === "earth" ? tokens.textBright : tokens.mint, u(activeKey === "earth" ? 3 : 2), u(11));
      drawLabel(ctx, t("earth"), earthX, ball.y - u(14), { ...text, color: tokens.mint, align: "center" });
      // Electrons run to the ground, pushed by the rod
      if (state.rodNear) {
        drawArrow(ctx, earthX + u(11), ball.y + u(6), earthX + u(11), floorY - u(26), tokens.blue, u(1.6), u(8));
        drawLabel(ctx, "e⁻", earthX + u(18), (ball.y + floorY) / 2 - u(8), { ...text, color: tokens.blue, direction: "ltr" });
      }
    }
    if (state.rodNear) {
      drawRod(ctx, tokens, tipX, ball.y, tipX + u(20), activeKey === "rod" || activeKey === "distance");
      drawLabel(ctx, t("rod"), Math.max(u(34), tipX / 2), ball.y - u(20), { ...text, color: tokens.blue, align: "center" });
      const size = Math.min(u(60), u(14) + Math.abs(force) * 1e3 * u(14));
      if (activeKey === "force") {
        drawArrow(ctx, ball.x - r - u(4), ball.y + u(16), Math.max(tipX, ball.x - r - u(4) - size), ball.y + u(16), tokens.amber, u(2.5), u(8));
      }
    }
    drawChargedBall(ctx, tokens, ball, { net: state.net, Q, a }, activeKey === "charge" || activeKey === "potential");
  });

  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <p className="mt-2 px-2 text-sm text-[var(--color-fg-1)]" aria-live="polite">
          {stage + 1}. {t(`stages.${order}.${stage + 1}`)}
        </p>
        <SceneReadout
          items={[
            { label: t("charge"), value: formatSi(state.net, "C"), color: "var(--color-red)", guideKey: "charge" },
            { label: t("potential"), value: formatSi(Math.abs(potential) < 1e-6 ? 0 : potential, "V"), guideKey: "potential" },
            { label: t("force"), value: formatSi(Math.abs(force), "N"), color: "var(--color-amber)", guideKey: "force" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("step")} guideKey="step" value={stage + 1} min={1} max={5}
          onChange={(v) => setStage((v - 1) as InductionStage)} display={`${stage + 1} / 5`} />
        <GuideRow guideKey="order">
          {(["right", "wrong"] as const).map((o) => (
            <Button key={o} active={order === o} aria-pressed={order === o} onClick={() => setOrder(o)}>{t(`orders.${o}`)}</Button>
          ))}
        </GuideRow>
        <SceneSlider label={t("distance")} guideKey="distance" value={a * 100} min={7} max={15} step={0.5}
          onChange={(v) => setA(v / 100)} display={`${(a * 100).toFixed(1)} cm`} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
