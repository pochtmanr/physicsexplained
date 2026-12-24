"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawFocusRing, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import {
  GuideRow, SceneFrame, dot, drawPlot, inside, makePlot, probe, trace,
} from "@/components/physics/dictionary-motion/friction-drag-kit";
import { SPHERE_RADII, protectedDistance, sphereContact } from "@/lib/physics/lightning-rod";

/** House with a flat roof, m; the rod stands on the middle of the roof. */
const HOUSE = { width: 16, height: 6 };
const TIP: readonly [number, number] = [7, 20];
const VIEW_LEFT = -14;
const VIEW_RIGHT = 62;

/** The space that a rod protects by the rolling-sphere rule, and how it grows with the height of the tip. Static. */
export function RollingSphereScene() {
  const t = useTranslations("scenes.rollingSphere");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.8, maxHeight: 500, minHeight: 400, initialWidth: 640, fullView: "fill",
  });
  const [tip, setTip] = useState(9);
  const [radius, setRadius] = useState<number>(45);

  const ground = protectedDistance(tip, radius);
  const roof = protectedDistance(tip, radius, HOUSE.height);
  const covered = roof >= HOUSE.width / 2;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const split = height * 0.47;
  const groundY = split - u(24);
  const m = Math.min(width / (VIEW_RIGHT - VIEW_LEFT), (groundY - u(6)) / 24);
  const px = (x: number) => (width - (VIEW_RIGHT - VIEW_LEFT) * m) / 2 + (x - VIEW_LEFT) * m;
  const py = (y: number) => groundY - y * m;
  const plot = makePlot({ left: u(46), right: width - u(48), top: split + u(34), bottom: height - u(42) }, TIP, [0, 50]);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inside(plot, x, y)) return "curve";
    if (y > groundY + u(6)) return null;
    const mx = VIEW_LEFT + (x - px(VIEW_LEFT)) / m;
    const my = (groundY - y) / m;
    if (Math.abs(x - px(0)) < u(9) && my > HOUSE.height && my < tip + u(6) / m) return "rod";
    if (Math.abs(mx) < HOUSE.width / 2 && my < HOUSE.height) return "house";
    if (Math.abs(mx) < protectedDistance(tip, radius, Math.max(0, my))) return "zone";
    return Math.hypot(mx - sphereContact(tip, radius), my - radius) < radius ? "sphere" : null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const text = { bounds, font: tokens.fontLabel, color: tokens.textDim, direction: "inherit", scale } as const;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, groundY);
    ctx.clip();
    // Protected space: at each height, the distance the sphere cannot reach
    ctx.fillStyle = hexToRgba(tokens.mint, activeKey === "zone" ? 0.3 : 0.16);
    ctx.beginPath();
    const n = 60;
    for (let i = 0; i <= n; i++) ctx.lineTo(px(protectedDistance(tip, radius, (tip * i) / n)), py((tip * i) / n));
    for (let i = n; i >= 0; i--) ctx.lineTo(px(-protectedDistance(tip, radius, (tip * i) / n)), py((tip * i) / n));
    ctx.closePath();
    ctx.fill();
    // The sphere, leaning on the rod
    ctx.beginPath();
    ctx.arc(px(sphereContact(tip, radius)), py(radius), radius * m, 0, Math.PI * 2);
    ctx.fillStyle = hexToRgba(tokens.amber, activeKey === "sphere" ? 0.16 : 0.07);
    ctx.fill();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(activeKey === "sphere" || activeKey === "radius" ? 3 : 1.8);
    ctx.stroke();
    ctx.restore();

    // House, rod with its wire to the ground
    ctx.fillStyle = hexToRgba(tokens.textDim, activeKey === "house" ? 0.45 : 0.28);
    ctx.strokeStyle = covered ? tokens.textDim : tokens.red;
    ctx.lineWidth = u(1.5);
    ctx.fillRect(px(-HOUSE.width / 2), py(HOUSE.height), HOUSE.width * m, HOUSE.height * m);
    ctx.strokeRect(px(-HOUSE.width / 2), py(HOUSE.height), HOUSE.width * m, HOUSE.height * m);
    if (!covered) {
      for (const side of [-1, 1]) dot(ctx, px((side * HOUSE.width) / 2), py(HOUSE.height), u(4), tokens.red);
    }
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(activeKey === "rod" || activeKey === "tip" ? 3.6 : 2.4);
    ctx.beginPath();
    ctx.moveTo(px(0), py(tip));
    ctx.lineTo(px(0), py(HOUSE.height));
    ctx.lineTo(px(-HOUSE.width / 2) - u(2), py(HOUSE.height) - u(2));
    ctx.lineTo(px(-HOUSE.width / 2) - u(2), groundY + u(10));
    ctx.stroke();
    if (activeKey === "tip") drawFocusRing(ctx, px(0), py(tip), u(9), tokens.cyan, scale);

    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(width, groundY);
    ctx.stroke();
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(activeKey === "ground" ? 4 : 2.5);
    ctx.beginPath();
    ctx.moveTo(px(0), groundY + u(4));
    ctx.lineTo(px(ground), groundY + u(4));
    ctx.stroke();
    drawLabel(ctx, `${ground.toFixed(1)} m`, px(ground), groundY + u(15), { ...text, color: tokens.mint, direction: "ltr", align: "center" });

    drawPlot(ctx, tokens, plot, {
      xTicks: [[8, "8"], [12, "12"], [16, "16"], [20, "20"]],
      yTicks: [[0, "0"], [20, "20"], [40, "40"]],
      xTitle: t("heightAxis"), yTitle: t("distanceAxis"), bounds,
    });
    for (const R of SPHERE_RADII) {
      const on = R === radius;
      trace(ctx, plot, (h) => protectedDistance(h, R), TIP, {
        color: on ? tokens.mint : tokens.textMute, width: u(on ? (activeKey === "curve" ? 3.4 : 2.6) : 1.3),
      });
      drawLabel(ctx, `${R} m`, plot.right + u(6), plot.y(protectedDistance(TIP[1], R)), {
        bounds, font: tokens.fontHudSmall, color: on ? tokens.mint : tokens.textLabel, direction: "ltr", scale,
      });
    }
    dot(ctx, plot.x(tip), plot.y(ground), u(5), tokens.textBright);
    if (pointer && inside(plot, pointer.x, pointer.y)) {
      probe(ctx, tokens, plot, pointer.x, (h) => protectedDistance(h, radius), {
        x: (v) => `${v.toFixed(1)} m`, y: (v) => `${v.toFixed(1)} m`,
      }, tokens.mint, bounds);
    }
  });

  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("ground"), value: `${ground.toFixed(1)} m`, color: "var(--color-mint)", guideKey: "ground" },
            { label: t("roof"), value: `${roof.toFixed(1)} m`, color: "var(--color-mint)", guideKey: "roof" },
            { label: t("house"), value: covered ? t("inside") : t("outside"), guideKey: "house" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("tip")} guideKey="tip" value={tip} min={TIP[0]} max={TIP[1]} step={0.5} onChange={setTip} display={`${tip.toFixed(1)} m`} />
        <GuideRow guideKey="radius">
          {SPHERE_RADII.map((R) => (
            <Button key={R} active={radius === R} aria-pressed={radius === R} onClick={() => setRadius(R)}>
              <span dir="ltr">{`R = ${R} m`}</span>
            </Button>
          ))}
        </GuideRow>
      </SceneControlGroup>
    </SceneFrame>
  );
}
