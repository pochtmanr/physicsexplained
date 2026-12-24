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
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { formatSi } from "@/lib/physics/format-si";
import {
  BALANCE_ARM,
  BALANCE_GLASS_RADIUS,
  COULOMB_TRIALS,
  ballDistance,
  chargeFromReading,
  forceFromTwist,
  restingAngle,
  totalTwist,
  twistAtAngle,
  twistIfAngleWereDistance,
} from "@/lib/physics/torsion-balance";

/** Canvas width (at scale 1) from which the balance and the graph fit in a row. */
const SIDE_BY_SIDE_WIDTH = 560;
const MICROMETER_MAX = 600;
/** Ends of the graph's axes, degrees. */
const ANGLE_MAX = 40;
const TWIST_MAX = 680;
const ANGLE_TICKS = [0, 10, 20, 30, 40];
const TWIST_TICKS = [0, 200, 400, 600];

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.01a — Coulomb's torsion balance of 1785, seen from above, beside the
 * twist of the wire against the angle between the balls. The micrometer turns
 * the top of the wire one way, the repulsion holds the needle the other way:
 * the total twist is the sum of the two angles. The curve is an inverse-square
 * force with the chord as the distance and the true lever arm, its charge set
 * by the first reading; the rings are Coulomb's three published readings.
 */
