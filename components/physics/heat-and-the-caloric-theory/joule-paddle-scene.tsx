"use client";

import { useRef, useState, type ReactNode } from "react";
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
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { useFigureLinkTarget } from "@/components/physics/_shared/figure-link";
import {
  JOULE_1850,
  JOULE_FALL_M,
  JOULE_THERMOMETER_STEP_K,
  JOULE_WATER_KG,
  JOULE_WEIGHTS_KG,
  heatInCalories,
  joulesPerCalorieFromReading,
  paddleRise,
  paddleWaterEquivalent,
  paddleWork,
  thermometerReading,
  type PaddleRun,
} from "@/lib/physics/thermodynamics/heat-from-work";

/** Inline height cap; the apparatus grows past it in full view. */
const MAX_HEIGHT = 380;
/** Scene seconds for one descent and for winding the weights back up. */
const FALL_SECONDS = 0.6;
const WIND_SECONDS = 0.2;
const CYCLE_SECONDS = FALL_SECONDS + WIND_SECONDS;
/** Tallest fall the slider allows, m: the height of the drawn track. */
const MAX_FALL_M = 2;
/** Full-scale values for the drawn thermometer, K. */
const THERMOMETER_SCALES = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2];

/** Descents finished at scene time `time`, and where the weights are in the current one (0 top, 1 floor). */
function runAt(time: number, drops: number): { done: number; position: number } {
  const cycle = Math.min(drops - 1, Math.floor(time / CYCLE_SECONDS));
  const phase = time - cycle * CYCLE_SECONDS;
  if (phase <= FALL_SECONDS) {
    const fraction = Math.max(0, phase / FALL_SECONDS);
    return { done: cycle + fraction, position: fraction };
  }
  // After the last descent the weights stay on the floor.
  if (cycle === drops - 1) return { done: drops, position: 1 };
  return { done: cycle + 1, position: Math.max(0, 1 - (phase - FALL_SECONDS) / WIND_SECONDS) };
}

