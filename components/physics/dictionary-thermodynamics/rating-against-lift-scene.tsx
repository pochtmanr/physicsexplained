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
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawGraph, drawReading, makeGraph, trace } from "@/components/physics/engine-cycles/graph-kit";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { dot, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { BTU_PER_WH, ratingAtLift, type Purpose } from "@/lib/physics/thermodynamics/cooling-machines";

const LIFT_MIN = 5;
const LIFT_MAX = 100;
const Y = { min: 0.1, max: 100, log: true } as const;

/** Three machines of FIG.28: what they are for, warm side (°C), lift (K), share of the limit (%). */
const MACHINES = {
  freezer: { purpose: "cold", warm: 25, lift: 43, share: 32.4 },
  floor: { purpose: "warm", warm: 35, lift: 35, share: 32.5 },
  radiators: { purpose: "warm", warm: 55, lift: 55, share: 33 },
} as const satisfies Record<string, { purpose: Purpose; warm: number; lift: number; share: number }>;
type Machine = keyof typeof MACHINES;
const NAMES = Object.keys(MACHINES) as Machine[];

/**
 * Dictionary figure (coefficient of performance): the rating against the
 * temperature difference, as a limit and for a machine that reaches a share of it.
 */
export function RatingAgainstLiftScene() {
  const t = useTranslations("scenes.ratingAgainstLift");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.58,
    maxHeight: 400,
    minHeight: 300,
    initialWidth: 600,
    fullView: "fill",
  });
  const [s, setS] = useState<{ purpose: Purpose; warm: number; lift: number; share: number }>(MACHINES.freezer);
  const patch = (p: Partial<typeof s>) => setS((old) => ({ ...old, ...p }));
  const now = ratingAtLift(s.purpose, s.warm, s.lift, s.share / 100);
  const at = (lift: number) => ratingAtLift(s.purpose, s.warm, lift, s.share / 100);
  const fridge = ratingAtLift("cold", s.warm, s.lift, s.share / 100).real;

  const u = (n: number) => n * tokens.scale;
  const graph = makeGraph(
    { left: u(38), top: u(28), width: width - u(38) - u(14), height: height - u(28) - u(36) },
    { min: 0, max: LIFT_MAX },
    Y,
  );

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!graph.inside(x, y)) return null;
    const lift = Math.max(LIFT_MIN, graph.X(x));
    const r = at(lift);
    if (Math.abs(y - graph.y(r.real)) < u(9)) return "rating";
    if (Math.abs(y - graph.y(r.limit)) < u(9)) return "limit";
    if (Math.abs(y - graph.y(1)) < u(6)) return "one";
    if (Math.abs(x - graph.x(s.lift)) < u(8)) return "lift";
    return null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (...keys: string[]) => activeKey !== null && keys.includes(activeKey);
    drawGraph(ctx, tokens, graph, { x: [0, 20, 40, 60, 80, 100], y: [0.1, 1, 10, 100] }, { x: t("xAxis"), y: t(s.purpose === "cold" ? "yCold" : "yWarm") }, bounds);

    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("lift") ? 2.5 : 1.2);
    trace(ctx, graph, [[s.lift, Y.min], [s.lift, Y.max]]);
    ctx.stroke();
    ctx.strokeStyle = hexToRgba(tokens.textBright, on("one") ? 1 : 0.6);
    ctx.lineWidth = u(on("one") ? 3 : 1.4);
    ctx.setLineDash([u(3), u(4)]);
    trace(ctx, graph, [[0, 1], [LIFT_MAX, 1]]);
    ctx.stroke();

    const points = (key: "limit" | "real") =>
      Array.from({ length: 96 }, (_, i) => {
        const lift = LIFT_MIN + i;
        return [lift, at(lift)[key]] as const;
      });
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(on("limit") ? 3.2 : 2);
    ctx.setLineDash([u(8), u(5)]);
    trace(ctx, graph, points("limit"));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("rating", "share") ? 4 : 2.8);
    trace(ctx, graph, points("real"));
    ctx.stroke();
    dot(ctx, graph.x(s.lift), graph.y(now.limit), u(4.5), tokens.textBright);
    dot(ctx, graph.x(s.lift), graph.y(now.real), u(5.5), tokens.cyan);
    if (on("rating", "fromCold")) drawFocusRing(ctx, graph.x(s.lift), graph.y(now.real), u(12), tokens.cyan, tokens.scale);

    const label = { bounds, font: tokens.fontLabel, color: tokens.textBright, scale: tokens.scale, plate: tokens.bg, direction: "inherit" as const };
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    const right = graph.left + graph.width - u(2);
    placeLabel(ctx, t("limitName"), [{ x: right, y: graph.y(at(70).limit) - u(16), align: "right" }], label, taken);
    placeLabel(
      ctx,
      t("realName"),
      [
        { x: graph.left + u(4), y: graph.y(0.1) - u(13) },
        { x: right, y: graph.y(0.1) - u(13), align: "right" },
      ],
      { ...label, color: tokens.cyan },
      taken,
    );
    drawReading(ctx, tokens, graph, pointer, (d, r) => ({ x: `${d.toFixed(0)} K`, y: r.toFixed(r < 1 ? 2 : 1) }), bounds);
  });

  const digits = (v: number) => v.toFixed(v < 10 ? 2 : 1);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("rating"), value: digits(now.real), color: "var(--color-cyan)", guideKey: "rating" },
              { label: t("limit"), value: digits(now.limit), guideKey: "limit" },
              { label: t("fromCold"), value: `${digits(fridge)} kWh`, guideKey: "fromCold" },
              { label: t("toWarm"), value: `${digits(fridge + 1)} kWh`, guideKey: "toWarm" },
              { label: t("btu"), value: `${(fridge * BTU_PER_WH).toFixed(1)} BTU/Wh`, guideKey: "btu" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <OptionRow
            guideKey="machine"
            label={t("machine")}
            options={NAMES.map((k) => ({ key: k, label: t(k) }))}
            value={
              NAMES.find((k) => {
                const m = MACHINES[k];
                return m.purpose === s.purpose && m.warm === s.warm && m.lift === s.lift && m.share === s.share;
              }) ?? ("" as Machine)
            }
            onChange={(k) => setS(MACHINES[k])}
          />
          <OptionRow
            guideKey="purpose"
            label={t("purpose")}
            options={(["cold", "warm"] as const).map((k) => ({ key: k, label: t(k) }))}
            value={s.purpose}
            onChange={(purpose) => patch({ purpose })}
          />
          <SceneSlider label={t("lift")} guideKey="lift" value={s.lift} min={LIFT_MIN} max={LIFT_MAX} step={1} onChange={(lift) => patch({ lift })} display={`${s.lift} K`} />
          <SceneSlider label={t("warmSide")} guideKey="warmSide" value={s.warm} min={15} max={65} step={1} onChange={(warm) => patch({ warm })} display={`${s.warm} °C`} />
          <SceneSlider label={t("share")} guideKey="share" value={s.share} min={10} max={100} step={0.1} onChange={(share) => patch({ share })} display={`${s.share.toFixed(1)} %`} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
