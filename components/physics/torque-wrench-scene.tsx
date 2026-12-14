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
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { forceAcross, leverArm, leverArmFoot, leverTorque } from "@/lib/physics/torque-leverage";

const R_MAX = 0.6;
const F_MAX = 400;
/** Top of the torque axis, N·m. */
const TAU_TOP = 250;
/** Tightening torque of a wheel nut on a Tesla Model 3, N·m. */
const WHEEL_NUT = 175;
/** Canvas width (at scale 1) from which the drawing and graph fit in a row. */
const SIDE_BY_SIDE_WIDTH = 560;

type View = "arm" | "across";

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A force on the end of a wrench, with either its lever arm or its part
 * across the handle, beside the torque for every angle of the force.
 */
export function TorqueWrenchScene() {
  const t = useTranslations("scenes.torqueWrench");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.3 : 0.5,
    maxHeight: tall ? 500 : 360,
    minHeight: tall ? 440 : 290,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const stacked = width < u(SIDE_BY_SIDE_WIDTH);
  useEffect(() => setTall(stacked), [stacked]);

  const [view, setView] = useState<View>("arm");
  const [degrees, setDegrees] = useState(60);
  const [force, setForce] = useState(300);
  const [r, setR] = useState(0.3);

  const theta = (degrees * Math.PI) / 180;
  const torque = leverTorque(r, force, theta);

  // ---- Layout ---- the wrench, then the graph beside it or below it.
  const wrenchW = stacked ? width : width * 0.5;
  const wrenchH = stacked ? height * 0.53 : height;
  // The longest handle takes 0.7 of `span`, the strongest force 0.3 of it.
  // The lever arm reaches half a handle above or below the handle.
  const span = Math.max(1, Math.min(wrenchW - u(64), (wrenchH - u(44)) / 0.7));
  const pxPerMetre = (0.7 * span) / R_MAX;
  const pxPerNewton = (0.3 * span) / F_MAX;
  const bolt = { x: (wrenchW - span - u(64)) / 2 + u(38), y: wrenchH / 2 };
  const at = (x: number, y: number) => ({
    x: bolt.x + x * pxPerMetre,
    y: bolt.y - y * pxPerMetre,
  });
  const hand = at(r, 0);
  const foot = at(leverArmFoot(r, theta).x, leverArmFoot(r, theta).y);
  const dir = { x: Math.cos(theta), y: -Math.sin(theta) };
  const forcePx = force * pxPerNewton;
  const tip = { x: hand.x + dir.x * forcePx, y: hand.y + dir.y * forcePx };

  const graphX = stacked ? 0 : wrenchW + u(6);
  const graphY = stacked ? wrenchH : 0;
  const plot = {
    left: graphX + u(38),
    right: width - u(18),
    top: graphY + u(32),
    bottom: height - u(26),
  };
  const toX = (d: number) => plot.left + (d / 180) * (plot.right - plot.left);
  const toY = (tau: number) => plot.bottom - (tau / TAU_TOP) * (plot.bottom - plot.top);
  const point = { x: toX(degrees), y: toY(torque) };
  const inPlot = (px: number, py: number) =>
    px >= plot.left && px <= plot.right && py >= plot.top && py <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    if (inPlot(px, py)) {
      return Math.abs(px - point.x) <= u(6) && py > point.y + u(9) ? "angle" : "torque";
    }
    const near = (a: { x: number; y: number }, b: { x: number; y: number }) => {
      const len2 = (b.x - a.x) ** 2 + (b.y - a.y) ** 2 || 1;
      const f = Math.min(
        1,
        Math.max(0, ((px - a.x) * (b.x - a.x) + (py - a.y) * (b.y - a.y)) / len2),
      );
      return Math.hypot(px - a.x - f * (b.x - a.x), py - a.y - f * (b.y - a.y)) <= u(9);
    };
    if (near(hand, tip)) return "force";
    if (view === "arm" && near(bolt, foot)) return "arm";
    if (view === "across" && near(hand, { x: hand.x, y: tip.y })) return "across";
    if (near(bolt, hand)) return "length";
    return Math.hypot(px - bolt.x, py - bolt.y) <= u(32) ? "torque" : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const symbol = { bounds, font: tokens.fontHudLarge, align: "center", scale } as const;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const line = (points: readonly { x: number; y: number }[]) => {
      ctx.beginPath();
      points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
    };

    // ---- Wrench ----
    const lengthOn = activeKey === "length";
    ctx.lineCap = "round";
    ctx.strokeStyle = lengthOn ? tokens.textBright : tokens.axes;
    ctx.lineWidth = u(lengthOn ? 10 : 8);
    line([bolt, hand]);
    ctx.fillStyle = lengthOn ? tokens.textBright : tokens.axes;
    ctx.beginPath();
    ctx.arc(bolt.x, bolt.y, u(14), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = tokens.bg1;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.lineTo(bolt.x + u(8) * Math.cos(a), bolt.y + u(8) * Math.sin(a));
    }
    ctx.fill();
    ctx.lineCap = "butt";

    // The angle, from the direction of the handle to the force
    const angleOn = activeKey === "angle";
    ctx.strokeStyle = angleOn ? tokens.textBright : tokens.axes;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(3)]);
    line([hand, { x: hand.x + u(34), y: hand.y }]);
    ctx.setLineDash([]);
    ctx.lineWidth = u(angleOn ? 2 : 1);
    ctx.beginPath();
    ctx.arc(hand.x, hand.y, u(16), 0, -theta, true);
    ctx.stroke();

    const rightAngled = degrees === 90;
    if (view === "arm") {
      // Line of the force, and the shortest way to it from the bolt
      ctx.strokeStyle = hexToRgba(tokens.cyan, 0.8);
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(4), u(4)]);
      line([foot, hand]);
      if (degrees > 90) line([tip, foot]);
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(activeKey === "arm" ? 5 : 3);
      line([bolt, foot]);
      const armPx = leverArm(r, theta) * pxPerMetre;
      const gap = Math.hypot(foot.x - hand.x, foot.y - hand.y);
      if (armPx > u(24) && gap > u(12)) {
        // Right-angle mark at the foot
        const a = { x: ((bolt.x - foot.x) / armPx) * u(7), y: ((bolt.y - foot.y) / armPx) * u(7) };
        const b = { x: ((hand.x - foot.x) / gap) * u(7), y: ((hand.y - foot.y) / gap) * u(7) };
        ctx.strokeStyle = tokens.textDim;
        ctx.lineWidth = 1;
        line([
          { x: foot.x + a.x, y: foot.y + a.y },
          { x: foot.x + a.x + b.x, y: foot.y + a.y + b.y },
          { x: foot.x + b.x, y: foot.y + b.y },
        ]);
      }
    }
    const acrossPx = forceAcross(force, theta) * pxPerNewton;
    if ((view === "across" || activeKey === "across") && acrossPx > u(4)) {
      const top = { x: hand.x, y: hand.y - acrossPx };
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(2), u(3)]);
      line([tip, top]);
      ctx.setLineDash([]);
      if (!rightAngled) {
        const bold = activeKey === "across";
        drawArrow(ctx, hand.x, hand.y, top.x, top.y, tokens.mint, u(bold ? 4 : 3), u(8));
      }
    }

    // Force
    const forceOn = activeKey === "force";
    drawArrow(ctx, hand.x, hand.y, tip.x, tip.y, tokens.cyan, u(forceOn ? 4 : 2.5), u(9));
    if (view === "across" && rightAngled) {
      // All of the force lies across the handle: one arrow, in both colours.
      drawArrow(ctx, hand.x, hand.y, tip.x, tip.y, tokens.mint, u(1.5), u(5));
    }
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(hand.x, hand.y, u(3.5), 0, Math.PI * 2);
    ctx.fill();

    // Which way it turns: counter-clockwise, on the free side of the bolt
    if (torque > 0.05) {
      const on = activeKey === "torque";
      const R = u(25);
      const end = (235 * Math.PI) / 180;
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(on ? 3.5 : 2);
      ctx.beginPath();
      ctx.arc(bolt.x, bolt.y, R, (-115 * Math.PI) / 180, -end + 0.2, true);
      ctx.stroke();
      const head = { x: bolt.x + R * Math.cos(end), y: bolt.y - R * Math.sin(end) };
      const way = { x: -Math.sin(end), y: -Math.cos(end) };
      drawArrow(
        ctx,
        head.x - way.x * u(8),
        head.y - way.y * u(8),
        head.x,
        head.y,
        tokens.magenta,
        u(on ? 3.5 : 2),
        u(8),
      );
    }

    // Symbols, each on the side that stays free
    const ahead = degrees <= 90;
    const plated = { ...symbol, plate: tokens.bg1 } as const;
    const rAbove = view === "arm" && ahead;
    drawLabel(ctx, "r", (bolt.x + hand.x) / 2 + u(4), hand.y + (rAbove ? -u(16) : u(16)), {
      ...symbol,
      color: tokens.textBright,
    });
    drawLabel(ctx, "F", tip.x + dir.x * u(13), tip.y + dir.y * u(13), {
      ...symbol,
      color: tokens.cyan,
    });
    drawLabel(ctx, "θ", hand.x + u(19), hand.y + u(13), {
      ...symbol,
      color: angleOn ? tokens.textBright : tokens.textDim,
    });
    if (view === "arm" && leverArm(r, theta) * pxPerMetre > u(34)) {
      const side = ahead ? -1 : 1;
      drawLabel(
        ctx,
        "d",
        (bolt.x + foot.x) / 2 + side * dir.x * u(16),
        (bolt.y + foot.y) / 2 + side * dir.y * u(16),
        { ...symbol, color: tokens.amber },
      );
    }
    if (view === "across" && acrossPx > u(4)) {
      drawLabel(
        ctx,
        "F sin θ",
        hand.x + (ahead ? -u(8) : u(8)),
        hand.y - Math.max(acrossPx / 2, u(27)),
        { ...plated, color: tokens.mint, align: ahead ? "right" : "left" },
      );
    }

    // ---- Graph ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    for (const tau of [50, 100, 150, 200, 250]) {
      line([{ x: plot.left, y: toY(tau) }, { x: plot.right, y: toY(tau) }]);
    }
    ctx.strokeStyle = tokens.axes;
    line([
      { x: plot.left, y: plot.top },
      { x: plot.left, y: plot.bottom },
      { x: plot.right, y: plot.bottom },
    ]);
    for (const tau of [0, 50, 100, 150, 200, 250]) {
      drawLabel(ctx, String(tau), plot.left - u(6), toY(tau), { ...small, align: "right" });
    }
    for (const d of [0, 45, 90, 135, 180]) {
      line([{ x: toX(d), y: plot.bottom }, { x: toX(d), y: plot.bottom + u(4) }]);
      drawLabel(ctx, `${d}°`, toX(d), plot.bottom + u(14), { ...small, align: "center" });
    }

    ctx.strokeStyle = tokens.textDim;
    ctx.setLineDash([u(5), u(4)]);
    line([{ x: plot.left, y: toY(WHEEL_NUT) }, { x: plot.right, y: toY(WHEEL_NUT) }]);
    ctx.setLineDash([]);

    ctx.strokeStyle = angleOn ? tokens.textBright : hexToRgba(tokens.textBright, 0.5);
    ctx.lineWidth = u(angleOn ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    line([point, { x: point.x, y: plot.bottom }]);
    ctx.setLineDash([]);

    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "torque" ? 3 : 2);
    line(
      Array.from({ length: 91 }, (_, i) => ({
        x: toX(i * 2),
        y: toY(leverTorque(r, force, (i * 2 * Math.PI) / 180)),
      })),
    );
    drawLabel(ctx, t("wheelNut"), plot.left + u(5), toY(WHEEL_NUT), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontHudSmall,
      plate: tokens.bg1,
      scale,
      direction: "inherit",
    });
    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.arc(point.x, point.y, u(5), 0, Math.PI * 2);
    ctx.fill();
    if (activeKey === "torque") {
      drawFocusRing(ctx, point.x, point.y, u(10), tokens.magenta, scale);
    }

    // Measurement at the pointer
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const d = ((pointer.x - plot.left) / (plot.right - plot.left)) * 180;
      const tau = leverTorque(r, force, (d * Math.PI) / 180);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      line([
        { x: plot.left, y: toY(tau) },
        { x: pointer.x, y: toY(tau) },
        { x: pointer.x, y: plot.bottom },
      ]);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, toY(tau), u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
      drawLabel(ctx, tau.toFixed(0), plot.left - u(2), toY(tau), {
        ...plate,
        color: tokens.magenta,
        align: "right",
      });
      drawLabel(ctx, `${d.toFixed(0)}°`, pointer.x, plot.bottom + u(14), {
        ...plate,
        color: tokens.textBright,
        align: "center",
      });
    }
    drawLabel(ctx, t("axis"), graphX + u(8), graphY + u(14), {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });
  });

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
              {
                label: t("torque"),
                value: `${torque.toFixed(1)} N·m`,
                color: "var(--color-magenta)",
                guideKey: "torque",
              },
              {
                label: t("arm"),
                value: `d = ${leverArm(r, theta).toFixed(3)} m`,
                color: "var(--color-amber)",
                guideKey: "arm",
              },
              {
                label: t("across"),
                value: `F sin θ = ${forceAcross(force, theta).toFixed(0)} N`,
                color: "var(--color-mint)",
                guideKey: "across",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="view">
            {(["arm", "across"] as const).map((v) => (
              <Button key={v} active={view === v} aria-pressed={view === v} onClick={() => setView(v)}>
                {t(v === "arm" ? "showArm" : "showAcross")}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("angle")}
            guideKey="angle"
            value={degrees}
            min={0}
            max={180}
            step={5}
            onChange={setDegrees}
            display={`θ = ${degrees}°`}
          />
          <SceneSlider
            label={t("length")}
            guideKey="length"
            value={r}
            min={0.2}
            max={R_MAX}
            step={0.05}
            onChange={setR}
            display={`r = ${r.toFixed(2)} m`}
          />
          <SceneSlider
            label={t("force")}
            guideKey="force"
            value={force}
            min={100}
            max={F_MAX}
            step={10}
            onChange={setForce}
            display={`F = ${force} N`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
