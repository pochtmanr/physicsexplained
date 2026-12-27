"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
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
import { LinkedRow, signed, strokeLine } from "@/components/physics/dictionary-thermodynamics/heat-kit";
import { ROUTE_GAS, energyRise, stirredRoute } from "@/lib/physics/thermodynamics/first-law-figures";

const MAX_HEIGHT = 380;
/** Rise in temperature, K. */
const RISE_MIN = 40;
const RISE_MAX = 100;
/** Largest share of the energy that can be stirred in, percent. */
const SHARE_MAX = 150;
/** Top of the energy axis, J: just above the highest point any route reaches. */
const ENERGY_TOP = energyRise(RISE_MAX) * 1.6;
const ENERGY_TICKS = [0, 1000, 2000, 3000] as const;

/**
 * One gas taken from the same first state to the same last state three ways:
 * by heat alone, by stirring alone, and by the reader's own mix. The arrows
 * differ; the two levels they join do not.
 */
export function TwoRoutesSameEnergyScene() {
  const t = useTranslations("scenes.twoRoutesSameEnergy");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: MAX_HEIGHT,
    minHeight: 330,
    initialWidth: 640,
    fullView: "fill",
  });
  const [sharePercent, setSharePercent] = useState(40);
  const [rise, setRise] = useState(100);

  const mix = stirredRoute(rise, sharePercent / 100);
  const endK = ROUTE_GAS.startK + rise;
  const routes = [
    { key: "heatOnly", account: stirredRoute(rise, 0) },
    { key: "workOnly", account: stirredRoute(rise, 1) },
    { key: "mix", account: mix },
  ] as const;

  // ---- Layout: the energy graph above, the gas of each route below it ----
  const u = (n: number) => n * tokens.scale;
  const left = u(42);
  const right = width - u(8);
  const top = u(46);
  const bottom = height - u(104);
  const lane = (right - left) / routes.length;
  const centre = (i: number) => left + lane * (i + 0.5);
  const offset = Math.min(u(26), lane * 0.2);
  const toY = (joules: number) => bottom - (joules / ENERGY_TOP) * (bottom - top);
  const box = { top: bottom + u(34), height: u(28), half: Math.min(u(32), lane * 0.42) };
  const boxBottom = box.top + box.height;
  const startY = toY(0);
  const endY = toY(mix.deltaU);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x < left || x > right) return null;
    const i = Math.min(routes.length - 1, Math.floor((x - left) / lane));
    const dx = x - centre(i);
    const { Q, W } = routes[i].account;
    if (y > boxBottom + u(2)) return Q !== 0 ? "heat" : null;
    if (y >= box.top - u(2)) return Math.abs(dx) <= box.half + u(4) ? "temperature" : null;
    if (y > startY + u(9)) return W !== 0 ? "work" : null;
    if (Math.abs(y - endY) <= u(6) || Math.abs(y - startY) <= u(6)) return "change";
    if (y > startY || y < top) return null;
    const workTop = toY(-W);
    if (W !== 0 && Math.abs(dx + (Q === 0 ? 0 : offset)) <= u(12) && y >= workTop) return "work";
    if (Q !== 0 && Math.abs(dx - (W === 0 ? 0 : offset)) <= u(12) && y >= Math.min(workTop, endY) && y <= Math.max(workTop, endY)) return "heat";
    return null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const heatOn = activeKey === "heat";
    const workOn = activeKey === "work" || activeKey === "share";
    const changeOn = activeKey === "change" || activeKey === "rise";
    const alpha = (on: boolean) => (!on && (heatOn || workOn || changeOn) ? 0.35 : 1);

    // ---- Axis ----
    drawLabel(ctx, t("axis"), u(6), u(12), { ...small, color: tokens.textDim, font: tokens.fontLabel, direction: "inherit" });
    ctx.lineWidth = 1;
    for (const joules of ENERGY_TICKS) {
      const y = toY(joules);
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
      strokeLine(ctx, left, y, right, y);
      drawLabel(ctx, String(joules), left - u(5), y, { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, left, top, left, bottom);

    // ---- The two states, the same for every route ----
    ctx.globalAlpha = alpha(changeOn);
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(changeOn ? 3 : 2);
    strokeLine(ctx, left, startY, right, startY);
    strokeLine(ctx, left, endY, right, endY);
    ctx.globalAlpha = 1;

    routes.forEach(({ key, account }, i) => {
      const x = centre(i);
      const { Q, W } = account;
      const workTop = toY(-W);
      const workX = Q === 0 ? x : x - offset;
      const heatX = W === 0 ? x : x + offset;

      // Column title, above anything the arrows can reach
      drawLabel(ctx, t(key), x, u(31), { ...small, color: key === "mix" ? tokens.textBright : tokens.textDim, align: "center", direction: "inherit" });

      if (W !== 0) {
        ctx.globalAlpha = alpha(workOn);
        drawArrow(ctx, workX, startY, workX, workTop, tokens.cyan, u(workOn ? 4 : 3), Math.min(u(9), startY - workTop));
        ctx.globalAlpha = 1;
      }
      if (Q !== 0) {
        if (W !== 0) {
          ctx.strokeStyle = hexToRgba(tokens.textBright, 0.5);
          ctx.lineWidth = u(1);
          ctx.setLineDash([u(3), u(3)]);
          strokeLine(ctx, workX, workTop, heatX, workTop);
          ctx.setLineDash([]);
        }
        ctx.globalAlpha = alpha(heatOn);
        const length = Math.abs(endY - workTop);
        drawArrow(ctx, heatX, workTop, heatX, endY, tokens.amber, u(heatOn ? 4 : 3), Math.min(u(9), length));
        ctx.globalAlpha = 1;
      }
      // Names beside the shafts, outside the pair
      if (W !== 0) {
        drawLabel(ctx, "−W", workX - u(5), (startY + workTop) / 2, { ...small, color: tokens.cyan, align: "right", plate: tokens.bg1, scale: tokens.scale });
      }
      if (Q !== 0) {
        drawLabel(ctx, "Q", heatX + u(6), (workTop + endY) / 2, { ...small, color: tokens.amber, plate: tokens.bg1, scale: tokens.scale });
      }

      // ---- The gas at the end of the route ----
      ctx.fillStyle = hexToRgba(tokens.mint, 0.14);
      ctx.fillRect(x - box.half, box.top, box.half * 2, box.height);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1.5);
      ctx.strokeRect(x - box.half, box.top, box.half * 2, box.height);
      drawLabel(ctx, `${endK} K`, x, box.top + box.height / 2, { ...small, color: tokens.textBright, align: "center" });
      if (activeKey === "temperature") {
        drawFocusRing(ctx, x, box.top + box.height / 2, box.half + u(3), tokens.mint, tokens.scale);
      }
      // A shaft through the lid turns the stirrer
      if (W !== 0) {
        ctx.globalAlpha = alpha(workOn);
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(2);
        const shaftTop = box.top - u(18);
        strokeLine(ctx, x, shaftTop, x, box.top + u(5));
        strokeLine(ctx, x - u(8), box.top + u(5), x + u(8), box.top + u(5));
        strokeLine(ctx, x - u(7), shaftTop, x + u(7), shaftTop);
        ctx.globalAlpha = 1;
      }
      // Heat passes through the floor, in or out
      if (Q !== 0) {
        ctx.globalAlpha = alpha(heatOn);
        const far = boxBottom + u(22);
        const near = boxBottom + u(4);
        for (const dx of [-0.5, 0.5]) {
          const hx = x + dx * box.half;
          if (Q > 0) drawArrow(ctx, hx, far, hx, near, tokens.amber, u(2), u(6));
          else drawArrow(ctx, hx, near, hx, far, tokens.amber, u(2), u(6));
        }
        ctx.globalAlpha = 1;
      }
    });
    drawLabel(ctx, t("afterwards"), (left + right) / 2, height - u(9), { ...small, align: "center", direction: "inherit" });
  });

  const joules = (value: number) => `${signed(Math.round(value) === 0 ? 0 : value, 0)} J`;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("heat"), value: joules(mix.Q), color: "var(--color-amber)", guideKey: "heat" },
              { label: t("work"), value: joules(mix.W), color: "var(--color-cyan)", guideKey: "work" },
              { label: t("change"), value: joules(mix.deltaU), color: "var(--color-mint)", guideKey: "change" },
              { label: t("temperature"), value: `${endK} K`, guideKey: "temperature" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider label={t("share")} guideKey="share" value={sharePercent} min={0} max={SHARE_MAX} step={5} onChange={setSharePercent} display={`${sharePercent} %`} />
          <SceneSlider label={t("rise")} guideKey="rise" value={rise} min={RISE_MIN} max={RISE_MAX} step={10} onChange={setRise} display={`${rise} K`} />
          <LinkedRow guideKey="preset">
            <Button active={sharePercent === 50} onClick={() => setSharePercent(50)}>
              {t("half")}
            </Button>
            <Button active={sharePercent === 125} onClick={() => setSharePercent(125)}>
              {t("tooMuch")}
            </Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
