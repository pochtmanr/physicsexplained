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
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import {
  DAY_S,
  GAMMA_CASES,
  betaFrom,
  betaGap,
  gammaExcess,
  gammaExcessLowSpeed,
  gammaFrom,
  movingClockLoss,
  movingClockReading,
  type GammaCaseId,
} from "@/lib/physics/relativity/lorentz-factor";
import { ChoiceRow } from "./choice-row";

type View = "excess" | "gamma";

const SUPER = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const power = (n: number) => `10${n < 0 ? "⁻" : ""}${[...String(Math.abs(n))].map((d) => SUPER[Number(d)]).join("")}`;
/** "3.50 × 10⁻¹³", or plain digits between 0.01 and 10 000. */
function number(x: number): string {
  if (x >= 0.01 && x < 1e4) return x >= 100 ? x.toFixed(0) : x.toPrecision(3);
  const [m, e] = x.toExponential(2).split("e");
  return `${m} × ${power(Number(e))}`;
}
function speedText(p: number): string {
  const v = betaFrom(p) * SPEED_OF_LIGHT;
  if (v < 1000) return `${v.toFixed(0)} m/s`;
  if (v < 1e6) return `${(v / 1000).toPrecision(3)} km/s`;
  const gap = betaGap(p);
  if (gap > 1e-4) return `${betaFrom(p).toFixed(4)} c`;
  const below = gap * SPEED_OF_LIGHT;
  return `c − ${below < 1000 ? `${below.toPrecision(3)} m/s` : `${(below / 1000).toPrecision(3)} km/s`}`;
}
function timeText(s: number): string {
  if (s < 1e-6) return `${(s * 1e9).toPrecision(3)} ns`;
  if (s < 1e-3) return `${(s * 1e6).toPrecision(3)} µs`;
  if (s < 1) return `${(s * 1e3).toPrecision(3)} ms`;
  if (s < 60) return `${s.toPrecision(3)} s`;
  if (s < 3600) return `${(s / 60).toPrecision(3)} min`;
  return `${(s / 3600).toFixed(2)} h`;
}

// Slider: log10 of p = γβ, which reaches both ends without running out of digits.
const P_MIN = -6.5;
const P_MAX = 4;
// Logarithmic view: decades of v/c and of γ − 1.
const X0 = -7;
const X1 = 0.35;
const Y0 = -14;
const Y1 = 5;
/** Top of the linear view. */
const G_MAX = 10;
/** Which side of the curve a case's name stands on: under it toward higher speeds, or over it toward lower ones. */
const BELOW: ReadonlySet<GammaCaseId> = new Set(["airliner", "gps", "earth"]);
/** On a narrow drawing only the chosen name is shown, and these two need the room under the curve as well. */
const BELOW_NARROW: ReadonlySet<GammaCaseId> = new Set([...BELOW, "iss", "parker"]);

/**
 * FIG.04d — the size of the Lorentz factor. Logarithmic view: γ − 1 against v/c, a straight line of slope 2 (β²/2) that turns
 * upward at the speed of light. Plain view: γ against v/c. Eight real speeds, with sources, in lib/physics/relativity/lorentz-factor.ts.
 */
