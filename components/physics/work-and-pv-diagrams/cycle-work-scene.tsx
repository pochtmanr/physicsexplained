"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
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
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import {
  GAS_T,
  START,
  alongLeg,
  cycleLedger,
  energyChange,
  gasState,
  rectangleCycle,
} from "@/lib/physics/thermodynamics/pv-paths";
import {
  clamp,
  dot,
  drawHead,
  drawPvAxes,
  drawStateGuides,
  hatch,
  placeLabel,
  pvFrame,
  signedJoules,
  strokePath,
  useCanvasDrag,
} from "./pv-kit";

const LEG_SECONDS = 3;
const DURATION = 4 * LEG_SECONDS;
const V_MAX = 0.03;
const P_MAX = 400_000;
/** The low corner D stays put: 10 L at the pressure one mole has at 300 K in 25 L. */
const V_LOW = START.V;
const P_LOW = gasState(GAS_T, 0.025).P;
/** Range of the high corner B, L and kPa. */
const VOLUME = { min: 12, max: 27 };
const PRESSURE = { min: 130, max: 370 };
const TOP = Math.round(START.P / 1000);

type Direction = "forward" | "backward";

/**
 * FIG.07c — a cycle of two constant-pressure and two constant-volume legs for
 * one mole of a monatomic ideal gas. The state walks round the loop once; U
 * returns to its first value, and the net work is the area enclosed.
 */
