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
import {
  brakingAt,
  kineticEnergyOf,
  matchedSpeed,
  momentumOf,
  stoppingDistance,
  stoppingTime,
  type Mover,
} from "@/lib/physics/momentum-stopping";

/** The light puck: 6 kg·m/s and 18 J. */
const LIGHT: Mover = { mass: 1, speed: 6 };
/** Axes wide enough for every setting: 3 N and 6 kg give 6 m and 4.9 s. */
const D_MAX = 6;
const T_AXIS = 5;
const V_MAX = 6.5;
const MAX_HEIGHT = 420;

const KEYS = ["light", "heavy"] as const;
type PuckKey = (typeof KEYS)[number];

function MatchRow({ children }: { children: React.ReactNode }) {
  const { props } = useFigureLinkTarget("match", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A light and a heavy puck braked by the same force. Given equal momenta they
 * stop at the same moment; given equal kinetic energies, at the same place.
 */
export function MomentumStoppingScene() {
  const t = useTranslations("scenes.momentumStopping");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: MAX_HEIGHT,
    minHeight: 380,
    initialWidth: 640,
    fullView: "fill",
  });
  const [match, setMatch] = useState<"momentum" | "energy">("momentum");
  const [heavyMass, setHeavyMass] = useState(4);
  const [force, setForce] = useState(3);
  const pucks: Record<PuckKey, Mover> = {
    light: LIGHT,
    heavy: { mass: heavyMass, speed: matchedSpeed(heavyMass, LIGHT, match) },
  };
  const times = {
    light: stoppingTime(pucks.light, force),
    heavy: stoppingTime(pucks.heavy, force),
  };
  const distances = {
    light: stoppingDistance(pucks.light, force),
    heavy: stoppingDistance(pucks.heavy, force),
  };

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;

  // ---- Layout ---- two lanes with a ruler, then speed against time.
  const left = u(44);
  const right = width - u(24);
  const nameRow = u(22);
  const tickRow = u(24);
  const titleRow = u(24);
  const laneH = nameRow + o(26);
  const laneY = (i: number) => u(4) + i * laneH + nameRow + o(13);
  const rulerY = u(4) + 2 * laneH + u(4);
  const plot = { top: rulerY + tickRow + titleRow, bottom: height - tickRow };
  const toD = (d: number) => left + (d / D_MAX) * (right - left);
  const toX = (time: number) => left + (time / T_AXIS) * (right - left);
  const toY = (v: number) => plot.bottom - (v / V_MAX) * (plot.bottom - plot.top);
  const toTime = (px: number) => ((px - left) / (right - left)) * T_AXIS;
  const radius = (key: PuckKey) => Math.min(o(12), o(7) * Math.cbrt(pucks[key].mass));
  const inPlot = (px: number, py: number) =>
    px >= left && px <= right && py >= plot.top && py <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    if (inPlot(px, py)) {
      const time = toTime(px);
      const gap = (key: PuckKey) =>
        Math.abs(py - toY(brakingAt(time, pucks[key], force).speed));
      const near = KEYS.filter((k) => time <= times[k] && gap(k) <= reach);
      return near.sort((a, b) => gap(a) - gap(b))[0] ?? null;
    }
    if (Math.abs(py - plot.bottom - tickRow / 2) <= tickRow / 2) return "time";
    if (py >= rulerY && py <= rulerY + tickRow) return "distance";
    if (py < rulerY) return py < u(4) + laneH ? "light" : "heavy";
    return null;
  });
  const focus = KEYS.find((k) => k === activeKey) ?? (activeKey === "mass" ? "heavy" : null);

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: Math.max(times.light, times.heavy) + 0.3,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const colors: Record<PuckKey, string> = { light: tokens.amber, heavy: tokens.cyan };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;

      // ---- Lanes ----
      const distanceFocus = activeKey === "distance";
      KEYS.forEach((key, i) => {
        const y = laneY(i);
        const x = toD(brakingAt(now, pucks[key], force).distance);
        ctx.strokeStyle = hexToRgba(tokens.axes, 0.6);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(right, y);
        ctx.stroke();
        // Where it will stop
        ctx.strokeStyle = colors[key];
        ctx.lineWidth = u(distanceFocus ? 3 : 1.5);
        ctx.setLineDash([u(3), u(3)]);
        ctx.beginPath();
        ctx.moveTo(toD(distances[key]), y - o(13));
        ctx.lineTo(toD(distances[key]), y + o(13));
        ctx.stroke();
        ctx.setLineDash([]);
        // The way covered so far
        ctx.lineWidth = u(distanceFocus ? 4 : 2.5);
        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = colors[key];
        ctx.beginPath();
        ctx.arc(x, y, radius(key), 0, Math.PI * 2);
        ctx.fill();
        if (focus === key) drawFocusRing(ctx, x, y, radius(key) + u(5), colors[key], scale);
        const box = drawLabel(ctx, t(key), u(8), y - o(13) - nameRow / 2, {
          bounds,
          color: colors[key],
          font: tokens.fontHud,
          direction: "inherit",
        });
        drawLabel(
          ctx,
          `${pucks[key].mass.toFixed(1)} kg, ${pucks[key].speed.toFixed(1)} m/s`,
          box.x + box.width + u(12),
          y - o(13) - nameRow / 2,
          { ...small },
        );
      });

      // Ruler
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(left, rulerY);
      ctx.lineTo(right, rulerY);
      for (let d = 0; d <= D_MAX; d++) {
        ctx.moveTo(toD(d), rulerY);
        ctx.lineTo(toD(d), rulerY + u(4));
      }
      ctx.stroke();
      for (let d = 0; d <= D_MAX; d++) {
        drawLabel(ctx, d === D_MAX ? `${d} m` : String(d), toD(d), rulerY + tickRow * 0.6, {
          ...small,
          align: "center",
        });
      }

      // ---- Speed against time ----
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      ctx.beginPath();
      for (const v of [2, 4, 6]) {
        ctx.moveTo(left, toY(v));
        ctx.lineTo(right, toY(v));
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.axes;
      ctx.beginPath();
      ctx.moveTo(left, plot.top);
      ctx.lineTo(left, plot.bottom);
      ctx.lineTo(right, plot.bottom);
      ctx.stroke();
      for (const v of [0, 2, 4, 6]) {
        drawLabel(ctx, String(v), left - u(6), toY(v), { ...small, align: "right" });
      }
      for (let s = 0; s <= T_AXIS; s++) {
        drawLabel(ctx, s === T_AXIS ? `${s} s` : String(s), toX(s), plot.bottom + tickRow * 0.6, {
          ...small,
          align: "center",
        });
      }
      drawLabel(ctx, t("speedAxis"), u(8), plot.top - titleRow / 2, {
        bounds,
        color: tokens.textDim,
        font: tokens.fontLabel,
        direction: "inherit",
      });
      for (const key of KEYS) {
        const alpha = focus !== null && focus !== key ? 0.35 : 1;
        const v0 = pucks[key].speed;
        // The area under the line is the distance.
        ctx.fillStyle = hexToRgba(colors[key], (distanceFocus ? 0.3 : 0.1) * alpha);
        ctx.beginPath();
        ctx.moveTo(toX(0), toY(v0));
        ctx.lineTo(toX(times[key]), toY(0));
        ctx.lineTo(toX(0), toY(0));
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = hexToRgba(colors[key], alpha);
        ctx.lineWidth = u(focus === key ? 3 : 2);
        ctx.beginPath();
        ctx.moveTo(toX(0), toY(v0));
        ctx.lineTo(toX(times[key]), toY(0));
        ctx.stroke();
        const at = brakingAt(now, pucks[key], force);
        ctx.fillStyle = hexToRgba(colors[key], alpha);
        ctx.beginPath();
        ctx.arc(toX(Math.min(now, times[key])), toY(at.speed), u(4.5), 0, Math.PI * 2);
        ctx.fill();
        if (activeKey === "time") {
          drawFocusRing(ctx, toX(times[key]), toY(0), u(8), colors[key], scale);
        }
      }

      // Cursor
      const scrubFocused = activeKey === "scrub";
      ctx.strokeStyle = scrubFocused ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(scrubFocused ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      ctx.beginPath();
      ctx.moveTo(toX(now), plot.top);
      ctx.lineTo(toX(now), plot.bottom);
      ctx.stroke();
      ctx.setLineDash([]);

      // Measurement at the pointer
      if (pointer && (activeKey === "light" || activeKey === "heavy") && inPlot(pointer.x, pointer.y)) {
        const time = toTime(pointer.x);
        const { speed } = brakingAt(time, pucks[activeKey], force);
        const y = toY(speed);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(pointer.x, y);
        ctx.lineTo(pointer.x, plot.bottom);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = colors[activeKey];
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
        drawLabel(ctx, `${speed.toFixed(1)} m/s`, pointer.x + u(10), Math.max(y - u(12), plot.top + u(8)), {
          ...plate,
          color: colors[activeKey],
        });
        drawLabel(ctx, `${time.toFixed(2)} s`, pointer.x, plot.bottom + tickRow * 0.6, {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    },
  });

  const amounts = (key: PuckKey) =>
    `${momentumOf(pucks[key]).toFixed(1)} kg·m/s, ${kineticEnergyOf(pucks[key]).toFixed(1)} J`;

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
              {
                label: t("light"),
                value: amounts("light"),
                color: "var(--color-amber)",
                guideKey: "light",
              },
              {
                label: t("heavy"),
                value: amounts("heavy"),
                color: "var(--color-cyan)",
                guideKey: "heavy",
              },
              {
                label: t("time"),
                value: `${times.light.toFixed(2)} s | ${times.heavy.toFixed(2)} s`,
                guideKey: "time",
              },
              {
                label: t("distance"),
                value: `${distances.light.toFixed(2)} m | ${distances.heavy.toFixed(2)} m`,
                guideKey: "distance",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <MatchRow>
            {(["momentum", "energy"] as const).map((by) => (
              <Button
                key={by}
                active={match === by}
                aria-pressed={match === by}
                onClick={() => setMatch(by)}
              >
                {t(by === "momentum" ? "sameMomentum" : "sameEnergy")}
              </Button>
            ))}
          </MatchRow>
          <SceneSlider
            label={t("mass")}
            guideKey="mass"
            value={heavyMass}
            min={2}
            max={6}
            step={0.5}
            onChange={setHeavyMass}
            display={`${heavyMass.toFixed(1)} kg`}
          />
          <SceneSlider
            label={t("force")}
            guideKey="force"
            value={force}
            min={3}
            max={6}
            step={0.5}
            onChange={setForce}
            display={`${force.toFixed(1)} N`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
