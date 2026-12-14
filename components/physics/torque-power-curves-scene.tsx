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
import {
  MOTOR_RANGE,
  motorTorque,
  radPerSecond,
  shaftPower,
  type MotorKind,
} from "@/lib/physics/torque-leverage";

const RPM_MAX = 16000;
const TORQUE_TOP = 350;
const POWER_TOP = 175;
const MOTORS: readonly MotorKind[] = ["petrol", "electric"];

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

const kilowatts = (kind: MotorKind, rpm: number) =>
  shaftPower(motorTorque(kind, rpm), rpm) / 1000;

/**
 * Torque and power against speed for a petrol engine and an electric motor.
 * The shaded box under the torque curve, torque times angular velocity, has
 * the area that the lower graph plots.
 */
export function TorquePowerCurvesScene() {
  const t = useTranslations("scenes.torquePowerCurves");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.64,
    maxHeight: 430,
    minHeight: 390,
    initialWidth: 640,
    fullView: "fill",
  });
  const [kind, setKind] = useState<MotorKind>("petrol");
  const [wanted, setWanted] = useState(3000);
  // Each motor has its own range; the slider's own value is kept, so that
  // switching there and back changes nothing.
  const range = MOTOR_RANGE[kind];
  const rpm = Math.min(range.max, Math.max(range.min, wanted));
  const torque = motorTorque(kind, rpm);
  const power = kilowatts(kind, rpm);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout ---- key, torque graph, power graph, speed axis.
  const keyRow = u(26);
  const titleRow = u(24);
  const axisRows = u(42);
  const left = u(42);
  const right = width - u(24);
  const plotH = (height - keyRow - 2 * titleRow - axisRows) / 2;
  const torquePlot = { top: keyRow + titleRow, bottom: keyRow + titleRow + plotH };
  const powerPlot = { top: torquePlot.bottom + titleRow, bottom: torquePlot.bottom + titleRow + plotH };
  const toX = (n: number) => left + (n / RPM_MAX) * (right - left);
  const toRpm = (px: number) => ((px - left) / (right - left)) * RPM_MAX;
  const torqueY = (tau: number) => torquePlot.bottom - (tau / TORQUE_TOP) * plotH;
  const powerY = (kw: number) => powerPlot.bottom - (kw / POWER_TOP) * plotH;
  const plotAt = (px: number, py: number): "torque" | "power" | null => {
    if (px < left || px > right) return null;
    if (py >= torquePlot.top && py <= torquePlot.bottom) return "torque";
    return py >= powerPlot.top && py <= powerPlot.bottom ? "power" : null;
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    const plot = plotAt(px, py);
    if (!plot) return null;
    if (Math.abs(px - toX(rpm)) <= u(6)) return "speed";
    return plot;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const colors: Record<MotorKind, string> = { petrol: tokens.amber, electric: tokens.cyan };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const title = {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    } as const;

    const graphs = [
      {
        key: "torque",
        plot: torquePlot,
        toY: torqueY,
        ticks: [0, 100, 200, 300],
        value: motorTorque,
        digits: 0,
      },
      {
        key: "power",
        plot: powerPlot,
        toY: powerY,
        ticks: [0, 50, 100, 150],
        value: kilowatts,
        digits: 1,
      },
    ] as const;

    // The box torque × speed, whose area is the power
    ctx.fillStyle = hexToRgba(colors[kind], activeKey === "power" ? 0.32 : 0.18);
    ctx.fillRect(left, torqueY(torque), toX(rpm) - left, torquePlot.bottom - torqueY(torque));

    for (const g of graphs) {
      const on = activeKey === g.key;
      ctx.lineWidth = 1;
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      ctx.beginPath();
      for (const y of g.ticks) {
        ctx.moveTo(left, g.toY(y));
        ctx.lineTo(right, g.toY(y));
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.axes;
      ctx.beginPath();
      ctx.moveTo(left, g.plot.top);
      ctx.lineTo(left, g.plot.bottom);
      ctx.lineTo(right, g.plot.bottom);
      for (let n = 0; n <= RPM_MAX; n += 4000) {
        ctx.moveTo(toX(n), g.plot.bottom);
        ctx.lineTo(toX(n), g.plot.bottom + u(4));
      }
      ctx.stroke();
      for (const y of g.ticks) {
        drawLabel(ctx, String(y), left - u(6), g.toY(y), { ...small, align: "right" });
      }

      for (const motor of MOTORS) {
        const { min, max } = MOTOR_RANGE[motor];
        const chosen = motor === kind;
        ctx.strokeStyle = hexToRgba(colors[motor], chosen ? 1 : 0.45);
        ctx.lineWidth = u(chosen && on ? 3.5 : 2);
        ctx.beginPath();
        for (let i = 0; i <= 320; i++) {
          const n = min + (i / 320) * (max - min);
          const y = g.toY(g.value(motor, n));
          if (i === 0) ctx.moveTo(toX(n), y);
          else ctx.lineTo(toX(n), y);
        }
        ctx.stroke();
      }
    }

    // The chosen speed, through both graphs
    const speedOn = activeKey === "speed" || activeKey === "omega";
    ctx.strokeStyle = speedOn ? tokens.textBright : hexToRgba(tokens.textBright, 0.55);
    ctx.lineWidth = u(speedOn ? 2 : 1);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    for (const [top, plot] of [
      [torqueY(torque), torquePlot],
      [powerY(power), powerPlot],
    ] as const) {
      ctx.moveTo(toX(rpm), top);
      ctx.lineTo(toX(rpm), plot.bottom);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = colors[kind];
    for (const y of [torqueY(torque), powerY(power)]) {
      ctx.beginPath();
      ctx.arc(toX(rpm), y, u(5), 0, Math.PI * 2);
      ctx.fill();
    }

    // Axis text
    for (let n = 0; n <= RPM_MAX; n += 4000) {
      drawLabel(ctx, String(n), toX(n), powerPlot.bottom + u(13), { ...small, align: "center" });
    }
    drawLabel(ctx, t("speedAxis"), (left + right) / 2, powerPlot.bottom + u(30), {
      ...small,
      align: "center",
      direction: "inherit",
    });

    // Measurement at the pointer, for the chosen motor
    const under = pointer && plotAt(pointer.x, pointer.y);
    if (pointer && under) {
      const g = graphs.find((x) => x.key === under)!;
      const n = Math.min(range.max, Math.max(range.min, toRpm(pointer.x)));
      const value = g.value(kind, n);
      const x = toX(n);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(left, g.toY(value));
      ctx.lineTo(x, g.toY(value));
      ctx.lineTo(x, g.plot.bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = colors[kind];
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(x, g.toY(value), u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
      drawLabel(ctx, value.toFixed(g.digits), left - u(2), g.toY(value), {
        ...plate,
        color: colors[kind],
        align: "right",
      });
      drawLabel(ctx, n.toFixed(0), x, powerPlot.bottom + u(13), {
        ...plate,
        color: tokens.textBright,
        align: "center",
      });
    }

    // Key and titles
    let x = u(8);
    for (const motor of MOTORS) {
      ctx.fillStyle = colors[motor];
      ctx.fillRect(x, keyRow / 2 - u(1.5), u(14), u(3));
      const box = drawLabel(ctx, t(motor), x + u(19), keyRow / 2, {
        ...title,
        font: tokens.fontHudSmall,
        color: colors[motor],
      });
      x = box.x + box.width + u(16);
    }
    drawLabel(ctx, t("torqueAxis"), u(8), torquePlot.top - titleRow / 2 - u(1), title);
    drawLabel(ctx, t("powerAxis"), u(8), powerPlot.top - titleRow / 2 + u(2), title);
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
              { label: t("torque"), value: `${torque.toFixed(0)} N·m`, guideKey: "torque" },
              {
                label: t("omega"),
                value: `ω = ${radPerSecond(rpm).toFixed(0)} rad/s`,
                guideKey: "omega",
              },
              { label: t("power"), value: `${power.toFixed(1)} kW`, guideKey: "power" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="motor">
            {MOTORS.map((m) => (
              <Button key={m} active={kind === m} aria-pressed={kind === m} onClick={() => setKind(m)}>
                {t(m)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={rpm}
            min={range.min}
            max={range.max}
            step={100}
            onChange={setWanted}
            display={`${rpm} ${t("rpmUnit")}`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
