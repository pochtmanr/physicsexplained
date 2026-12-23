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
  drawFocusRing,
  drawLabel,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  RATE_DATA,
  arrheniusSlope,
  fitArrhenius,
  lineThroughData,
  lnRate,
  speedUp,
  worstFactor,
  type ReactionId,
} from "@/lib/physics/thermodynamics/arrhenius";

const ZERO_C = 273.15;

/** Axis ranges and ticks for each reaction, in both sets of axes. */
const VIEWS: Record<
  ReactionId,
  {
    /** 1000/T (1/K) and ln k. */
    straight: { x: [number, number]; xTicks: number[]; y: [number, number]; yTicks: number[]; celsius: number[] };
    /** T (°C) and k in `unit`. */
    curve: { x: [number, number]; xTicks: number[]; y: [number, number]; yTicks: number[]; unit: number; title: string };
    rateUnit: string;
  }
> = {
  hydrogenIodide: {
    straight: {
      x: [1.22, 1.88],
      xTicks: [1.3, 1.4, 1.5, 1.6, 1.7, 1.8],
      y: [-18, 0],
      yTicks: [-15, -10, -5, 0],
      celsius: [300, 350, 400, 500],
    },
    curve: {
      x: [270, 520],
      xTicks: [300, 350, 400, 450, 500],
      y: [0, 4.5],
      yTicks: [0, 1, 2, 3, 4],
      unit: 1e-2,
      title: "k (10⁻² L/(mol·s))",
    },
    rateUnit: "L/(mol·s)",
  },
  nitrogenPentoxide: {
    straight: {
      x: [2.88, 3.74],
      xTicks: [3, 3.2, 3.4, 3.6],
      y: [-17, -3],
      yTicks: [-15, -10, -5],
      celsius: [0, 20, 40, 60],
    },
    curve: {
      x: [-5, 70],
      xTicks: [0, 20, 40, 60],
      y: [0, 5.5],
      yTicks: [0, 1, 2, 3, 4, 5],
      unit: 1e-3,
      title: "k (10⁻³ 1/s)",
    },
    rateUnit: "1/s",
  },
};

const REACTIONS = Object.keys(VIEWS) as ReactionId[];
const bestBarrier = (id: ReactionId) => Math.round(fitArrhenius(RATE_DATA[id]).Ea / 1000);

const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** "9 × 10¹⁰", from the natural logarithm of the value. */
function scientific(ln: number): string {
  const log = ln / Math.LN10;
  let exponent = Math.floor(log);
  let digit = Math.round(10 ** (log - exponent));
  if (digit === 10) {
    digit = 1;
    exponent += 1;
  }
  const power = [...String(Math.abs(exponent))].map((d) => SUPERSCRIPT[Number(d)]).join("");
  return `${digit} × 10${exponent < 0 ? "⁻" : ""}${power}`;
}
const minus = (s: string) => s.replace("-", "−");

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Measured rate constants of a reaction as ln k against 1/T, with a line the
 * reader turns by choosing the activation energy. It turns about the centre of
 * the points, and only one slope passes through them all. The other axes show
 * the same numbers as the steep curve of k against T.
 */
