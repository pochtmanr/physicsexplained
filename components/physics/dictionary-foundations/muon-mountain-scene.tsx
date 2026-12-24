"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControls, SceneReadout, SceneSlider, drawFocusRing, drawLabel, hexToRgba, useSceneHover, useScenePlayback,
} from "@/components/physics/_shared";
import { TermFigureCards, openCanvas, useTermFigure } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { TWO_PART_SIZE, twoParts } from "@/components/physics/dictionary-motion/picture-and-graph";
import { dot, drawCurve, drawFrame, drawProbe, line, makePlot } from "@/components/physics/term-plot-kit";
import { MOUNT_WASHINGTON, muonDescentTime, muonsLeft } from "@/lib/physics/relativity/foundation-term-figures";

const { height: HEIGHT, top: TOP, bottom: BOTTOM } = MOUNT_WASHINGTON;
const RUN = 6;
/** Dots in each column; each stands for about ten muons an hour. */
const DOTS = 56;

/** Muons counted on a mountain and at sea level (Frisch and Smith), with and without slowed clocks. */
export function MuonMountainScene() {
  const t = useTranslations("scenes.muonMountain");
  const figure = useTermFigure(TWO_PART_SIZE);
  const { containerRef, canvasRef, tokens, width, height, u } = figure;
  const [slowing, setSlowing] = useState<number>(MOUNT_WASHINGTON.gamma);
  const slowed = (drop: number) => muonsLeft(drop, slowing);
  const plain = (drop: number) => muonsLeft(drop, 1);

  const { picture, graph } = twoParts(width, height, tokens.scale, 0.5);
  const plot = makePlot({ ...graph, bottom: graph.bottom - u(14) }, [0, HEIGHT], [0, 600]);
  const sky = picture.top + u(34);
  const sea = picture.bottom - u(26);
  const mid = (picture.left + picture.right) / 2;
  const columns = [
    { left: picture.left + u(4), right: mid - u(8), rule: plain, color: tokens.amber, key: "plain", name: t("plain") },
    { left: mid + u(8), right: picture.right - u(4), rule: slowed, color: tokens.cyan, key: "slowed", name: t("slowed") },
  ];

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN,
    draw: (s) => {
      const pen = openCanvas(figure);
      if (!pen) return;
      const { ctx, bounds } = pen;
      const drop = Math.min(1, s / RUN) * HEIGHT;
      const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" as const };

      // ---- Two showers ----
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(2);
      line(ctx, picture.left, sea + u(5), picture.right, sea + u(5));
      drawLabel(ctx, t("seaLevel"), mid, sea + u(17), { ...small, align: "center" });
      for (const c of columns) {
        const on = activeKey === c.key;
        drawLabel(ctx, c.name, (c.left + c.right) / 2, picture.top + u(10), { ...small, color: c.color, align: "center" });
        for (let i = 0; i < DOTS; i++) {
          // Fixed, even spread of places; the i-th dot is gone once fewer than i + ½ are left.
          const x = c.left + ((i * 0.618034) % 1) * (c.right - c.left);
          const jitter = u(16) * ((i * 0.381966) % 1);
          const gone = c.rule(drop) / TOP < (i + 0.5) / DOTS;
          let at = drop;
          if (gone) {
            let [a, b] = [0, drop];
            for (let n = 0; n < 20; n++) {
              const m = (a + b) / 2;
              if (c.rule(m) / TOP < (i + 0.5) / DOTS) b = m;
              else a = m;
            }
            at = b;
          }
          const y = sky + (at / HEIGHT) * (sea - sky) - jitter;
          dot(ctx, x, y, u(gone ? 1.6 : on ? 3.4 : 2.6), gone ? hexToRgba(tokens.textDim, 0.4) : c.color);
        }
      }

      // ---- Count against the way down ----
      drawFrame(pen, plot, {
        xTicks: [0, 500, 1000, 1500],
        yTicks: [0, 200, 400, 600],
        xTitle: t("xTitle"),
        yTitle: t("yTitle"),
        direction: "inherit",
      });
      drawCurve(pen, plot, plain, { color: tokens.amber, width: u(activeKey === "plain" ? 3.2 : 2), dash: [u(6), u(4)] });
      drawCurve(pen, plot, slowed, { color: tokens.cyan, width: u(activeKey === "slowed" ? 3.2 : 2.2) });
      dot(ctx, plot.x(drop), plot.y(plain(drop)), u(4), tokens.amber);
      dot(ctx, plot.x(drop), plot.y(slowed(drop)), u(4), tokens.cyan);
      for (const [d, n] of [[0, TOP], [HEIGHT, BOTTOM]] as const) {
        const r = u(4.5);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.rect(plot.x(d) - r, plot.y(n) - r, 2 * r, 2 * r);
        ctx.fill();
        ctx.stroke();
        if (activeKey === "measured") drawFocusRing(ctx, plot.x(d), plot.y(n), u(10), tokens.textBright, tokens.scale);
      }
      if (pointer && plot.inside(pointer.x, pointer.y)) {
        const d = plot.xAt(pointer.x);
        const f = activeKey === "plain" ? plain : slowed;
        drawProbe(pen, plot, d, f(d), activeKey === "plain" ? tokens.amber : tokens.cyan, `${d.toFixed(0)} m`, f(d).toFixed(0));
      }
    },
  });
  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if ([[0, TOP], [HEIGHT, BOTTOM]].some(([d, n]) => Math.hypot(x - plot.x(d), y - plot.y(n)) < u(10))) return "measured";
    if (plot.inside(x, y)) {
      const d = plot.xAt(x);
      return Math.abs(y - plot.y(plain(d))) < Math.abs(y - plot.y(slowed(d))) ? "plain" : "slowed";
    }
    const c = columns.find((k) => x >= k.left && x <= k.right && y > picture.top && y < sea);
    return c ? c.key : null;
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <>
          <SceneControls playback={playback} scrub scrubKey="time" note={t("note", { time: (muonDescentTime() * 1e6).toFixed(1) })} noteKey="time" />
          <SceneReadout
            items={[
              { label: t("measured"), value: `${BOTTOM}`, guideKey: "measured" },
              { label: t("slowed"), value: slowed(HEIGHT).toFixed(0), color: "var(--color-cyan)", guideKey: "slowed" },
              { label: t("plain"), value: plain(HEIGHT).toFixed(0), color: "var(--color-amber)", guideKey: "plain" },
            ]}
          />
        </>
      }
    >
      <SceneSlider label={t("slowing")} guideKey="slowing" value={slowing} min={1} max={15} step={0.1} onChange={setSlowing} display={`× ${slowing.toFixed(1)}`} />
    </TermFigureCards>
  );
}
