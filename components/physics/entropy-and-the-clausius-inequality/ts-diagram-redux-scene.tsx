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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { drawHead } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { STANDARD_ENGINE, tsCycle, type TsCycleKind, type TsPoint } from "@/lib/physics/thermodynamics/entropy-figures";
import { joules } from "./entropy-kit";

const KINDS: readonly TsCycleKind[] = ["carnot", "otto", "diesel"];
const T_MAX = 1000;
/** Entropy drawn before the loop begins, and the whole width of the axis, J/K. */
const S_BEFORE = 0.4;
const S_WIDTH = 3.1;
/** 1000 J at 600 K. The slider shows it as 1.67. */
const SPAN = STANDARD_ENGINE.heat / STANDARD_ENGINE.tHot;
const exactSpan = (v: number) => (Math.abs(v - SPAN) < 0.006 ? SPAN : v);

/**
 * FIG.12b — a cycle drawn as temperature against entropy. Heat is the area
 * under a leg, work the area of the loop. Three cycles share one hottest
 * temperature, one coldest temperature and one span of entropy.
 */
export function TsDiagramReduxScene() {
  const t = useTranslations("scenes.tsCycles");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 290,
    fullView: "fill",
  });
  const [kind, setKind] = useState<TsCycleKind>("carnot");
  const [tHot, setHot] = useState<number>(STANDARD_ENGINE.tHot);
  const [tCold, setCold] = useState<number>(STANDARD_ENGINE.tCold);
  const [span, setSpan] = useState(SPAN);
  const cycle = tsCycle(kind, tHot, tCold, span);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(40), right: width - u(12), top: u(26), bottom: height - u(26) };
  const X = (s: number) => plot.left + ((s + S_BEFORE) / S_WIDTH) * (plot.right - plot.left);
  const Y = (T: number) => plot.bottom - (T / T_MAX) * (plot.bottom - plot.top);
  const loop = [...cycle.heating, ...cycle.cooling];
  const middle = (leg: TsPoint[]) => (leg.length === 2 ? leg[0].t : leg[Math.floor(leg.length / 2)].t);
  const topMid = middle(cycle.heating);
  const lowMid = middle(cycle.cooling);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x < plot.left || x > plot.right || y < plot.top || y > plot.bottom) return null;
    if (Math.abs(y - Y(tHot)) < u(6)) return "tHot";
    if (Math.abs(y - Y(tCold)) < u(6)) return "tCold";
    if (x > X(0) && x < X(span)) {
      if (y > Y(lowMid)) return "heatOut";
      if (y > Y(topMid)) return "work";
    }
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };
    const trace = (points: readonly TsPoint[]) => {
      ctx.beginPath();
      points.forEach((p, i) => (i === 0 ? ctx.moveTo(X(p.s), Y(p.t)) : ctx.lineTo(X(p.s), Y(p.t))));
    };

    // ---- Grid and axes ----
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    for (let T = 200; T <= T_MAX; T += 200) line(plot.left, Y(T), plot.right, Y(T));
    ctx.strokeStyle = tokens.gridHeavy;
    line(plot.left, plot.top, plot.left, plot.bottom);
    line(plot.left, plot.bottom, plot.right, plot.bottom);
    for (let T = 0; T <= T_MAX; T += 200) {
      drawLabel(ctx, String(T), plot.left - u(6), Y(T), { ...small, align: "right" });
    }
    drawLabel(ctx, "T (K)", plot.left, u(11), small);
    const name = drawLabel(ctx, "S (J/K)", plot.right, plot.bottom + u(13), { ...small, align: "right" });
    for (const s of [0, 1, 2]) {
      ctx.strokeStyle = tokens.gridHeavy;
      line(X(s), plot.bottom, X(s), plot.bottom + u(4));
      if (X(s) + u(8) < name.x) drawLabel(ctx, String(s), X(s), plot.bottom + u(13), { ...small, align: "center" });
    }

    // ---- Heat given off: the hatched area under the lower leg ----
    ctx.save();
    trace(cycle.cooling);
    ctx.lineTo(X(0), Y(0));
    ctx.lineTo(X(span), Y(0));
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.blue, activeKey === "heatOut" || activeKey === "heatIn" ? 0.3 : 0.08);
    ctx.fill();
    ctx.clip();
    ctx.strokeStyle = hexToRgba(tokens.blue, 0.5);
    ctx.lineWidth = u(1);
    const w = X(span) - X(0);
    const h = Y(0) - Y(tHot);
    for (let d = 0; d < w + h; d += u(9)) line(X(0) + d, Y(0), X(0) + d - h, Y(0) - h);
    ctx.restore();

    // ---- The Carnot rectangle with the same limits, for comparison ----
    ctx.setLineDash([u(5), u(4)]);
    ctx.lineWidth = u(activeKey === "tHot" ? 2 : 1);
    ctx.strokeStyle = tokens.red;
    line(plot.left, Y(tHot), plot.right, Y(tHot));
    ctx.lineWidth = u(activeKey === "tCold" ? 2 : 1);
    ctx.strokeStyle = tokens.blue;
    line(plot.left, Y(tCold), plot.right, Y(tCold));
    if (kind !== "carnot") {
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(activeKey === "limit" ? 2.5 : 1);
      ctx.strokeRect(X(0), Y(tHot), w, Y(tCold) - Y(tHot));
    }
    ctx.setLineDash([]);

    // ---- The loop ----
    trace(loop);
    ctx.closePath();
    ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "work" || activeKey === "heatIn" || activeKey === "efficiency" ? 0.45 : 0.22);
    ctx.fill();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(2.5);
    ctx.lineJoin = "round";
    ctx.stroke();
    const [one, two, three, four] = cycle.corners;
    const head = (ax: number, ay: number, bx: number, by: number, x: number, y: number) =>
      drawHead(ctx, x, y, Math.atan2(by - ay, bx - ax), u(10), tokens.amber);
    if (Y(one.t) - Y(two.t) > u(18)) head(0, Y(one.t), 0, Y(two.t), X(0), (Y(one.t) + Y(two.t)) / 2);
    if (Y(four.t) - Y(three.t) > u(18)) head(0, Y(three.t), 0, Y(four.t), X(span), (Y(three.t) + Y(four.t)) / 2);
    const slope = (leg: TsPoint[]) => {
      const i = leg.length === 2 ? 0 : Math.floor(leg.length / 2) - 1;
      return [X(leg[i].s), Y(leg[i].t), X(leg[i + 1].s), Y(leg[i + 1].t)] as const;
    };
    head(...slope(cycle.heating), X(span / 2), Y(topMid));
    head(...slope(cycle.cooling), X(span / 2), Y(lowMid));

    // ---- Names of the areas: inside when there is room, beside the loop otherwise ----
    const area = (text: string, T: number, thick: number) => {
      if (thick < u(26)) return;
      ctx.font = tokens.fontHudSmall;
      const fits = ctx.measureText(text).width + u(14) < w;
      drawLabel(ctx, text, fits ? X(span / 2) : X(span) + u(8), Y(T), {
        ...small,
        color: tokens.textBright,
        align: fits ? "center" : "left",
        direction: "inherit",
        plate: tokens.bg,
        scale: tokens.scale,
      });
    };
    area(`${t("work")}: ${joules(cycle.work)}`, (topMid + lowMid) / 2, Y(lowMid) - Y(topMid));
    area(`${t("heatOut")}: ${joules(cycle.heatOut)}`, lowMid / 2, Y(0) - Y(lowMid));
    const plate = { ...small, align: "right", plate: tokens.bg, scale: tokens.scale } as const;
    drawLabel(ctx, `${tHot} K`, plot.right, Y(tHot) - u(11), { ...plate, color: tokens.red });
    drawLabel(ctx, `${tCold} K`, plot.right, Y(tCold) + u(11), { ...plate, color: tokens.blue });

    if (pointer && pointer.x > plot.left && pointer.x < plot.right && pointer.y > plot.top && pointer.y < plot.bottom) {
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(plot.left, pointer.y, pointer.x, pointer.y);
      line(pointer.x, pointer.y, pointer.x, plot.bottom);
      ctx.setLineDash([]);
      const T = ((plot.bottom - pointer.y) / (plot.bottom - plot.top)) * T_MAX;
      const S = ((pointer.x - plot.left) / (plot.right - plot.left)) * S_WIDTH - S_BEFORE;
      const read = { ...small, color: tokens.textBright, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, `${T.toFixed(0)} K`, plot.left + u(3), pointer.y - u(10), read);
      drawLabel(ctx, `${S.toFixed(2).replace("-", "−")} J/K`, pointer.x, plot.bottom - u(10), { ...read, align: "center" });
    }
  });

  const { props: cycleLink } = useFigureLinkTarget("cycle", "scene");
  const percent = (v: number) => `${(v * 100).toFixed(1)} %`;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("heatInLabel"), value: joules(cycle.heatIn), guideKey: "heatIn" },
              { label: t("heatOutLabel"), value: joules(cycle.heatOut), color: "var(--color-blue)", guideKey: "heatOut" },
              { label: t("workLabel"), value: joules(cycle.work), color: "var(--color-amber)", guideKey: "work" },
              { label: t("efficiency"), value: percent(cycle.efficiency), guideKey: "efficiency" },
              { label: t("limit"), value: percent(1 - tCold / tHot), guideKey: "limit" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="figure-link flex flex-wrap items-center gap-2" {...cycleLink}>
            {KINDS.map((k) => (
              <Button key={k} active={kind === k} aria-pressed={kind === k} onClick={() => setKind(k)}>
                {t(k)}
              </Button>
            ))}
          </div>
          <SceneSlider
            label={t("tHot")}
            guideKey="tHot"
            value={tHot}
            min={500}
            max={900}
            step={10}
            onChange={setHot}
            display={`${tHot} K`}
          />
          <SceneSlider
            label={t("tCold")}
            guideKey="tCold"
            value={tCold}
            min={250}
            max={340}
            step={10}
            onChange={setCold}
            display={`${tCold} K`}
          />
          <SceneSlider
            label={t("span")}
            guideKey="span"
            value={span}
            min={0.5}
            max={2.3}
            step={0.01}
            onChange={(v) => setSpan(exactSpan(v))}
            display={`${span.toFixed(2)} J/K`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