export function PostulatesToGammaScene() {
  const t = useTranslations("scenes.postulatesToGamma");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 440,
    minHeight: 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const [view, setView] = useState<View>("excess");
  const [caseId, setCaseId] = useState<GammaCaseId | null>("gps");
  const [logP, setLogP] = useState(() => Math.log10(GAMMA_CASES.find((c) => c.id === "gps")!.p));

  const p = Math.pow(10, logP);
  const u = (n: number) => n * tokens.scale;
  const gx = u(view === "excess" ? 46 : 32);
  const gy = u(28);
  const gw = width - gx - u(14);
  const gh = height - gy - u(42);
  const wide = gw >= u(500);

  const toX = (beta: number) => (view === "excess" ? gx + ((Math.log10(beta) - X0) / (X1 - X0)) * gw : gx + beta * gw);
  const toY = (value: number) =>
    view === "excess" ? gy + gh - ((Math.log10(value) - Y0) / (Y1 - Y0)) * gh : gy + gh - ((value - 1) / (G_MAX - 1)) * gh;
  /** Place of a state in the drawing; in the plain view a γ above the top is held at the top edge. */
  const place = (q: number) => {
    const y = toY(view === "excess" ? gammaExcess(q) : gammaFrom(q));
    return { x: toX(betaFrom(q)), y: Math.max(gy, y), above: y < gy };
  };

  const nearestCase = (px: number, py: number) =>
    GAMMA_CASES.map((c) => ({ id: c.id, at: place(c.p) }))
      .map((c) => ({ id: c.id, d: Math.hypot(px - c.at.x, py - c.at.y) }))
      .sort((a, b) => a.d - b.d)[0];
  const hover = useSceneHover(canvasRef, (px, py) => {
    if (px < gx || px > gx + gw || py < gy - u(8) || py > gy + gh) return null;
    const now = place(p);
    if (Math.hypot(px - now.x, py - now.y) < u(12)) return "excess";
    if (view === "excess" && nearestCase(px, py).d < u(10)) return "cases";
    if (Math.abs(px - now.x) < u(7) && py > now.y) return "speed";
    if (view === "excess" && px > toX(1) - u(6)) return "limit";
    return null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall };

    // Grid and axis numbers
    const xs = view === "excess" ? [-6, -4, -2, 0].map((n) => ({ at: Math.pow(10, n), text: n === 0 ? "1" : power(n) })) : [0, 0.2, 0.4, 0.6, 0.8, 1].map((n) => ({ at: n, text: String(n) }));
    const ys = view === "excess" ? [-12, -8, -4, 0, 4].map((n) => ({ at: Math.pow(10, n), text: n === 0 ? "1" : power(n) })) : [1, 2, 4, 6, 8, 10].map((n) => ({ at: n, text: String(n) }));
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const { at } of ys) {
      ctx.moveTo(gx, toY(at));
      ctx.lineTo(gx + gw, toY(at));
    }
    for (const { at } of xs) {
      ctx.moveTo(toX(at), gy);
      ctx.lineTo(toX(at), gy + gh);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // The speed of light: the curve never crosses this line.
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(key === "limit" ? 2.5 : 1.25);
    ctx.setLineDash([u(6), u(4)]);
    ctx.beginPath();
    ctx.moveTo(toX(1), gy);
    ctx.lineTo(toX(1), gy + gh);
    ctx.stroke();

    // Low-speed form, β²/2, continued to the speed of light
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(key === "lowSpeed" ? 2.5 : 1.25);
    ctx.setLineDash([u(2), u(4)]);
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const beta = view === "excess" ? Math.pow(10, X0 + (-X0 * i) / 60) : i / 60;
      const y = toY(gammaExcessLowSpeed(beta) + (view === "excess" ? 0 : 1));
      if (i === 0) ctx.moveTo(toX(beta), y);
      else ctx.lineTo(toX(beta), y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // The Lorentz factor
    ctx.save();
    ctx.beginPath();
    ctx.rect(gx, gy, gw, gh);
    ctx.clip();
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(key === "excess" ? 3 : 2);
    ctx.beginPath();
    for (let i = 0; i <= 400; i++) {
      const q = Math.pow(10, -7 + (12.5 * i) / 400);
      const x = toX(betaFrom(q));
      const y = toY(view === "excess" ? gammaExcess(q) : gammaFrom(q));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // Real cases. In the plain view the slow ones would all sit on one point, so only the chosen one is marked there.
    if (view === "excess") {
      for (const c of GAMMA_CASES) {
        const at = place(c.p);
        const chosen = c.id === caseId;
        ctx.fillStyle = tokens.bg;
        ctx.strokeStyle = chosen || key === "cases" ? tokens.textBright : tokens.textDim;
        ctx.lineWidth = u(1.5);
        ctx.beginPath();
        ctx.arc(at.x, at.y, u(key === "cases" ? 5 : 4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (wide || chosen) {
          const below = (wide ? BELOW : BELOW_NARROW).has(c.id);
          drawLabel(ctx, t(`case.${c.id}`), at.x + (below ? u(9) : -u(9)), at.y + (below ? u(12) : -u(11)), {
            bounds, font: tokens.fontHudSmall, color: chosen ? tokens.textBright : tokens.textLabel, align: below ? "left" : "right", direction: "inherit",
          });
        }
      }
    }

    // The chosen speed
    const now = place(p);
    ctx.strokeStyle = key === "speed" ? tokens.textBright : tokens.axes;
    ctx.lineWidth = key === "speed" ? u(1.5) : 1;
    ctx.setLineDash([u(3), u(4)]);
    ctx.beginPath();
    ctx.moveTo(now.x, gy + gh);
    ctx.lineTo(now.x, now.y);
    ctx.lineTo(gx, now.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.cyan;
    if (now.above) {
      drawArrow(ctx, now.x, now.y + u(26), now.x, now.y + u(2), tokens.cyan, u(2), u(9));
      drawLabel(ctx, `γ = ${number(gammaFrom(p))}`, now.x - u(12), now.y + u(14), {
        ...small, color: tokens.cyan, align: "right", plate: tokens.bg, scale: tokens.scale,
      });
    } else {
      ctx.beginPath();
      ctx.arc(now.x, now.y, u(5), 0, Math.PI * 2);
      ctx.fill();
      if (key === "excess" || key === "lost") drawFocusRing(ctx, now.x, now.y, u(11), tokens.cyan, tokens.scale);
    }

    for (const { at, text } of ys) drawLabel(ctx, text, gx - u(6), toY(at), { ...small, color: tokens.textLabel, align: "right" });
    for (const { at, text } of xs) drawLabel(ctx, text, toX(at), gy + gh + u(12), { ...small, color: tokens.textLabel, align: "center" });
    drawLabel(ctx, view === "excess" ? "γ − 1" : "γ", gx, gy - u(14), { ...small, color: tokens.textLabel });
    drawLabel(ctx, "v/c", gx + gw, gy + gh + u(29), { ...small, color: tokens.textLabel, align: "right" });

    // Values under the pointer
    const pt = hover.pointer;
    if (pt && pt.x >= gx && pt.x < toX(1) - u(2) && pt.y >= gy && pt.y <= gy + gh) {
      const beta = view === "excess" ? Math.pow(10, X0 + ((pt.x - gx) / gw) * (X1 - X0)) : (pt.x - gx) / gw;
      const q = beta / Math.sqrt(1 - beta * beta);
      const at = place(q);
      if (!at.above) {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(gx, at.y);
        ctx.lineTo(at.x, at.y);
        ctx.lineTo(at.x, gy + gh);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(at.x, at.y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(1.5);
        ctx.stroke();
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale };
        drawLabel(ctx, number(view === "excess" ? gammaExcess(q) : gammaFrom(q)), gx + u(4), at.y - u(10), { ...plate, color: tokens.cyan });
        drawLabel(ctx, number(beta), at.x, gy + gh - u(10), { ...plate, color: tokens.textBright, align: "center" });
      }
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
              { label: "γ", value: gammaExcess(p) < 1e-4 ? "1.0000" : gammaFrom(p).toPrecision(5) },
              { label: "γ − 1", value: number(gammaExcess(p)), color: "var(--color-cyan)", guideKey: "excess" },
              { label: "v²/2c²", value: number(gammaExcessLowSpeed(betaFrom(p))), guideKey: "lowSpeed" },
              { label: t("lost"), value: timeText(movingClockLoss(DAY_S, p)), guideKey: "lost" },
              { label: t("recorded"), value: timeText(movingClockReading(DAY_S, p)), guideKey: "recorded" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="cases"
            label={t("cases")}
            value={caseId}
            onChange={(id) => {
              setCaseId(id);
              setLogP(Math.log10(GAMMA_CASES.find((c) => c.id === id)!.p));
            }}
            options={GAMMA_CASES.map((c) => ({ id: c.id, label: t(`case.${c.id}`) }))}
          />
          <SceneSlider
            label="v"
            ariaLabel={t("speed")}
            guideKey="speed"
            value={logP}
            min={P_MIN}
            max={P_MAX}
            step={0.01}
            onChange={(value) => {
              setCaseId(null);
              setLogP(value);
            }}
            display={speedText(p)}
          />
          <ChoiceRow
            guideKey="view"
            label={t("view")}
            value={view}
            onChange={setView}
            options={[
              { id: "excess", label: t("viewExcess") },
              { id: "gamma", label: t("viewGamma") },
            ]}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
