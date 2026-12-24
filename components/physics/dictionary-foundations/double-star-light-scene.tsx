"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, useSceneHover } from "@/components/physics/_shared";
import { Choices, TermFigureCards, strokePath, useDrawing, useTermFigure } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { drawFrame, line, makePlot } from "@/components/physics/term-plot-kit";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { starArrival, starFold, starImages, starRadialSpeed } from "@/lib/physics/relativity/foundation-term-figures";

/** The star of the figure: orbital speed in km/s and period in days. */
const SPEED = 100;
const PERIOD = 10;
const DAYS = 20;

/** The speed of a circling star against the arrival of its light, if light took on the speed of the star and as it is. */
export function DoubleStarLightScene() {
  const t = useTranslations("scenes.doubleStarLight");
  const figure = useTermFigure({ ratio: 0.52, maxHeight: 360, minHeight: 280 });
  const { canvasRef, tokens, width, height, u } = figure;
  const [adds, setAdds] = useState<"no" | "yes">("yes");
  const [distance, setDistance] = useState(100);
  const fold = starFold(adds === "yes" ? 1 : 0, (SPEED * 1000) / SPEED_OF_LIGHT, distance, PERIOD);
  const images = starImages(fold);
  const plot = makePlot({ left: u(50), right: width - u(22), top: u(30), bottom: height - u(42) }, [0, DAYS], [-120, 120]);

  const points = (f: number) => {
    const from = -Math.ceil(f) - 1;
    const to = DAYS / PERIOD + Math.ceil(f) + 1;
    const n = (to - from) * 90;
    return Array.from({ length: n + 1 }, (_, i) => {
      const phase = from + ((to - from) * i) / n;
      return { x: plot.x(starArrival(phase, f) * PERIOD), y: plot.y(SPEED * starRadialSpeed(phase)) };
    });
  };
  const seen = points(fold);
  const steady = points(0);
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (!plot.inside(x, y)) return null;
    const near = (ps: { x: number; y: number }[]) => ps.some((p) => Math.hypot(p.x - x, p.y - y) < u(9));
    if (near(seen)) return "seen";
    return near(steady) ? "steady" : "images";
  });

  useDrawing(figure, (pen) => {
    const { ctx } = pen;
    drawFrame(pen, plot, {
      xTicks: [0, 5, 10, 15, 20],
      yTicks: [-100, 0, 100],
      xTitle: t("xTitle"),
      yTitle: t("yTitle"),
      direction: "inherit",
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "steady" ? 3 : 1.5);
    ctx.setLineDash([u(5), u(4)]);
    strokePath(ctx, steady);
    ctx.setLineDash([]);
    ctx.strokeStyle = adds === "yes" ? tokens.amber : tokens.cyan;
    ctx.lineWidth = u(activeKey === "seen" || activeKey === "delay" ? 3.2 : 2.2);
    strokePath(ctx, seen);
    if (pointer && plot.inside(pointer.x, pointer.y)) {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line(ctx, pointer.x, plot.top, pointer.x, plot.bottom);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.textBright;
      for (let i = 1; i < seen.length; i++) {
        const [a, b] = [seen[i - 1], seen[i]];
        if ((a.x - pointer.x) * (b.x - pointer.x) >= 0) continue;
        ctx.beginPath();
        ctx.arc(pointer.x, a.y + ((b.y - a.y) * (pointer.x - a.x)) / (b.x - a.x), u(4), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("delay"), value: `${(2 * fold * PERIOD).toFixed(1)} ${t("days")}`, guideKey: "delay" },
            { label: t("images"), value: `${images}`, guideKey: "images" },
          ]}
        />
      }
    >
      <Choices
        guideKey="rule"
        label={t("rule")}
        value={adds}
        onChange={setAdds}
        options={[{ value: "yes", label: t("adds") }, { value: "no", label: t("constant") }]}
      />
      <SceneSlider
        label={t("distance")}
        guideKey="distance"
        value={distance}
        min={0}
        max={200}
        step={5}
        onChange={setDistance}
        display={`${distance} ${t("lightYears")}`}
      />
    </TermFigureCards>
  );
}