export function TorsionBalanceScene() {
  const t = useTranslations("scenes.torsionBalance");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.45 : 0.5,
    maxHeight: tall ? 560 : 370,
    minHeight: tall ? 470 : 300,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const stacked = width < u(SIDE_BY_SIDE_WIDTH);
  useEffect(() => setTall(stacked), [stacked]);

  const [micrometer, setMicrometer] = useState(0);

  const angle = restingAngle(micrometer);
  const twist = totalTwist({ micrometer, angle });
  const reading = COULOMB_TRIALS.find((trial) => trial.micrometer === micrometer);

  // ---- The balance from above. Zero is at the top, angles run clockwise. ----
  const planW = stacked ? width : width * 0.42;
  const planH = stacked ? height * 0.5 : height;
  const cx = planW / 2;
  const cy = planH / 2;
  const glass = Math.min(planW, planH) / 2 - u(24);
  const arm = (glass * BALANCE_ARM) / BALANCE_GLASS_RADIUS;
  const ballR = Math.max(u(3.5), arm * 0.055);
  const at = (deg: number, r: number) => {
    const a = (deg * Math.PI) / 180;
    return { x: cx + r * Math.sin(a), y: cy - r * Math.cos(a) };
  };
  const fixed = at(0, arm);
  const moving = at(angle, arm);
  const arcR = glass * 0.86;
  // The twist drawn as a spiral, wound further in the more the wire is turned.
  const spiralR = (deg: number) => glass * (0.48 - (0.16 * (angle - deg)) / 620);
  const spiral = Array.from({ length: Math.ceil(twist / 3) + 1 }, (_, i) => {
    const deg = Math.max(-micrometer, angle - i * 3);
    return at(deg, spiralR(deg));
  });
  const handEnd = at(-micrometer, spiralR(-micrometer));

  // ---- The graph ----
  const plot = {
    left: (stacked ? 0 : planW) + u(40),
    right: width - u(18),
    top: (stacked ? planH : 0) + u(32),
    bottom: height - u(42),
  };
  const toX = (deg: number) => plot.left + (deg / ANGLE_MAX) * (plot.right - plot.left);
  const toY = (tw: number) => plot.bottom - (tw / TWIST_MAX) * (plot.bottom - plot.top);
  const point = { x: toX(angle), y: toY(twist) };
  const inPlot = (x: number, y: number) =>
    x >= plot.left && x <= plot.right && y >= plot.top && y <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    const reach = u(9);
    if (inPlot(x, y)) {
      const near = COULOMB_TRIALS.some(
        (trial) => Math.hypot(x - toX(trial.angle), y - toY(totalTwist(trial))) <= reach,
      );
      return near ? "reading" : "curve";
    }
    if (x > planW || y > planH) return null;
    const r = Math.hypot(x - cx, y - cy);
    if (r > glass + u(20)) return null;
    if (Math.min(Math.hypot(x - fixed.x, y - fixed.y), Math.hypot(x - moving.x, y - moving.y)) <= ballR + u(5)) {
      return "charge";
    }
    if (r >= arcR - reach) return "angle";
    if (r >= glass * 0.3 && r <= glass * 0.53) return "twist";
    if (r < glass * 0.3) return "micrometer";
    return "distance";
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, scale } as const;
    const line = (points: readonly { x: number; y: number }[]) => {
      ctx.beginPath();
      points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.stroke();
    };
    const circle = (x: number, y: number, r: number) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
    };

    // ---- Glass cylinder with its paper scale ----
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    circle(cx, cy, glass);
    ctx.stroke();
    for (let deg = 0; deg < 360; deg += 10) {
      line([at(deg, glass), at(deg, glass - u(deg % 30 === 0 ? 6 : 3))]);
    }
    for (const deg of [0, 20, 40]) {
      const p = at(deg, glass + u(13));
      drawLabel(ctx, `${deg}°`, p.x, p.y, { ...small, align: "center" });
    }

    // Angle between the balls
    ctx.strokeStyle = on("angle") ? tokens.textBright : tokens.textDim;
    ctx.lineWidth = u(on("angle") ? 2.5 : 1.25);
    ctx.beginPath();
    ctx.arc(cx, cy, arcR, -Math.PI / 2, -Math.PI / 2 + (angle * Math.PI) / 180);
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.6);
    line([at(0, arm + ballR), at(0, glass)]);
    line([at(angle, arm + ballR), at(angle, glass)]);
    const thetaAt = at(angle + (u(13) / arcR) * (180 / Math.PI), arcR);
    drawLabel(ctx, "θ", thetaAt.x, thetaAt.y, {
      ...small,
      color: on("angle") ? tokens.textBright : tokens.textDim,
      font: tokens.fontLabel,
      align: "center",
    });

    // Twist of the wire
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(on("twist") ? 3 : 1.75);
    line(spiral);

    // Needle: the ball at one end, a paper vane at the other
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    line([at(angle + 180, arm * 0.9), at(angle, arm - ballR)]);
    const tail = at(angle + 180, arm * 0.9);
    const across = { x: Math.cos((angle * Math.PI) / 180), y: Math.sin((angle * Math.PI) / 180) };
    ctx.lineWidth = u(2.5);
    line([
      { x: tail.x - across.x * u(5), y: tail.y - across.y * u(5) },
      { x: tail.x + across.x * u(5), y: tail.y + across.y * u(5) },
    ]);

    // Micrometer: the index that turns the top of the wire
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(on("micrometer") ? 3 : 1.75);
    line([{ x: cx, y: cy }, handEnd]);
    ctx.fillStyle = tokens.cyan;
    circle(cx, cy, u(3));
    ctx.fill();
    circle(handEnd.x, handEnd.y, u(2.5));
    ctx.fill();
    if (on("micrometer")) drawFocusRing(ctx, cx, cy, u(9), tokens.cyan, scale);

    // Distance between the centres: the chord, not the arc
    ctx.strokeStyle = on("distance") ? tokens.magenta : hexToRgba(tokens.magenta, 0.7);
    ctx.lineWidth = u(on("distance") ? 2.5 : 1.25);
    line([fixed, moving]);
    const dAt = at((-u(15) / arm) * (180 / Math.PI), arm);
    drawLabel(ctx, "d", dAt.x, dAt.y, {
      ...small,
      color: tokens.magenta,
      font: tokens.fontLabel,
      align: "center",
    });

    // The two balls, charged alike
    for (const p of [fixed, moving]) {
      ctx.fillStyle = tokens.textBright;
      circle(p.x, p.y, ballR);
      ctx.fill();
      if (on("charge")) drawFocusRing(ctx, p.x, p.y, ballR + u(4), tokens.cyan, scale);
    }

    // Halfway along the spiral; near one full turn that is where the needle's tail lies, so it moves off.
    const alphaDeg = angle - twist * (Math.abs(twist - 360) < 45 ? 0.42 : 0.5);
    const alphaAt = at(alphaDeg, spiralR(alphaDeg));
    drawLabel(ctx, "α", alphaAt.x, alphaAt.y, {
      ...small,
      color: tokens.amber,
      font: tokens.fontLabel,
      align: "center",
      plate: tokens.bg1,
    });

    // ---- Graph ----
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    for (const tw of TWIST_TICKS.slice(1)) line([{ x: plot.left, y: toY(tw) }, { x: plot.right, y: toY(tw) }]);
    for (const deg of ANGLE_TICKS.slice(1)) line([{ x: toX(deg), y: plot.top }, { x: toX(deg), y: plot.bottom }]);
    ctx.strokeStyle = tokens.axes;
    line([{ x: plot.left, y: plot.top }, { x: plot.left, y: plot.bottom }, { x: plot.right, y: plot.bottom }]);
    for (const tw of TWIST_TICKS) {
      drawLabel(ctx, `${tw}`, plot.left - u(6), toY(tw), { ...small, align: "right" });
    }
    for (const deg of ANGLE_TICKS) {
      drawLabel(ctx, `${deg}`, toX(deg), plot.bottom + u(11), { ...small, align: "center" });
    }

    // The inverse-square curve
    ctx.strokeStyle = hexToRgba(tokens.textDim, on("reading") ? 0.35 : 1);
    ctx.lineWidth = u(on("curve") ? 3 : 2);
    const start = 8.4;
    line(
      Array.from({ length: 121 }, (_, i) => {
        const deg = start + ((ANGLE_MAX - start) * i) / 120;
        return { x: toX(deg), y: toY(twistAtAngle(deg)) };
      }),
    );

    // Where the balance rests now
    ctx.strokeStyle = hexToRgba(tokens.amber, on("angle") || on("twist") ? 1 : 0.5);
    ctx.lineWidth = 1;
    ctx.setLineDash([u(4), u(4)]);
    line([{ x: plot.left, y: point.y }, point, { x: point.x, y: plot.bottom }]);
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.amber;
    circle(point.x, point.y, u(4));
    ctx.fill();

    // Coulomb's readings, numbered
    COULOMB_TRIALS.forEach((trial, i) => {
      const p = { x: toX(trial.angle), y: toY(totalTwist(trial)) };
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(on("reading") ? 2.5 : 1.5);
      circle(p.x, p.y, u(6.5));
      ctx.stroke();
      // The third sits on the inner side of the curve, so its number goes there.
      const inner = i === 2;
      drawLabel(ctx, `${i + 1}`, p.x + u(inner ? -14 : 9), p.y + u(inner ? 10 : -12), {
        ...small,
        color: tokens.textBright,
        align: "center",
      });
    });

    drawLabel(ctx, "α (°)", plot.left - u(6), plot.top - u(15), { ...small, color: tokens.amber });
    drawLabel(ctx, "θ (°)", plot.right, plot.bottom + u(28), { ...small, align: "right" });

    // Values under the pointer
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const deg = Math.max(start, ((pointer.x - plot.left) / (plot.right - plot.left)) * ANGLE_MAX);
      const p = { x: toX(deg), y: toY(twistAtAngle(deg)) };
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(3)]);
      line([{ x: plot.left, y: p.y }, p, { x: p.x, y: plot.bottom }]);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      circle(p.x, p.y, u(4));
      ctx.fill();
      ctx.stroke();
      const plate = { ...small, color: tokens.textBright, plate: tokens.bg1 } as const;
      drawLabel(ctx, `${twistAtAngle(deg).toFixed(0)}°`, plot.left + u(4), p.y, plate);
      drawLabel(ctx, `${deg.toFixed(1)}°`, p.x, plot.bottom - u(10), { ...plate, align: "center" });
    }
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
              { label: "θ", value: `${angle.toFixed(1)}°`, guideKey: "angle" },
              { label: "α = M + θ", value: `${twist.toFixed(1)}°`, color: "var(--color-amber)", guideKey: "twist" },
              { label: t("reading"), value: reading ? `${reading.angle}°` : "—", guideKey: "reading" },
              { label: "d", value: `${(ballDistance(angle) * 1000).toFixed(1)} mm`, color: "var(--color-magenta)", guideKey: "distance" },
              { label: "F", value: formatSi(forceFromTwist(twist, angle), "N"), guideKey: "force" },
              { label: t("charge"), value: `${(chargeFromReading(twist, angle) * 1e9).toFixed(2)} nC`, guideKey: "charge" },
              { label: "36°·(36°/θ)²", value: `${twistIfAngleWereDistance(angle).toFixed(1)}°`, guideKey: "simple" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label="M"
            ariaLabel={t("micrometer")}
            guideKey="micrometer"
            value={micrometer}
            min={0}
            max={MICROMETER_MAX}
            step={1}
            onChange={setMicrometer}
            display={`${micrometer}°`}
          />
          <LinkedRow guideKey="trial">
            <span className="text-sm text-[var(--color-fg-2)]">{t("trial")}</span>
            {COULOMB_TRIALS.map((trial, i) => (
              <Button
                key={trial.micrometer}
                active={reading === trial}
                aria-pressed={reading === trial}
                onClick={() => setMicrometer(trial.micrometer)}
              >
                {`${i + 1}: ${trial.micrometer}°`}
              </Button>
            ))}
          </LinkedRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
