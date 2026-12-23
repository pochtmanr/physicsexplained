"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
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
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { flywheelState, type AfterMotor, type SpinState } from "@/lib/physics/spin-up";

/** The motor runs for the first half of the run, seconds. */
const MOTOR_TIME = 3;
const DURATION = 6;
const T_TICKS = [0, 1, 2, 3, 4, 5, 6];
/** Greatest torque on the slider, N·m; the torque arrow is longest there. */
const TORQUE_MAX = 8;

/** Axes are fixed, so a gentler push gives a lower curve, not a new scale. */
const GRAPHS = [
  { key: "alpha", field: "alpha", title: "α (rad/s²)", min: -4.5, max: 4.5, ticks: [-4, 0, 4], digits: 2 },
  { key: "omega", field: "omega", title: "ω (rad/s)", min: 0, max: 13, ticks: [0, 6, 12], digits: 2 },
  { key: "theta", field: "theta", title: "θ (rad)", min: 0, max: 58, ticks: [0, 25, 50], digits: 1 },
] as const;
type GraphKey = (typeof GRAPHS)[number]["key"];

const AFTER = ["coast", "brake"] as const;

/** Rounded, with a true minus sign and no "−0". */
const signed = (v: number, digits: number) => (Number(v.toFixed(digits)) || 0).toFixed(digits).replace("-", "−");

function AfterRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.09b — a flywheel at rest gets a constant torque for three seconds, then
 * coasts or is braked. Beside it α, ω and θ against time: a step, a straight
 * ramp and a parabola.
 */
