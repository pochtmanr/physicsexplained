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

const DEG_MAX = 90;
/** Top of the graph: a little above π/2, the largest θ shown. */
const Y_MAX = 1.7;
/** Canvas width (at scale 1) below which the two panels are stacked. */
const STACK_BELOW = 520;

const toRad = (deg: number) => (deg * Math.PI) / 180;

/**
 * FIG.02 — how close an angle is to its sine. On a circle of radius 1 the arc
 * is θ long and the straight way across to the vertical is sin θ long; the
 * graph shows the same two lengths at every angle.
 */
export function SmallAngleScene() {
  const t = useTranslations("scenes.smallAngle");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [stacked, setStacked] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    // Side by side the figure is wide; stacked it needs the height twice.
    ratio: stacked ? 1.4 : 0.52,
    maxHeight: stacked ? 620 : 360,
    minHeight: stacked ? 460 : 260,
    initialWidth: 640,
    fullView: "fill",
  });
  const [angleDeg, setAngleDeg] = useState(30);

  // Every pixel size goes through `u`, so text and marks grow together in
  // full view on a large screen (docs/figure-full-view.md).
  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // The width does not depend on the height, so this settles in one step.
  const shouldStack = width < u(STACK_BELOW);
  if (shouldStack !== stacked) setStacked(shouldStack);

  const theta = toRad(angleDeg);
  const sine = Math.sin(theta);
  const errorPct = (theta / sine - 1) * 100;

  // Two panels: the circle first, then the graph.
  const circleW = stacked ? width : Math.min(width * 0.42, height * 1.1);
  const circleH = stacked ? height * 0.47 : height;
  const graphX = stacked ? 0 : circleW;
  const graphY = stacked ? circleH : 0;

  // ---- Circle: radius 1, hanging like the pendulum ----
  const radius = Math.max(
    1,
    Math.min(circleW - u(26) - u(22), circleH - u(26) - u(30)),
  );
  const pivotX = (circleW - radius) / 2;
  const pivotY = u(26) + (circleH - u(26) - u(30) - radius) / 2;
  /** Point of the circle at angle `a` from straight down, `r` from the centre. */
  const onCircle = (a: number, r = radius) => ({
    x: pivotX + r * Math.sin(a),
    y: pivotY + r * Math.cos(a),
  });
  const bob = onCircle(theta);

  // ---- Graph ----
  const padL = graphX + u(stacked ? 52 : 42); // the y-axis numbers and the "θ (°)" axis name
  const padT = graphY + u(30); // the two curve names, above the data
  const plotW = width - padL - u(18);
  const plotH = height - padT - u(30);
  const toX = (deg: number) => padL + (deg / DEG_MAX) * plotW;
  const toY = (y: number) => padT + plotH - (y / Y_MAX) * plotH;
  const markX = toX(angleDeg);

  // What lies under the pointer, most specific first.
  const hover = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    const nearest = (options: { key: string; d: number }[]) =>
      options.filter(({ d }) => d <= reach).sort((a, b) => a.d - b.d)[0]?.key ?? null;

    if (px >= padL && px <= padL + plotW && py >= padT && py <= padT + plotH) {
      const deg = ((px - padL) / plotW) * DEG_MAX;
      const arcY = toY(toRad(deg));
      const sineY = toY(Math.sin(toRad(deg)));
      // The gap at the marker, when it is tall enough to point at.
      if (Math.abs(px - markX) <= u(6) && py > toY(theta) + u(4) && py < toY(sine) - u(4)) {
        return "error";
      }
      const curve = nearest([
        { key: "theta", d: Math.abs(py - arcY) },
        { key: "sine", d: Math.abs(py - sineY) },
      ]);
      if (curve) return curve;
      if (py > arcY && py < sineY) return "error";
      return Math.abs(px - markX) <= reach ? "angle" : null;
    }

    const at = Math.atan2(px - pivotX, py - pivotY);
    const r = Math.hypot(px - pivotX, py - pivotY);
    if (Math.hypot(px - bob.x, py - bob.y) <= u(8)) return "angle";
    const onPanel = nearest([
      { key: "theta", d: at >= 0 && at <= theta ? Math.abs(r - radius) : Infinity },
      { key: "sine", d: px >= pivotX && px <= bob.x ? Math.abs(py - bob.y) : Infinity },
    ]);
    if (onPanel) return onPanel;
    return at >= 0 && at <= theta && r <= u(44) ? "angle" : null;
  });
  const { activeKey, pointer } = hover;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    const arcFocused = activeKey === "theta";
    const sineFocused = activeKey === "sine";
    const angleFocused = activeKey === "angle";
    const errorFocused = activeKey === "error";
    const dot = (x: number, y: number, r: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    // ================= Circle =================
    // The rest of the quarter circle and the vertical, as a frame.
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(3), u(4)]);
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, radius, 0, Math.PI / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // The two radii
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(1.5);
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY + radius);
    ctx.lineTo(pivotX, pivotY);
    ctx.lineTo(bob.x, bob.y);
    ctx.stroke();

    // The angle at the centre
    ctx.strokeStyle = angleFocused ? tokens.textBright : tokens.axes;
    ctx.lineWidth = angleFocused ? u(2) : 1;
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, u(26), Math.PI / 2 - theta, Math.PI / 2);
    ctx.stroke();

    // The straight way across: sin θ
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(sineFocused ? 3.5 : 2.5);
    ctx.globalAlpha = arcFocused ? 0.35 : 1;
    ctx.beginPath();
    ctx.moveTo(pivotX, bob.y);
    ctx.lineTo(bob.x, bob.y);
    ctx.stroke();

    // The way along the circle: θ
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(arcFocused ? 3.5 : 2.5);
    ctx.globalAlpha = sineFocused ? 0.35 : 1;
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, radius, Math.PI / 2 - theta, Math.PI / 2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    dot(bob.x, bob.y, u(4), tokens.textBright);
    if (angleFocused) drawFocusRing(ctx, bob.x, bob.y, u(10), tokens.textBright, scale);

    // Names. The sine's goes where there is room: under the line once the
    // arc hangs well below it, else above it, else beside a very short line.
    const middle = { x: pivotX + (radius * sine) / 2, y: bob.y };
    const roomBelow = radius * (Math.sqrt(1 - (sine * sine) / 4) - Math.cos(theta));
    const sineFont = sineFocused ? tokens.fontHudLarge : tokens.fontLabel;
    if (roomBelow > u(24)) {
      drawLabel(ctx, "sin θ", middle.x, middle.y + u(12), {
        bounds,
        color: tokens.cyan,
        align: "center",
        font: sineFont,
      });
    } else if (radius * sine > u(66)) {
      drawLabel(ctx, "sin θ", middle.x, middle.y - u(11), {
        bounds,
        color: tokens.cyan,
        align: "center",
        font: sineFont,
      });
    } else {
      drawLabel(ctx, "sin θ", bob.x + u(10), bob.y - u(9), {
        bounds,
        color: tokens.cyan,
        font: sineFont,
        // The dashed quarter circle can pass under its far end.
        plate: tokens.bg1,
        scale,
      });
    }
    const arcLabel = onCircle(theta / 2, radius + u(13));
    drawLabel(ctx, "θ", arcLabel.x, arcLabel.y, {
      bounds,
      color: tokens.amber,
      align: "center",
      font: arcFocused ? tokens.fontHudLarge : tokens.fontLabel,
    });
    drawLabel(ctx, "1", pivotX - u(8), pivotY + radius / 2, {
      bounds,
      color: tokens.textLabel,
      align: "right",
      font: tokens.fontHudSmall,
    });
    if (angleFocused) {
      const at = onCircle(theta / 2, u(34));
      drawLabel(ctx, `${angleDeg}°`, at.x, at.y + u(4), {
        bounds,
        color: tokens.textBright,
        font: tokens.fontLabel,
        plate: tokens.bg1,
        scale,
      });
    }

    // ================= Graph =================
    const { ticks: yTicks, step: yStep } = niceTicks(0, Y_MAX, 4);
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let deg = 15; deg <= DEG_MAX; deg += 15) {
      ctx.moveTo(toX(deg), padT);
      ctx.lineTo(toX(deg), padT + plotH);
    }
    for (const tick of yTicks) {
      if (tick === 0) continue;
      ctx.moveTo(padL, toY(tick));
      ctx.lineTo(padL + plotW, toY(tick));
    }
    ctx.stroke();

    // The gap between the curves, stronger up to the chosen angle.
    const shadeGap = (from: number, to: number, alpha: number) => {
      ctx.fillStyle = hexToRgba(tokens.magenta, alpha);
      ctx.beginPath();
      ctx.moveTo(toX(from), toY(toRad(from)));
      ctx.lineTo(toX(to), toY(toRad(to)));
      for (let i = 60; i >= 0; i--) {
        const deg = from + (i / 60) * (to - from);
        ctx.lineTo(toX(deg), toY(Math.sin(toRad(deg))));
      }
      ctx.closePath();
      ctx.fill();
    };
    shadeGap(0, DEG_MAX, errorFocused ? 0.16 : 0.1);
    shadeGap(0, angleDeg, errorFocused ? 0.3 : 0.2);

    // Axes
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + plotH);
    ctx.lineTo(padL + plotW, padT + plotH);
    ctx.stroke();

    const curve = (f: (a: number) => number, color: string, focused: boolean, dim: boolean) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(focused ? 3 : 2);
      ctx.globalAlpha = dim ? 0.35 : 1;
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const deg = (i / 90) * DEG_MAX;
        if (i === 0) ctx.moveTo(toX(deg), toY(f(toRad(deg))));
        else ctx.lineTo(toX(deg), toY(f(toRad(deg))));
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
    };
    curve((a) => a, tokens.amber, arcFocused, sineFocused);
    curve(Math.sin, tokens.cyan, sineFocused, arcFocused);

    // Marker at the chosen angle, with the gap picked out on it.
    ctx.strokeStyle = angleFocused ? tokens.textBright : tokens.axes;
    ctx.lineWidth = angleFocused ? u(1.5) : 1;
    ctx.setLineDash([u(2), u(3)]);
    ctx.beginPath();
    ctx.moveTo(markX, padT + plotH);
    ctx.lineTo(markX, toY(sine));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(errorFocused ? 4 : 2.5);
    ctx.beginPath();
    ctx.moveTo(markX, toY(sine));
    ctx.lineTo(markX, toY(theta));
    ctx.stroke();
    dot(markX, toY(theta), u(4), tokens.amber);
    dot(markX, toY(sine), u(4), tokens.cyan);

    // Curve names in their own row, so they never sit on the data.
    const titleY = padT - u(14);
    const first = drawLabel(ctx, "y = θ", padL, titleY, {
      bounds,
      color: arcFocused ? tokens.textBright : tokens.amber,
      font: tokens.fontLabel,
    });
    drawLabel(ctx, "y = sin θ", first.x + first.width + u(18), titleY, {
      bounds,
      color: sineFocused ? tokens.textBright : tokens.cyan,
      font: tokens.fontLabel,
    });

    // Axis numbers and name
    const tickY = padT + plotH + u(14);
    for (let deg = 0; deg <= DEG_MAX; deg += 30) {
      drawLabel(ctx, String(deg), toX(deg), tickY, {
        bounds,
        color: tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
      });
    }
    drawLabel(ctx, "θ (°)", padL - u(8), tickY, {
      bounds,
      color: tokens.textLabel,
      align: "right",
      font: tokens.fontHudSmall,
    });
    for (const tick of yTicks) {
      drawLabel(ctx, formatTick(tick, yStep), padL - u(6), toY(tick), {
        bounds,
        color: tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
      });
    }

    // Measurement guidelines: while the pointer is on the plot, read both
    // curves at that angle off the axes.
    if (
      pointer &&
      pointer.x >= padL &&
      pointer.x <= padL + plotW &&
      pointer.y >= padT &&
      pointer.y <= padT + plotH
    ) {
      const deg = ((pointer.x - padL) / plotW) * DEG_MAX;
      const a = toRad(deg);
      const reads = [
        { value: a, y: toY(a), color: tokens.amber },
        { value: Math.sin(a), y: toY(Math.sin(a)), color: tokens.cyan },
      ];
      ctx.setLineDash([u(4), u(3)]);
      ctx.lineWidth = 1;
      for (const read of reads) {
        ctx.strokeStyle = read.color;
        ctx.beginPath();
        ctx.moveTo(padL, read.y);
        ctx.lineTo(pointer.x, read.y);
        ctx.stroke();
      }
      ctx.strokeStyle = tokens.textDim;
      ctx.beginPath();
      ctx.moveTo(pointer.x, reads[0].y);
      ctx.lineTo(pointer.x, padT + plotH);
      ctx.stroke();
      ctx.setLineDash([]);
      for (const read of reads) {
        dot(pointer.x, read.y, u(4), tokens.bg1);
        ctx.strokeStyle = read.color;
        ctx.lineWidth = u(1.5);
        ctx.stroke();
      }
      // The two values nearly coincide at small angles: spread their plates.
      const spread = Math.max(0, u(17) - (reads[1].y - reads[0].y)) / 2;
      reads.forEach((read, i) => {
        drawLabel(ctx, read.value.toFixed(3), padL - u(3), read.y + (i === 0 ? -spread : spread), {
          bounds,
          color: read.color,
          align: "right",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale,
        });
      });
      drawLabel(ctx, `${deg.toFixed(1)}°`, pointer.x, tickY, {
        bounds,
        color: tokens.textBright,
        align: "center",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale,
      });
    }
    // The layout values and `u` are rebuilt each render from the values listed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [angleDeg, width, height, stacked, tokens, activeKey, pointer]);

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
                label: t("theta"),
                value: `${theta.toFixed(4)} rad`,
                color: "var(--color-amber)",
                guideKey: "theta",
              },
              {
                label: "sin θ",
                value: sine.toFixed(4),
                color: "var(--color-cyan)",
                guideKey: "sine",
              },
              {
                label: t("error"),
                value: `${errorPct.toFixed(2)} %`,
                color: "var(--color-magenta)",
                guideKey: "error",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("angle")}
            guideKey="angle"
            value={angleDeg}
            min={1}
            max={DEG_MAX}
            step={1}
            onChange={setAngleDeg}
            display={`${angleDeg}°`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