export function ArrheniusPlotScene() {
  const t = useTranslations("scenes.arrheniusPlot");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 430,
    minHeight: 310,
    initialWidth: 640,
    fullView: "fill",
  });
  const [reaction, setReaction] = useState<ReactionId>("hydrogenIodide");
  const [barrier, setBarrier] = useState(() => bestBarrier("hydrogenIodide"));
  const [straight, setStraight] = useState(true);

  const points = RATE_DATA[reaction];
  const view = VIEWS[reaction];
  const axes = straight ? view.straight : view.curve;
  const Ea = barrier * 1000;
  const line = lineThroughData(points, Ea);
  const miss = worstFactor(points, line);
  const best = bestBarrier(reaction);
  const middle = 1 / (points.reduce((s, p) => s + 1 / p.T, 0) / points.length);

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const plot = { left: u(40), right: width - u(16), top: u(48), bottom: height - u(42) };
  const toX = (x: number) =>
    plot.left + ((x - axes.x[0]) / (axes.x[1] - axes.x[0])) * (plot.right - plot.left);
  const toY = (y: number) =>
    plot.bottom - ((y - axes.y[0]) / (axes.y[1] - axes.y[0])) * (plot.bottom - plot.top);
  const xOf = (T: number) => (straight ? 1000 / T : T - ZERO_C);
  const yOf = (lnK: number) => (straight ? lnK : Math.exp(lnK) / view.curve.unit);
  /** Temperature (K) under a canvas position. */
  const tempAt = (px: number) => {
    const x = axes.x[0] + ((px - plot.left) / (plot.right - plot.left)) * (axes.x[1] - axes.x[0]);
    return straight ? 1000 / x : x + ZERO_C;
  };
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(x, y)) return null;
    if (points.some((p) => Math.hypot(x - toX(xOf(p.T)), y - toY(yOf(Math.log(p.k)))) < u(9))) return "miss";
    return Math.abs(y - toY(yOf(lnRate(line, tempAt(x))))) < u(10) ? "slope" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const name = { bounds, color: tokens.textDim, font: tokens.fontLabel } as const;
    const stroke = (ax: number, ay: number, bx: number, by: number) => {
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    // ---- Axes ----
    ctx.lineWidth = 1;
    for (const y of axes.yTicks) {
      ctx.strokeStyle = tokens.grid;
      stroke(plot.left, toY(y), plot.right, toY(y));
      drawLabel(ctx, minus(String(y)), plot.left - u(6), toY(y), { ...small, align: "right" });
    }
    ctx.strokeStyle = tokens.axes;
    stroke(plot.left, plot.top, plot.left, plot.bottom);
    stroke(plot.left, plot.bottom, plot.right, plot.bottom);
    for (const x of axes.xTicks) {
      stroke(toX(x), plot.bottom, toX(x), plot.bottom + u(4));
      drawLabel(ctx, straight ? x.toFixed(1) : String(x), toX(x), plot.bottom + u(13), {
        ...small,
        align: "center",
      });
    }
    drawLabel(ctx, straight ? "1000/T (1/K)" : "T (°C)", (plot.left + plot.right) / 2, plot.bottom + u(31), {
      ...name,
      align: "center",
    });
    drawLabel(ctx, straight ? "ln k" : view.curve.title, u(6), u(13), name);
    if (straight) {
      // The same axis read as a temperature, along the top edge.
      stroke(plot.left, plot.top, plot.right, plot.top);
      for (const c of view.straight.celsius) {
        const x = toX(1000 / (c + ZERO_C));
        stroke(x, plot.top - u(4), x, plot.top);
        drawLabel(ctx, String(c), x, plot.top - u(12), { ...small, align: "center" });
      }
      drawLabel(ctx, "T (°C)", plot.right, u(13), { ...name, align: "right" });
    }

    // ---- The line, and how far each point is from it ----
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    const lineOn = activeKey === "slope" || activeKey === "barrier" || activeKey === "factorA";
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(lineOn ? 3 : 2);
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const px = plot.left + (i / 160) * (plot.right - plot.left);
      const py = toY(yOf(lnRate(line, tempAt(px))));
      // Far above the plot: keep the path finite.
      const y = Math.max(py, -height);
      if (i === 0) ctx.moveTo(px, y);
      else ctx.lineTo(px, y);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "miss" ? 2.5 : 1.5);
    for (const p of points) {
      const x = toX(xOf(p.T));
      stroke(x, toY(yOf(Math.log(p.k))), x, Math.max(-height, toY(yOf(lnRate(line, p.T)))));
    }
    ctx.restore();
    for (const p of points) {
      const x = toX(xOf(p.T));
      const y = toY(yOf(Math.log(p.k)));
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(x, y, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      if (activeKey === "miss" || activeKey === "reaction") {
        drawFocusRing(ctx, x, y, u(9), tokens.amber, tokens.scale);
      }
    }

    // ---- Measurement at the pointer ----
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const T = tempAt(pointer.x);
      const value = yOf(lnRate(line, T));
      const y = toY(value);
      if (y >= plot.top && y <= plot.bottom) {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        stroke(plot.left, y, pointer.x, y);
        stroke(pointer.x, y, pointer.x, plot.bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
        drawLabel(ctx, minus(value.toFixed(1)), plot.left - u(2), y, {
          ...plate,
          color: tokens.cyan,
          align: "right",
        });
        drawLabel(ctx, straight ? (1000 / T).toFixed(2) : `${(T - ZERO_C).toFixed(0)} °C`, pointer.x, plot.bottom + u(13), {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
        if (straight) {
          drawLabel(ctx, `${(T - ZERO_C).toFixed(0)} °C`, pointer.x, plot.top - u(12), {
            ...plate,
            color: tokens.textBright,
            align: "center",
          });
        }
      }
    }
  });

  const choose = (id: ReactionId) => {
    setReaction(id);
    setBarrier(bestBarrier(id));
  };

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t(straight ? "ariaStraight" : "ariaCurve")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              {
                label: t("slope"),
                value: `${minus(arrheniusSlope(Ea).toFixed(0))} K`,
                color: "var(--color-cyan)",
                guideKey: "slope",
              },
              { label: "A", value: `${scientific(line.lnA)} ${view.rateUnit}`, guideKey: "factorA" },
              {
                label: t("miss"),
                value: `×${miss < 10 ? miss.toFixed(2) : miss.toFixed(0)}`,
                color: "var(--color-magenta)",
                guideKey: "miss",
              },
              {
                label: t("ten", { celsius: (middle - ZERO_C).toFixed(0) }),
                value: `×${speedUp(Ea, middle, middle + 10).toFixed(2)}`,
                guideKey: "ten",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("barrier")}
            guideKey="barrier"
            value={barrier}
            min={20}
            max={300}
            step={1}
            onChange={setBarrier}
            display={`${barrier} kJ/mol`}
          />
          <LinkedRow guideKey="reaction">
            {REACTIONS.map((id) => (
              <Button key={id} active={reaction === id} aria-pressed={reaction === id} onClick={() => choose(id)}>
                {t(`reactions.${id}`)}
              </Button>
            ))}
            <Button active={barrier === best} aria-pressed={barrier === best} onClick={() => setBarrier(best)}>
              {t("best")}
            </Button>
          </LinkedRow>
          <LinkedRow guideKey="axes">
            <span className="text-sm text-[var(--color-fg-2)]">{t("axes")}</span>
            <Button active={straight} aria-pressed={straight} onClick={() => setStraight(true)}>
              <span dir="ltr">ln k, 1/T</span>
            </Button>
            <Button active={!straight} aria-pressed={!straight} onClick={() => setStraight(false)}>
              <span dir="ltr">k, T</span>
            </Button>
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
