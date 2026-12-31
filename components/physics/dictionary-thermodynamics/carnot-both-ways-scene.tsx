"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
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
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import {
  dot,
  drawHead,
  drawPvAxes,
  drawStateGuides,
  placeLabel,
  pvFrame,
  signedJoules,
  strokePath,
} from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { carnotHeats } from "@/lib/physics/thermodynamics/carnot";
import { carnotStateAt } from "@/lib/physics/thermodynamics/carnot-theorem";
import { LOOP_MOLES, loopParams, loopStateAt, type Direction } from "@/lib/physics/thermodynamics/cooling-machines";
import { BOX_K, KITCHEN_K } from "@/lib/physics/thermodynamics/refrigerants";

const DURATION = 12;
const SAMPLES = 40;
/** Fixed axes: every setting of the sliders fits on them. */
const V_MAX = 0.036;
const P_MAX = 260_000;

/**
 * Dictionary figure (reverse Carnot cycle): one loop on the pressure–volume
 * plane, run as an engine or backwards as a refrigerator, with the cylinder
 * and the body it touches drawn under it.
 */
export function CarnotBothWaysScene() {
  const t = useTranslations("scenes.carnotBothWays");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.66,
    maxHeight: 440,
    minHeight: 360,
    initialWidth: 600,
    fullView: "fill",
  });
  const [direction, setDirection] = useState<Direction>("fridge");
  const [tHot, setTHot] = useState<number>(KITCHEN_K);
  const [tCold, setTCold] = useState<number>(BOX_K);

  const params = loopParams(tHot, tCold);
  const heats = carnotHeats(params);
  const back = direction === "fridge";
  const paths = [0, 1, 2, 3].map((leg) =>
    Array.from({ length: SAMPLES + 1 }, (_, i) => {
      const s = carnotStateAt(params, leg, i / SAMPLES);
      return { V: s.v, P: s.p };
    }),
  );

  // ---- Layout: the loop above, the cylinder lying under it ----
  const u = (n: number) => n * tokens.scale;
  const rigH = u(92);
  const frame = pvFrame({ left: u(40), top: u(28), width: width - u(40) - u(14), height: height - rigH - u(28) - u(26) }, V_MAX, P_MAX);
  const bodyW = u(78);
  const boreTop = height - rigH + u(34);
  const boreH = u(44);
  const boreLeft = u(12) + bodyW;
  const boreW = width - boreLeft - u(34);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y > boreTop - u(6)) return x < boreLeft ? "touch" : "gas";
    let best = u(9);
    let hit = -1;
    paths.forEach((path, leg) => {
      for (const p of path) {
        const d = Math.hypot(x - frame.x(p.V), y - frame.y(p.P));
        if (d < best) {
          best = d;
          hit = leg;
        }
      }
    });
    if (hit === 0) return "warmHeat";
    if (hit === 2) return "coldHeat";
    return hit > 0 ? "step" : null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (...keys: string[]) => activeKey !== null && keys.includes(activeKey);
    const now = loopStateAt(params, direction, time / DURATION);
    drawPvAxes(ctx, tokens, frame, bounds);

    ctx.beginPath();
    paths.flat().forEach((p, i) => (i === 0 ? ctx.moveTo(frame.x(p.V), frame.y(p.P)) : ctx.lineTo(frame.x(p.V), frame.y(p.P))));
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.amber, on("work") ? 0.5 : 0.25);
    ctx.fill();

    // Isotherms are solid, adiabats dashed. The heads show which way round.
    paths.forEach((path, i) => {
      const strong = i === now.leg || (i === 0 && on("warmHeat", "hot")) || (i === 2 && on("coldHeat", "cold"));
      const color = i === 0 ? tokens.red : i === 2 ? tokens.blue : tokens.textDim;
      ctx.strokeStyle = color;
      ctx.lineWidth = u(strong ? 4 : 2.2);
      ctx.setLineDash(i % 2 === 1 ? [u(6), u(4)] : []);
      strokePath(ctx, frame, path);
      ctx.setLineDash([]);
      const a = path[SAMPLES / 2 - 1];
      const b = path[SAMPLES / 2 + 1];
      const angle = Math.atan2(frame.y(b.P) - frame.y(a.P), frame.x(b.V) - frame.x(a.V)) + (back ? Math.PI : 0);
      drawHead(ctx, frame.x(path[SAMPLES / 2].V), frame.y(path[SAMPLES / 2].P), angle, u(on("direction") ? 13 : 10), color);
    });

    const label = { bounds, font: tokens.fontLabel, color: tokens.textBright, scale: tokens.scale, plate: tokens.bg };
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const h0 = paths[0][0];
    const c0 = paths[2][0];
    placeLabel(ctx, `${tHot} K`, [{ x: frame.x(h0.V) + u(12), y: Math.max(u(40), frame.y(h0.P) - u(4)) }], { ...label, color: tokens.red }, taken);
    placeLabel(
      ctx,
      `${tCold} K`,
      [
        { x: frame.x(c0.V) + u(8), y: frame.y(c0.P) - u(4) },
        { x: frame.left + frame.width, y: frame.y(c0.P) - u(18), align: "right" },
      ],
      { ...label, color: tokens.blue },
      taken,
    );
    const gx = frame.x(now.v);
    const gy = frame.y(now.p);
    dot(ctx, gx, gy, u(6.5), tokens.textBright);
    if (on("gas")) drawFocusRing(ctx, gx, gy, u(13), tokens.textBright, tokens.scale);

    // ---- The cylinder and the body at its closed end ----
    const touching = now.leg === 0 ? "warm" : now.leg === 2 ? "cold" : null;
    const bodyColor = touching === "warm" ? tokens.red : touching === "cold" ? tokens.blue : tokens.textDim;
    ctx.fillStyle = hexToRgba(bodyColor, touching ? 0.3 : 0.08);
    ctx.strokeStyle = bodyColor;
    ctx.lineWidth = u(on("touch") ? 3 : 1.5);
    ctx.setLineDash(touching ? [] : [u(5), u(4)]);
    ctx.fillRect(u(12), boreTop, bodyW, boreH);
    ctx.strokeRect(u(12), boreTop, bodyW, boreH);
    ctx.setLineDash([]);
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textBright, direction: "inherit" as const };
    drawLabel(ctx, touching ? t(`${touching}Body`) : t("insulated"), u(12), boreTop - u(12), { ...small, color: tokens.textLabel });
    if (touching) drawLabel(ctx, `${touching === "warm" ? tHot : tCold} K`, u(12) + bodyW / 2 - u(14), boreTop + boreH / 2, { ...small, align: "center" });

    const share = Math.min(1, Math.max(0, (now.t - 200) / 160));
    const pistonX = boreLeft + (now.v / V_MAX) * boreW;
    ctx.fillStyle = hexToRgba(share > 0.5 ? tokens.red : tokens.blue, 0.12 + 0.3 * Math.abs(share - 0.5));
    ctx.fillRect(boreLeft, boreTop, pistonX - boreLeft, boreH);
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.moveTo(boreLeft + boreW + u(4), boreTop);
    ctx.lineTo(boreLeft, boreTop);
    ctx.lineTo(boreLeft, boreTop + boreH);
    ctx.lineTo(boreLeft + boreW + u(4), boreTop + boreH);
    ctx.stroke();
    ctx.fillStyle = tokens.textDim;
    ctx.fillRect(pistonX, boreTop + u(1), u(7), boreH - u(2));
    ctx.fillRect(pistonX + u(7), boreTop + boreH / 2 - u(2), u(22), u(4));
    if (touching) {
      const inward = now.step === "expandHeat";
      const ax = boreLeft - u(20);
      const bx = boreLeft + u(12);
      drawArrow(ctx, inward ? ax : bx, boreTop + boreH / 2, inward ? bx : ax, boreTop + boreH / 2, tokens.amber, u(4), u(10));
    }
    drawLabel(ctx, `${t("gas")} ${Math.round(now.t)} K`, width - u(12), boreTop - u(12), { ...small, align: "right" });
    drawStateGuides(ctx, tokens, frame, pointer, bounds, LOOP_MOLES);
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION });
  const now = loopStateAt(params, direction, playback.time / DURATION);
  const sign = back ? -1 : 1;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: t("step"), value: t(`steps.${now.step}`), guideKey: "step" },
              { label: t("gas"), value: `${Math.round(now.t)} K`, guideKey: "gas" },
              { label: t("coldHeat"), value: signedJoules(-sign * heats.qCold), color: "var(--color-blue)", guideKey: "coldHeat" },
              { label: t("warmHeat"), value: signedJoules(sign * heats.qHot), color: "var(--color-red)", guideKey: "warmHeat" },
              { label: t("work"), value: signedJoules(sign * heats.work), color: "var(--color-amber)", guideKey: "work" },
              back
                ? { label: t("rating"), value: (heats.qCold / heats.work).toFixed(2), guideKey: "rating" }
                : { label: t("efficiency"), value: `${(100 * heats.efficiency).toFixed(1)} %`, guideKey: "rating" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <OptionRow
            guideKey="direction"
            label={t("direction")}
            options={(["fridge", "engine"] as const).map((k) => ({ key: k, label: t(k) }))}
            value={direction}
            onChange={setDirection}
          />
          <SceneSlider label={t("cold")} guideKey="cold" value={tCold} min={220} max={285} step={1} onChange={setTCold} display={`${tCold} K`} />
          <SceneSlider label={t("hot")} guideKey="hot" value={tHot} min={290} max={350} step={1} onChange={setTHot} display={`${tHot} K`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