function ResetRow({ children }: { children: ReactNode }) {
  const { props } = useFigureLinkTarget("reset", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * FIG.02b — Joule's paddle wheel (Phil. Trans. 140, 1850). Two weights fall
 * and turn a paddle in a vessel of water; they are wound up and let fall
 * again, up to twenty times. The work is counted from the weights, the heat
 * from the thermometer, which shows nothing finer than 1/200 °F, and their
 * ratio is the mechanical equivalent of heat as the experiment gives it.
 */
export function JoulePaddleScene() {
  const t = useTranslations("scenes.joulePaddle");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: MAX_HEIGHT,
    minHeight: 280,
    initialWidth: 640,
    fullView: "fill",
  });
  const [weightsKg, setWeightsKg] = useState(JOULE_WEIGHTS_KG);
  const [fallM, setFallM] = useState(JOULE_FALL_M);
  const [drops, setDrops] = useState<number>(JOULE_1850.drops);
  const [waterKg, setWaterKg] = useState(JOULE_WATER_KG);

  const duration = (drops - 1) * CYCLE_SECONDS + FALL_SECONDS;
  const runFor = (done: number): PaddleRun => ({ weightsKg, fallM, drops: done, waterKg });
  const finalRise = paddleRise(runFor(drops));
  const fullScale = THERMOMETER_SCALES.find((s) => s >= finalRise * 1.05) ?? 2;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;

  // Layout: the vessel in the middle, a pulley and a weight on each side.
  const cx = width / 2;
  const span = Math.min(width * 0.33, o(200));
  const pulleyY = u(14) + o(10);
  const pulleyR = o(7);
  const floorY = height - u(16);
  const weightW = o(14 + weightsKg * 0.5);
  const weightH = weightW * 0.8;
  const trackTop = pulleyY + o(26);
  const trackLen = floorY - weightH - trackTop;
  /** Top edge of a weight when it is `position` of the way down (0 top, 1 floor). */
  const weightYAt = (position: number) => floorY - weightH - (1 - position) * (fallM / MAX_FALL_M) * trackLen;
  const vesselW = Math.min(width * 0.3, o(120));
  const vesselH = Math.min((floorY - pulleyY) * 0.5, o(110));
  const vesselX = cx - vesselW / 2;
  const vesselY = floorY - vesselH - o(8);
  const thermoX = cx + vesselW / 2 + o(14);
  const thermoTop = vesselY - o(24);
  const thermoBot = vesselY + vesselH - o(10);
  const markX = cx - span - pulleyR - weightW / 2 - u(8);

  const timeRef = useRef(0);
  const hover = useSceneHover(canvasRef, (px, py) => {
    if (Math.abs(px - thermoX) <= u(9) && py >= thermoTop - u(16) && py <= thermoBot + o(8)) return "reading";
    if (px >= vesselX && px <= vesselX + vesselW && py >= vesselY && py <= vesselY + vesselH) return "heat";
    const wy = weightYAt(runAt(timeRef.current, drops).position);
    for (const side of [-1, 1]) {
      const wx = cx + side * (span + pulleyR);
      if (Math.abs(px - wx) <= weightW / 2 + u(6) && py >= wy - u(6) && py <= wy + weightH + u(6)) return "work";
    }
    if (Math.abs(px - markX) <= u(10) && py >= weightYAt(0) && py <= floorY) return "fall";
    return null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration,
    draw: (time) => {
      timeRef.current = time;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const { done, position } = runAt(time, drops);
      const reading = thermometerReading(paddleRise(runFor(done)));
      const weightY = weightYAt(position);

      // Floor.
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(u(6), floorY);
      ctx.lineTo(width - u(6), floorY);
      ctx.stroke();

      // Strings: pulley to roller, pulley to weight.
      const rollerY = pulleyY;
      ctx.strokeStyle = tokens.textLabel;
      ctx.lineWidth = u(1);
      for (const side of [-1, 1]) {
        const px = cx + side * span;
        ctx.beginPath();
        ctx.moveTo(cx + side * o(7), rollerY);
        ctx.lineTo(px, pulleyY - pulleyR);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(px + side * pulleyR, pulleyY);
        ctx.lineTo(px + side * pulleyR, weightY);
        ctx.stroke();
      }

      // Pulleys.
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(cx + side * span, pulleyY, pulleyR, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Weights.
      const workFocused = activeKey === "work" || activeKey === "weights";
      for (const side of [-1, 1]) {
        const wx = cx + side * (span + pulleyR);
        ctx.fillStyle = hexToRgba(tokens.cyan, 0.75);
        ctx.fillRect(wx - weightW / 2, weightY, weightW, weightH);
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(1);
        ctx.strokeRect(wx - weightW / 2, weightY, weightW, weightH);
        if (workFocused) {
          drawFocusRing(ctx, wx, weightY + weightH / 2, weightW * 0.75 + u(4), tokens.cyan, scale);
        }
      }

      // The height of one descent, beside the weight.
      const fallFocused = activeKey === "fall";
      const startBottom = weightYAt(0) + weightH;
      ctx.strokeStyle = fallFocused ? tokens.cyan : tokens.textLabel;
      ctx.lineWidth = fallFocused ? u(2) : u(1);
      ctx.beginPath();
      ctx.moveTo(markX, startBottom);
      ctx.lineTo(markX, floorY);
      ctx.moveTo(markX - u(3), startBottom);
      ctx.lineTo(markX + u(3), startBottom);
      ctx.stroke();

      // Axis from the roller down into the vessel.
      const paddleTop = vesselY + vesselH * 0.22;
      const paddleBot = vesselY + vesselH * 0.86;
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(cx, rollerY);
      ctx.lineTo(cx, paddleBot);
      ctx.stroke();
      ctx.fillStyle = tokens.textDim;
      ctx.fillRect(cx - o(7), rollerY - o(6), o(14), o(12));

      // Vessel on its stool, water inside.
      const heatFocused = activeKey === "heat" || activeKey === "water";
      ctx.fillStyle = tokens.gridHeavy;
      ctx.fillRect(vesselX + vesselW * 0.1, vesselY + vesselH, vesselW * 0.8, o(8));
      ctx.fillStyle = hexToRgba(tokens.blue, 0.25);
      ctx.fillRect(vesselX, vesselY + vesselH * 0.08, vesselW, vesselH * 0.92);
      ctx.strokeStyle = heatFocused ? tokens.amber : tokens.axes;
      ctx.lineWidth = heatFocused ? u(2) : u(1.5);
      ctx.strokeRect(vesselX, vesselY, vesselW, vesselH);

      // Paddle: four arms seen from the side, turning about the vertical axis.
      const paddleR = vesselW * 0.4;
      const angle = done * fallM * 5;
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.25);
      for (let k = 0; k < 4; k++) {
        const a = angle + (k * Math.PI) / 2;
        const reach = paddleR * Math.cos(a);
        ctx.globalAlpha = 0.45 + 0.45 * Math.max(0, Math.sin(a));
        ctx.strokeRect(Math.min(cx, cx + reach), paddleTop, Math.abs(reach), paddleBot - paddleTop);
      }
      ctx.globalAlpha = 1;

      // Thermometer: the column rises in steps of 1/200 °F.
      const readingFocused = activeKey === "reading";
      const column = Math.min(1, reading / fullScale);
      ctx.strokeStyle = readingFocused ? tokens.textBright : tokens.textLabel;
      ctx.lineWidth = u(1);
      ctx.strokeRect(thermoX - o(2.5), thermoTop, o(5), thermoBot - thermoTop);
      for (let i = 0; i <= 5; i++) {
        const y = thermoBot - (i / 5) * (thermoBot - thermoTop);
        ctx.beginPath();
        ctx.moveTo(thermoX + o(2.5), y);
        ctx.lineTo(thermoX + o(6), y);
        ctx.stroke();
      }
      ctx.fillStyle = tokens.red;
      ctx.fillRect(thermoX - o(1.5), thermoBot - column * (thermoBot - thermoTop), o(3), column * (thermoBot - thermoTop));
      ctx.beginPath();
      ctx.arc(thermoX, thermoBot + o(4), o(5), 0, Math.PI * 2);
      ctx.fill();
      if (readingFocused) drawFocusRing(ctx, thermoX, thermoBot + o(4), o(5) + u(5), tokens.red, scale);

      // Labels after the drawing.
      drawLabel(ctx, `${Math.round(fullScale * 1000)} mK`, thermoX, thermoTop - u(9), {
        bounds,
        color: readingFocused ? tokens.textBright : tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
      });
      drawLabel(ctx, "h", markX, (startBottom + floorY) / 2, {
        bounds,
        color: fallFocused ? tokens.cyan : tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
        plate: tokens.bg,
        scale,
      });
    },
  });

  const now = runAt(playback.time, drops);
  const run = runFor(now.done);
  const work = paddleWork(run);
  const reading = thermometerReading(paddleRise(run));
  const calories = heatInCalories(paddleWaterEquivalent(run), reading);
  const ratio = joulesPerCalorieFromReading(run);
  const isJouleRun =
    weightsKg === JOULE_WEIGHTS_KG && fallM === JOULE_FALL_M && drops === JOULE_1850.drops && waterKg === JOULE_WATER_KG;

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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("speed")} noteKey="speed" />
          <SceneReadout
            items={[
              {
                label: t("descents"),
                value: t("count", { done: Math.floor(now.done + 1e-9), total: drops }),
                guideKey: "descents",
              },
              { label: "W", value: `${work.toFixed(0)} J`, color: "var(--color-cyan)", guideKey: "work" },
              {
                label: "ΔT",
                value: `${(reading * 1000).toFixed(1)} mK`,
                color: "var(--color-red)",
                guideKey: "reading",
              },
              { label: "Q", value: `${calories.toFixed(0)} cal`, guideKey: "heat" },
              {
                label: "W/Q",
                value: ratio === null ? "—" : `${ratio.toFixed(2)} J/cal`,
                color: "var(--color-mint)",
                guideKey: "ratio",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("weights")}
            guideKey="weights"
            value={weightsKg}
            min={5}
            max={40}
            step={0.5}
            onChange={setWeightsKg}
            display={`${weightsKg.toFixed(1)} kg`}
          />
          <SceneSlider
            label={t("fall")}
            guideKey="fall"
            value={fallM}
            min={0.5}
            max={MAX_FALL_M}
            step={0.05}
            onChange={setFallM}
            display={`${fallM.toFixed(2)} m`}
          />
          <SceneSlider
            label={t("drops")}
            guideKey="drops"
            value={drops}
            min={1}
            max={20}
            step={1}
            onChange={setDrops}
            display={String(drops)}
          />
          <SceneSlider
            label={t("water")}
            guideKey="water"
            value={waterKg}
            min={3}
            max={9}
            step={0.5}
            onChange={setWaterKg}
            display={`${waterKg.toFixed(2)} kg`}
          />
          <ResetRow>
            <Button
              active={isJouleRun}
              aria-pressed={isJouleRun}
              onClick={() => {
                setWeightsKg(JOULE_WEIGHTS_KG);
                setFallM(JOULE_FALL_M);
                setDrops(JOULE_1850.drops);
                setWaterKg(JOULE_WATER_KG);
              }}
            >
              {t("reset")}
            </Button>
          </ResetRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
