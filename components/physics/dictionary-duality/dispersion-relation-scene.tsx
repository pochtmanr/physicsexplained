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
  drawFocusRing,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { ChoiceRow } from "@/components/physics/wave-packets-and-group-velocity/choice-row";
import { formatLength, scientific } from "@/components/physics/wave-packets-and-group-velocity/format";
import { WAVE_KINDS, speedsAt, type WaveKind } from "@/lib/physics/quantum/dispersion-figures";

const KINDS: readonly WaveKind[] = ["light", "water", "electron"];
const START: Record<WaveKind, number> = {
  light: WAVE_KINDS.light.start,
  water: WAVE_KINDS.water.start,
  electron: WAVE_KINDS.electron.start,
};
const speed = (v: number) => (v >= 1e4 ? `${scientific(v, 2)} m/s` : `${v.toFixed(1)} m/s`);

/** ω against k for three waves; the chord's slope is the crest speed, the tangent's the group speed. Static. */
export function DispersionRelationScene() {
  const t = useTranslations("scenes.dispersionRelation");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 420,
    minHeight: 320,
    initialWidth: 600,
    fullView: "fill",
  });
  const [kind, setKind] = useState<WaveKind>("water");
  /** Position of the point on each curve, in units of that curve's k axis. */
  const [points, setPoints] = useState(START);

  const spec = WAVE_KINDS[kind];
  const k = points[kind];
  const at = speedsAt(spec.omega, k * spec.kScale);
  const omegaOf = (kAxis: number) => spec.omega(kAxis * spec.kScale) / spec.omegaScale;
  const omega = at.omega / spec.omegaScale;
  // Slopes in axis units, for drawing.
  const chord = omega / k;
  const tangent = (at.group * spec.kScale) / spec.omegaScale;
  const chordAt = (x: number) => chord * x;
  const tangentAt = (x: number) => omega + tangent * (x - k);

  const u = (n: number) => n * tokens.scale;
  const graph = { x: u(40), y: u(26), w: width - u(40 + 16), h: height - u(26 + 40) };
  const kPx = (x: number) => graph.x + (x / spec.kMax) * graph.w;
  const wPx = (w: number) => graph.y + graph.h - (w / spec.omegaMax) * graph.h;
  const kAt = (px: number) => ((px - graph.x) / graph.w) * spec.kMax;
  const inGraph = (x: number, y: number) => x >= graph.x && x <= graph.x + graph.w && y >= graph.y && y <= graph.y + graph.h;

  const hover = useSceneHover(canvasRef, (px, py) => {
    if (!inGraph(px, py)) return null;
    if (Math.hypot(px - kPx(k), py - wPx(omega)) < u(10)) return "point";
    const x = kAt(px);
    const dCurve = Math.abs(py - wPx(omegaOf(x)));
    const dChord = Math.abs(py - wPx(chordAt(x)));
    const dTangent = Math.abs(py - wPx(tangentAt(x)));
    const nearest = Math.min(dCurve, dChord, dTangent);
    if (nearest > u(9)) return null;
    if (nearest === dCurve) return "kind";
    return nearest === dChord ? "phaseSpeed" : "groupSpeed";
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, scale: tokens.scale };
    const onPhase = key === "phaseSpeed" || key === "ratio";
    const onGroup = key === "groupSpeed" || key === "ratio";

    // ── Grid and axes.
    const kTicks = niceTicks(0, spec.kMax, graph.w > u(420) ? 8 : 4);
    const wTicks = niceTicks(0, spec.omegaMax, 5);
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const x of kTicks.ticks) {
      ctx.moveTo(kPx(x), graph.y);
      ctx.lineTo(kPx(x), graph.y + graph.h);
    }
    for (const w of wTicks.ticks) {
      ctx.moveTo(graph.x, wPx(w));
      ctx.lineTo(graph.x + graph.w, wPx(w));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.strokeRect(graph.x, graph.y, graph.w, graph.h);

    ctx.save();
    ctx.beginPath();
    ctx.rect(graph.x, graph.y, graph.w, graph.h);
    ctx.clip();

    // ── From the point down and across to its values.
    ctx.strokeStyle = tokens.axes;
    ctx.setLineDash([u(2), u(3)]);
    ctx.lineWidth = key === "point" || key === "wavelength" ? u(1.6) : 1;
    ctx.beginPath();
    ctx.moveTo(kPx(k), graph.y + graph.h);
    ctx.lineTo(kPx(k), wPx(omega));
    ctx.lineTo(graph.x, wPx(omega));
    ctx.stroke();
    ctx.setLineDash([]);

    // ── The relation itself.
    const quiet = onPhase || onGroup;
    ctx.strokeStyle = quiet ? hexToRgba(tokens.cyan, 0.45) : tokens.cyan;
    ctx.lineWidth = u(key === "kind" ? 3 : 2.2);
    ctx.beginPath();
    for (let px = 0; px <= graph.w; px++) {
      const y = wPx(omegaOf(kAt(graph.x + px)));
      if (px === 0) ctx.moveTo(graph.x, y);
      else ctx.lineTo(graph.x + px, y);
    }
    ctx.stroke();

    // ── Tangent solid, chord dashed on top: for light they are one line.
    const straight = (value: (x: number) => number) => {
      ctx.beginPath();
      ctx.moveTo(kPx(0), wPx(value(0)));
      ctx.lineTo(kPx(spec.kMax), wPx(value(spec.kMax)));
      ctx.stroke();
    };
    ctx.strokeStyle = onPhase && !onGroup ? hexToRgba(tokens.amber, 0.35) : tokens.amber;
    ctx.lineWidth = u(onGroup ? 3 : 2);
    straight(tangentAt);
    ctx.strokeStyle = onGroup && !onPhase ? hexToRgba(tokens.magenta, 0.35) : tokens.magenta;
    ctx.lineWidth = u(onPhase ? 3 : 2);
    ctx.setLineDash([u(7), u(5)]);
    straight(chordAt);
    ctx.setLineDash([]);

    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(kPx(k), wPx(omega), u(5), 0, Math.PI * 2);
    ctx.fill();
    if (key === "point") drawFocusRing(ctx, kPx(k), wPx(omega), u(11), tokens.textBright, tokens.scale);
    ctx.restore();

    // ── Key to the two lines, in the corner no line can enter: under a curve
    // that bends down, over one that bends up.
    const legendX = kind === "water" ? graph.x + graph.w * 0.4 : graph.x + u(10);
    const legendY = kind === "water" ? graph.y + graph.h - u(34) : graph.y + u(14);
    const sample = (y: number, color: string, dashed: boolean, text: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2);
      if (dashed) ctx.setLineDash([u(7), u(5)]);
      ctx.beginPath();
      ctx.moveTo(legendX, y);
      ctx.lineTo(legendX + u(19), y);
      ctx.stroke();
      ctx.setLineDash([]);
      drawLabel(ctx, text, legendX + u(25), y, { ...small, color, plate: tokens.bg });
    };
    sample(legendY, tokens.magenta, true, `ω/k  ${t("crests")}`);
    sample(legendY + u(18), tokens.amber, false, `dω/dk  ${t("group")}`);

    // ── Axis names and numbers.
    drawLabel(ctx, t(kind === "water" ? "omegaAxis" : "omegaAxisLarge"), u(12), u(12), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
    drawLabel(ctx, t("kAxis", { unit: spec.kUnit }), graph.x + graph.w, height - u(9), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      align: "right",
      direction: "inherit",
    });
    for (const x of kTicks.ticks)
      drawLabel(ctx, formatTick(x, kTicks.step), kPx(x), graph.y + graph.h + u(11), { ...small, color: tokens.textLabel, align: "center" });
    for (const w of wTicks.ticks)
      drawLabel(ctx, formatTick(w, wTicks.step), graph.x - u(6), wPx(w), { ...small, color: tokens.textLabel, align: "right" });

    // ── Measurement guidelines on the curve.
    const p = hover.pointer;
    if (p && inGraph(p.x, p.y)) {
      const x = kAt(p.x);
      const w = omegaOf(x);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(graph.x, wPx(w));
      ctx.lineTo(p.x, wPx(w));
      ctx.lineTo(p.x, graph.y + graph.h);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(p.x, wPx(w), u(5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, `ω = ${w.toFixed(2)}`, graph.x + u(4), wPx(w) - u(10), { ...small, color: tokens.cyan, plate: tokens.bg1 });
      drawLabel(ctx, `k = ${x.toFixed(kind === "water" ? 3 : 1)}`, p.x, graph.y + graph.h - u(10), {
        ...small,
        color: tokens.textBright,
        align: "center",
        plate: tokens.bg1,
      });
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
              { label: "λ", value: formatLength(at.wavelength), guideKey: "wavelength" },
              { label: t("phaseSpeed"), value: speed(at.phase), color: "var(--color-magenta)", guideKey: "phaseSpeed" },
              { label: t("groupSpeed"), value: speed(at.group), color: "var(--color-amber)", guideKey: "groupSpeed" },
              { label: t("ratio"), value: (at.group / at.phase).toFixed(2), guideKey: "ratio" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow guideKey="kind" value={kind} onChange={setKind} options={KINDS.map((id) => ({ id, label: t(id) }))} />
          <SceneSlider
            label={t("point")}
            guideKey="point"
            value={k}
            min={spec.kMax / 10}
            max={spec.kMax}
            step={spec.kMax / 200}
            onChange={(next) => setPoints((prev) => ({ ...prev, [kind]: next }))}
            display={`${k.toFixed(kind === "water" ? 3 : 1)} ${spec.kUnit}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