export function AngularAccelerationScene() {
  const t = useTranslations("scenes.angularAcceleration");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.5,
    maxHeight: 460,
    minHeight: 460,
    initialWidth: 640,
    fullView: "fill",
  });
  const [torque, setTorque] = useState(4);
  const [inertia, setInertia] = useState(2);
  const [after, setAfter] = useState<AfterMotor>("coast");

  const stateAt = (time: number): SpinState => flywheelState(time, torque, inertia, MOTOR_TIME, after);

  // ---- Layout: wheel beside the graphs, or above them when narrow ----
  const u = (n: number) => n * tokens.scale;
  const wide = width >= u(500);
  const wheelW = wide ? width * 0.4 : width;
  const wheelH = wide ? height : height * 0.33;
  const cx = wheelW / 2;
  const cy = wheelH / 2;
  // Room outside the rim for the torque arrow and its label.
  const wheelR = Math.max(u(28), Math.min(wheelW / 2 - u(26), wheelH / 2 - u(34)));
  // A heavier flywheel has a thicker rim.
  const rim = wheelR * (0.06 + 0.05 * inertia);
  const arrowR = wheelR + u(11);
  const markR = wheelR - rim / 2;

  const left = (wide ? wheelW : 0) + u(38);
  const right = width - u(16);
  const areaTop = wide ? u(4) : wheelH;
  const titleRow = u(20);
  const axisRow = u(34);
  const plotH = (height - areaTop - GRAPHS.length * titleRow - axisRow) / GRAPHS.length;
  const topOf = (i: number) => areaTop + (i + 1) * titleRow + i * plotH;
  const toX = (time: number) => left + (time / DURATION) * (right - left);
  const toY = (i: number, value: number) => {
    const { min, max } = GRAPHS[i];
    return topOf(i) + plotH * (1 - (value - min) / (max - min));
  };
  const graphAt = (x: number, y: number) =>
    x < left || x > right ? -1 : GRAPHS.findIndex((_, i) => y >= topOf(i) - titleRow / 2 && y <= topOf(i) + plotH);

  const markAt = (theta: number) => ({
    x: cx + markR * Math.cos(-theta),
    y: cy + markR * Math.sin(-theta),
  });

  const hover = useSceneHover(canvasRef, (x, y) => {
    const mark = markAt(stateAt(playback.getTime()).theta);
    if (Math.hypot(x - mark.x, y - mark.y) <= u(12)) return "theta";
    const dist = Math.hypot(x - cx, y - cy);
    if (Math.abs(dist - arrowR) <= u(8)) return "torque";
    if (dist <= wheelR && dist >= wheelR - rim) return "inertia";
    if (dist < wheelR) return "omega";
    const i = graphAt(x, y);
    return i < 0 ? null : GRAPHS[i].key;
  });
  const { activeKey, pointer } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (key: string) => activeKey === key;
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const now = stateAt(time);
      const colors: Record<GraphKey, string> = {
        alpha: tokens.purple,
        omega: tokens.amber,
        theta: tokens.cyan,
      };
      const line = (ax: number, ay: number, bx: number, by: number) => {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      };

      // ---- Flywheel, turning anticlockwise ----
      ctx.strokeStyle = on("inertia") ? tokens.cyan : tokens.textMute;
      ctx.lineWidth = rim;
      ctx.beginPath();
      ctx.arc(cx, cy, wheelR - rim / 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = on("omega") ? colors.omega : tokens.textDim;
      ctx.lineWidth = u(on("omega") ? 3 : 2);
      for (let k = 0; k < 4; k++) {
        const angle = -now.theta + (k * Math.PI) / 2;
        line(cx, cy, cx + (wheelR - rim) * Math.cos(angle), cy + (wheelR - rim) * Math.sin(angle));
      }
      ctx.fillStyle = tokens.textDim;
      ctx.beginPath();
      ctx.arc(cx, cy, u(4), 0, Math.PI * 2);
      ctx.fill();
      const mark = markAt(now.theta);
      ctx.fillStyle = colors.theta;
      ctx.beginPath();
      ctx.arc(mark.x, mark.y, u(5), 0, Math.PI * 2);
      ctx.fill();
      if (on("theta")) drawFocusRing(ctx, mark.x, mark.y, u(10), colors.theta, tokens.scale);

      // Torque: an arc outside the rim, longer for a larger torque.
      if (now.alpha !== 0) {
        const span = 0.35 + 1.25 * (torque / TORQUE_MAX);
        const mid = -Math.PI / 2;
        const sign = now.alpha > 0 ? -1 : 1; // canvas angle grows clockwise
        const from = mid - (sign * span) / 2;
        const to = mid + (sign * span) / 2;
        ctx.strokeStyle = tokens.magenta;
        ctx.lineWidth = u(on("torque") ? 4 : 2.5);
        ctx.beginPath();
        ctx.arc(cx, cy, arrowR, from, to, sign < 0);
        ctx.stroke();
        const tipX = cx + arrowR * Math.cos(to);
        const tipY = cy + arrowR * Math.sin(to);
        const dirX = -Math.sin(to) * sign;
        const dirY = Math.cos(to) * sign;
        drawArrow(ctx, tipX, tipY, tipX + dirX * u(9), tipY + dirY * u(9), tokens.magenta, u(2.5), u(9));
        drawLabel(ctx, "τ", cx, cy - arrowR - u(9), {
          bounds,
          color: tokens.magenta,
          font: tokens.fontHudLarge,
          align: "center",
        });
      }

      // ---- Graphs ----
      const focus = GRAPHS.some((g) => g.key === activeKey);
      const cursor = toX(time);
      GRAPHS.forEach((graph, i) => {
        const color = colors[graph.key];
        const f = (at: number) => stateAt(at)[graph.field];
        const bottom = topOf(i) + plotH;
        ctx.lineWidth = 1;
        for (const value of graph.ticks) {
          ctx.strokeStyle = value === 0 ? tokens.axes : tokens.grid;
          line(left, toY(i, value), right, toY(i, value));
          drawLabel(ctx, signed(value, 0), left - u(6), toY(i, value), { ...small, align: "right" });
        }
        ctx.strokeStyle = tokens.axes;
        line(left, topOf(i), left, bottom);
        drawLabel(ctx, graph.title, left, topOf(i) - titleRow / 2, { bounds, color, font: tokens.fontLabel });

        ctx.strokeStyle = focus && !on(graph.key) ? hexToRgba(color, 0.35) : color;
        ctx.lineWidth = u(on(graph.key) ? 3 : 2);
        if (graph.key === "alpha") {
          // Two flat pieces: the torque switches at once.
          const first = f(0);
          const second = f(MOTOR_TIME);
          line(toX(0), toY(i, first), toX(MOTOR_TIME), toY(i, first));
          line(toX(MOTOR_TIME), toY(i, second), toX(DURATION), toY(i, second));
          ctx.setLineDash([u(2), u(3)]);
          line(toX(MOTOR_TIME), toY(i, first), toX(MOTOR_TIME), toY(i, second));
          ctx.setLineDash([]);
        } else {
          ctx.beginPath();
          for (let k = 0; k <= 60; k++) {
            const at = (k / 60) * DURATION;
            if (k === 0) ctx.moveTo(toX(at), toY(i, f(at)));
            else ctx.lineTo(toX(at), toY(i, f(at)));
          }
          ctx.stroke();
        }

        // Moment the motor stops, and the time now.
        ctx.strokeStyle = on("after") ? tokens.magenta : hexToRgba(tokens.magenta, 0.4);
        ctx.lineWidth = u(on("after") ? 1.75 : 1);
        ctx.setLineDash([u(2), u(4)]);
        line(toX(MOTOR_TIME), topOf(i), toX(MOTOR_TIME), bottom);
        ctx.strokeStyle = on("scrub") ? tokens.cyan : tokens.axes;
        ctx.lineWidth = u(on("scrub") ? 1.75 : 1);
        ctx.setLineDash([u(3), u(3)]);
        line(cursor, topOf(i), cursor, bottom);
        ctx.setLineDash([]);
        // The step at the end of a braked run is not part of the graph.
        const shown = graph.key === "alpha" && time >= DURATION ? f(DURATION - 1e-6) : now[graph.field];
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(cursor, toY(i, shown), u(4), 0, Math.PI * 2);
        ctx.fill();

        // Measurement at the pointer.
        if (pointer && graphAt(pointer.x, pointer.y) === i) {
          const at = ((pointer.x - left) / (right - left)) * DURATION;
          const value = f(Math.min(at, DURATION - 1e-6));
          const y = toY(i, value);
          ctx.strokeStyle = tokens.textBright;
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          line(left, y, pointer.x, y);
          line(pointer.x, y, pointer.x, bottom);
          ctx.setLineDash([]);
          ctx.fillStyle = tokens.bg1;
          ctx.strokeStyle = color;
          ctx.lineWidth = u(2);
          ctx.beginPath();
          ctx.arc(pointer.x, y, u(4.5), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          const plate = { ...small, plate: tokens.bg1, scale: tokens.scale } as const;
          drawLabel(ctx, signed(value, graph.digits), left - u(2), y, { ...plate, color, align: "right" });
          drawLabel(ctx, `${at.toFixed(2)} s`, pointer.x, bottom - u(3), {
            ...plate,
            color: tokens.textBright,
            align: "center",
            baseline: "bottom",
          });
        }
      });

      const axisY = topOf(GRAPHS.length - 1) + plotH;
      for (const tick of T_TICKS) {
        drawLabel(ctx, String(tick), toX(tick), axisY + u(11), { ...small, align: "center" });
      }
      drawLabel(ctx, "t (s)", (left + right) / 2, axisY + u(25), {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        align: "center",
      });
    },
  });

  const now = stateAt(playback.time);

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
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: "α", value: `${signed(now.alpha, 2)} rad/s²`, color: "var(--color-purple)", guideKey: "alpha" },
              { label: "ω", value: `${signed(now.omega, 2)} rad/s`, color: "var(--color-amber)", guideKey: "omega" },
              { label: "θ", value: `${now.theta.toFixed(1)} rad`, color: "var(--color-cyan)", guideKey: "theta" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("torque")}
            guideKey="torque"
            value={torque}
            min={1}
            max={TORQUE_MAX}
            step={0.5}
            onChange={setTorque}
            display={`${torque.toFixed(1)} N·m`}
          />
          <SceneSlider
            label={t("inertia")}
            guideKey="inertia"
            value={inertia}
            min={2}
            max={6}
            step={0.5}
            onChange={setInertia}
            display={`${inertia.toFixed(1)} kg·m²`}
          />
          <AfterRow guideKey="after">
            <span className="text-sm text-[var(--color-fg-2)]">{t("after")}</span>
            {AFTER.map((key) => (
              <Button key={key} active={after === key} aria-pressed={after === key} onClick={() => setAfter(key)}>
                {t(key)}
              </Button>
            ))}
          </AfterRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