export function CycleWorkScene() {
  const t = useTranslations("scenes.cycleWork");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 400,
    minHeight: 290,
    initialWidth: 600,
    fullView: "fill",
  });
  const [volume, setVolume] = useState(25);
  const [pressure, setPressure] = useState(TOP);
  const [direction, setDirection] = useState<Direction>("forward");
  const forward = direction === "forward";
  const pHigh = pressure === TOP ? START.P : pressure * 1000;
  const loop = rectangleCycle(V_LOW, volume / 1000, P_LOW, pHigh, forward);
  const names = forward ? ["A", "B", "C", "D"] : ["A", "D", "C", "B"];
  const ledger = cycleLedger(loop);

  const u = (n: number) => n * tokens.scale;
  const frame = pvFrame(
    { left: u(40), top: u(28), width: width - u(40) - u(14), height: height - u(28) - u(28) },
    V_MAX,
    P_MAX,
  );
  const x0 = frame.x(V_LOW);
  const x1 = frame.x(volume / 1000);
  const y0 = frame.y(P_LOW);
  const y1 = frame.y(pHigh);

  /** Leg and state at time `time`; at the end of the lap the gas is back at A. */
  const at = (time: number) => {
    const leg = Math.min(3, Math.floor(time / LEG_SECONDS));
    const f = Math.min(1, time / LEG_SECONDS - leg);
    return { leg, state: alongLeg(loop[leg], loop[(leg + 1) % 4], f) };
  };

  const drag = useCanvasDrag(
    (x, y) => Math.hypot(x - x1, y - y1) < u(22),
    (x, y) => {
      setVolume(Math.round(clamp(frame.V(x) * 1000, VOLUME.min, VOLUME.max) * 2) / 2);
      const P = clamp(frame.P(y) / 1000, PRESSURE.min, PRESSURE.max);
      setPressure(Math.abs(P - TOP) < 4 ? TOP : Math.round(P));
    },
  );

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (Math.hypot(x - x1, y - y1) < u(14)) return "corner";
    const inX = x > x0 - u(24) && x < x1 + u(24);
    const inY = y > y1 - u(24) && y < y0 + u(24);
    if (!inX || !inY) return null;
    return x > x0 + u(5) && x < x1 - u(5) && y > y1 + u(5) && y < y0 - u(5) ? "net" : "legs";
  });
  const { activeKey, pointer } = hover;

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawPvAxes(ctx, tokens, frame, bounds);
    const color = forward ? tokens.cyan : tokens.magenta;
    const { leg, state } = at(time);

    // The enclosed area: plain when work comes out, hatched when it goes in.
    ctx.beginPath();
    ctx.rect(x0, y1, x1 - x0, y0 - y1);
    ctx.fillStyle = hexToRgba(color, activeKey === "net" ? 0.38 : 0.2);
    ctx.fill();
    if (!forward) hatch(ctx, frame, color, tokens.scale);

    ctx.strokeStyle = color;
    ctx.lineWidth = u(2.5);
    ctx.lineJoin = "round";
    strokePath(ctx, frame, [...loop, loop[0]]);
    // The leg being walked now.
    ctx.lineWidth = u(4.5);
    strokePath(ctx, frame, [loop[leg], loop[(leg + 1) % 4]]);

    // Heat arrows, outside the loop: towards it for heat in, away for heat out.
    loop.forEach((a, i) => {
      const b = loop[(i + 1) % 4];
      const mx = (frame.x(a.V) + frame.x(b.V)) / 2;
      const my = (frame.y(a.P) + frame.y(b.P)) / 2;
      const nx = a.V !== b.V ? 0 : a.V === V_LOW ? -1 : 1;
      const ny = a.V !== b.V ? (a.P === P_LOW ? 1 : -1) : 0;
      const near = u(6);
      const far = u(22);
      const [from, to] = ledger.legs[i].Q > 0 ? [far, near] : [near, far];
      const strong = i === leg || activeKey === "legs" || activeKey === (ledger.legs[i].Q > 0 ? "heatIn" : "heatOut");
      drawArrow(
        ctx,
        mx + nx * from,
        my + ny * from,
        mx + nx * to,
        my + ny * to,
        hexToRgba(tokens.amber, strong ? 1 : 0.5),
        u(strong ? 3 : 2),
        u(8),
      );
    });

    for (const p of loop) dot(ctx, frame.x(p.V), frame.y(p.P), u(4), color);
    dot(ctx, x1, y1, u(7), color);
    dot(ctx, x1, y1, u(3), tokens.bg);
    if (activeKey === "corner") drawFocusRing(ctx, x1, y1, u(13), tokens.textBright, tokens.scale);

    // The gas.
    const gx = frame.x(state.V);
    const gy = frame.y(state.P);
    const a = loop[leg];
    const b = loop[(leg + 1) % 4];
    dot(ctx, gx, gy, u(6), tokens.textBright);
    if (time < DURATION) {
      const angle = Math.atan2(frame.y(b.P) - frame.y(a.P), frame.x(b.V) - frame.x(a.V));
      drawHead(ctx, gx + Math.cos(angle) * u(11), gy + Math.sin(angle) * u(11), angle, u(10), tokens.textBright);
    }
    if (activeKey === "energy") drawFocusRing(ctx, gx, gy, u(13), tokens.textBright, tokens.scale);

    const label = { bounds, font: tokens.fontHudLarge, color: tokens.textBright, scale: tokens.scale };
    const taken: { x: number; y: number; width: number; height: number }[] = [];
    placeLabel(ctx, "A", [{ x: x0 - u(8), y: y1 - u(10), align: "right" }], label, taken);
    placeLabel(ctx, "B", [{ x: x1 + u(8), y: y1 - u(12) }], label, taken);
    placeLabel(ctx, "C", [{ x: x1 + u(8), y: y0 + u(11) }], label, taken);
    placeLabel(ctx, "D", [{ x: x0 - u(8), y: y0 + u(11), align: "right" }], label, taken);
    const text = signedJoules(ledger.net);
    if (x1 - x0 > u(84) && y0 - y1 > u(30)) {
      placeLabel(ctx, text, [{ x: (x0 + x1) / 2, y: (y0 + y1) / 2, align: "center" }], { ...label, plate: tokens.bg }, taken);
    }
    drawStateGuides(ctx, tokens, frame, pointer, bounds);
  };

  const playback = useScenePlayback({ elementRef: containerRef, draw, duration: DURATION });
  const now = at(playback.time);

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t("aria")}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height, ...drag.style }}
            {...drag.handlers}
          />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              ...ledger.legs.map((leg, i) => ({
                label: `${names[i]}→${names[(i + 1) % 4]}`,
                value: `Q ${signedJoules(leg.Q)}, W ${signedJoules(leg.W)}`,
                color: i === now.leg ? "var(--color-amber)" : undefined,
                guideKey: "legs",
              })),
              { label: t("heatIn"), value: `${Math.round(ledger.heatIn)} J`, guideKey: "heatIn" },
              { label: t("heatOut"), value: `${Math.round(ledger.heatOut)} J`, guideKey: "heatOut" },
              { label: t("net"), value: signedJoules(ledger.net), color: "var(--color-cyan)", guideKey: "net" },
              { label: t("energy"), value: signedJoules(energyChange(loop[0], now.state)), guideKey: "energy" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("cornerV")}
            guideKey="corner"
            value={volume}
            min={VOLUME.min}
            max={VOLUME.max}
            step={0.5}
            onChange={setVolume}
            display={`${volume.toFixed(1)} L`}
          />
          <SceneSlider
            label={t("cornerP")}
            guideKey="corner"
            value={pressure}
            min={PRESSURE.min}
            max={PRESSURE.max}
            step={1}
            onChange={setPressure}
            display={`${pressure} kPa`}
          />
          <OptionRow
            guideKey="direction"
            label={t("direction")}
            options={[
              { key: "forward", label: t("forward") },
              { key: "backward", label: t("backward") },
            ]}
            value={direction}
            onChange={setDirection}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
