"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawChargeGlyph, drawFocusRing, drawLabel, hexToRgba,
  syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  GuideRow, SceneFrame, drawPlot, inside, makePlot, probe,
} from "@/components/physics/dictionary-motion/friction-drag-kit";
import { formatSi } from "@/lib/physics/format-si";
import {
  axisImages, conductorPotential, forceFromImages, imagePotential, type ImageConductor,
} from "@/lib/physics/induced-on-sphere";

const Q = 1e-9;
const RADIUS = 0.5;
const KINDS: readonly ImageConductor[] = ["plane", "groundedBall", "insulatedBall"];
const X_RANGE: readonly [number, number] = [-1.4, 1.4];
const V_RANGE: readonly [number, number] = [-40, 60];

/**
 * Potential along the line through a charge and its images. Outside the metal
 * the calculation with images gives the real potential (solid). Inside, the
 * real potential is constant (solid) and the images' own is dashed. Static.
 */
export function ImagePotentialScene() {
  const t = useTranslations("scenes.imagePotential");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72, maxHeight: 460, minHeight: 380, initialWidth: 640, fullView: "fill",
  });
  const [kind, setKind] = useState<ImageConductor>("plane");
  const [d, setD] = useState(0.7);

  const images = axisImages(kind, Q, d, RADIUS);
  const metal = conductorPotential(kind, Q, d, RADIUS);
  const force = forceFromImages(Q, d, images);
  /** Far side of the metal: a ball ends, a plane is taken as the face of a thick block. */
  const back = kind === "plane" ? -Infinity : -2 * RADIUS;
  const real = (x: number) => (x <= 0 && x >= back ? metal : imagePotential(x, Q, d, images));

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const split = height * 0.34;
  const plot = makePlot({ left: u(50), right: width - u(16), top: split + u(30), bottom: height - u(40) }, X_RANGE, V_RANGE);
  const axisY = split * 0.54;
  const px = (x: number) => plot.x(x);
  const r = Math.min(u(12), width * 0.03);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - px(d), y - axisY) <= u(17)) return "charge";
    for (const image of images) if (Math.hypot(x - px(image.x), y - axisY) <= u(17)) return "images";
    if (inside(plot, x, y)) {
      const at = plot.xAt(x);
      if (at < 0 && at > back) return Math.abs(plot.y(metal) - y) < u(14) ? "metal" : "formal";
      return "outside";
    }
    return y < split && px(0) > x && x > Math.max(plot.left, px(back)) ? "metal" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const text = { bounds, font: tokens.fontLabel, color: tokens.textDim, direction: "inherit", scale } as const;

    // The metal, in the drawing and as a band behind the graph
    const metalLeft = Math.max(plot.left, px(Math.max(X_RANGE[0], back)));
    ctx.fillStyle = hexToRgba(tokens.textDim, activeKey === "metal" ? 0.26 : 0.14);
    ctx.strokeStyle = activeKey === "metal" ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    if (kind === "plane") {
      ctx.rect(metalLeft, u(8), px(0) - metalLeft, split - u(16));
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(px(0), u(8));
      ctx.lineTo(px(0), split - u(8));
    } else {
      // Across the axis the ball is drawn flatter where a true circle would not fit
      ctx.ellipse(px(-RADIUS), axisY, px(0) - px(-RADIUS), Math.min(px(0) - px(-RADIUS), split * 0.44), 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.stroke();
    ctx.fillStyle = hexToRgba(tokens.textDim, 0.08);
    ctx.fillRect(metalLeft, plot.top, px(0) - metalLeft, plot.bottom - plot.top);
    drawLabel(ctx, t("metalLabel"), (metalLeft + px(0)) / 2, plot.top + u(12), { ...text, font: tokens.fontHudSmall, color: tokens.textLabel, align: "center" });

    drawChargeGlyph(ctx, tokens, px(d), axisY, r, Q, u(2));
    if (activeKey === "charge" || activeKey === "distance") drawFocusRing(ctx, px(d), axisY, r + u(5), tokens.cyan, scale);
    images.forEach((image) => {
      ctx.save();
      ctx.globalAlpha = 0.7;
      drawChargeGlyph(ctx, tokens, px(image.x), axisY, r * Math.max(0.6, Math.sqrt(Math.abs(image.q / Q))), image.q, u(1.5));
      ctx.restore();
      if (activeKey === "images") drawFocusRing(ctx, px(image.x), axisY, r + u(5), tokens.cyan, scale);
    });

    drawPlot(ctx, tokens, plot, {
      xTicks: [[-1, "−1"], [-0.5, "−0.5"], [0, "0"], [0.5, "0.5"], [1, "1"]],
      yTicks: [[-40, "−40"], [-20, "−20"], [0, "0"], [20, "20"], [40, "40"], [60, "60"]],
      xTitle: t("distanceAxis"), yTitle: t("potentialAxis"), bounds,
    });
    ctx.save();
    ctx.beginPath();
    ctx.rect(plot.left, plot.top, plot.right - plot.left, plot.bottom - plot.top);
    ctx.clip();
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(1);
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.y(0));
    ctx.lineTo(plot.right, plot.y(0));
    ctx.stroke();
    const run = (f: (x: number) => number, from: number, to: number, color: string, lineWidth: number, dash: number[]) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.setLineDash(dash);
      ctx.beginPath();
      const steps = Math.max(2, Math.ceil(px(to) - px(from)));
      for (let i = 0; i <= steps; i++) {
        const x = from + ((to - from) * i) / steps;
        const v = Math.max(-500, Math.min(500, f(x)));
        if (i === 0) ctx.moveTo(px(x), plot.y(v));
        else ctx.lineTo(px(x), plot.y(v));
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };
    const inner = Math.max(X_RANGE[0], back);
    run((x) => imagePotential(x, Q, d, images), inner, 0, tokens.magenta, u(activeKey === "formal" ? 2.6 : 1.6), [u(5), u(4)]);
    run(real, X_RANGE[0], X_RANGE[1], tokens.cyan, u(activeKey === "outside" || activeKey === "metal" ? 3.4 : 2.4), []);
    ctx.restore();
    if (pointer && inside(plot, pointer.x, pointer.y)) {
      const formal = activeKey === "formal";
      probe(ctx, tokens, plot, pointer.x,
        (x) => Math.max(V_RANGE[0], Math.min(V_RANGE[1], formal ? imagePotential(x, Q, d, images) : real(x))), {
          x: (v) => `${v.toFixed(2)} m`.replace("-", "−"), y: (v) => `${v.toFixed(1)} V`.replace("-", "−"),
        }, formal ? tokens.magenta : tokens.cyan, bounds);
    }
  });

  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("imageCharge"), value: images.map((i) => formatSi(i.q, "C")).join(", "), color: "var(--color-magenta)", guideKey: "images" },
            { label: t("metal"), value: formatSi(metal, "V"), color: "var(--color-cyan)", guideKey: "metal" },
            { label: t("force"), value: formatSi(Math.abs(force), "N"), guideKey: "force" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <GuideRow guideKey="conductor">
          {KINDS.map((k) => (
            <Button key={k} active={kind === k} aria-pressed={kind === k} onClick={() => setKind(k)}>{t(`kinds.${k}`)}</Button>
          ))}
        </GuideRow>
        <SceneSlider label={t("distance")} guideKey="distance" value={d} min={0.3} max={1.2} step={0.05} onChange={setD} display={`${d.toFixed(2)} m`} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
