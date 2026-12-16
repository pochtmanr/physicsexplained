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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { riverSpeedOverC } from "@/lib/physics/relativity/the-event-horizon";

const TAU = Math.PI * 2;
/** Inline height cap; objects grow past it in full view. */
const MAX_HEIGHT = 340;
/** The strip shows r from 0 to this, in r_s. */
const R_MAX = 3;
/** Scene speed: r_s per second of animation for a speed of c. */
const PACE = 0.5;
/** Water arrows per row. */
const ARROWS = 14;

/**
 * FIG.44c — the river model (Gullstrand–Painlevé).
 *
 * Space flows toward the hole at v/c = √(r_s/r) and light swims through it at
 * c. A photon aimed outward moves over the ground at c − v = c(1 − √(r_s/r)):
 * outward outside the horizon, not at all on it, inward inside. The centre is
 * at the left, r grows to the right, as in FIG.44a and FIG.44b. The photon's
 * radius is stepped each frame, so moving the launch slider and replaying
 * starts a new run from the new place.
 */
export function RiverModelScene() {
  const t = useTranslations("scenes.riverModel");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5,
    maxHeight: MAX_HEIGHT,
    minHeight: 220,
    initialWidth: 640,
    fullView: "fill",
  });
  const [launch, setLaunch] = useState(1.6);
  const launchRef = useRef(launch);
  launchRef.current = launch;
  const fish = useRef(launch);

  // ---- Layout ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const objectScale = Math.min(2.6, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;
  const padX = u(24);
  const plotX0 = padX;
  const plotX1 = width - padX;
  const rx = (r: number) => plotX0 + (r / R_MAX) * (plotX1 - plotX0);
  const midY = height * 0.52;
  const rowGap = Math.min(o(46), height * 0.2);
  const rows = [midY - rowGap, midY + rowGap];
  const hx = rx(1);
  const holeR = o(14);

  const fishR = fish.current;
  const fishX = rx(fishR);
  const vFish = riverSpeedOverC(Math.max(fishR, 1e-3));
  const ground = 1 - vFish;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const reach = u(9);
    if (Math.hypot(x - fishX, y - midY) <= o(7) + reach) return "photon";
    if (Math.abs(x - hx) <= reach) return "horizon";
    if (Math.abs(x - rx(launchRef.current)) <= reach) return "launch";
    if (rows.some((ry) => Math.abs(y - ry) <= reach * 1.5)) return "river";
    return null;
  });

  const draw = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;

    // Inside the horizon.
    ctx.fillStyle = hexToRgba(tokens.textBright, 0.05);
    ctx.fillRect(plotX0, 0, hx - plotX0, height);

    // The centre.
    ctx.fillStyle = hexToRgba(tokens.textBright, 0.85);
    ctx.beginPath();
    ctx.arc(plotX0, midY, holeR, 0, TAU);
    ctx.fill();

    // The flowing water: arrows toward the centre, longer where it is faster,
    // drifting with the flow.
    const cell = (plotX1 - plotX0) / ARROWS;
    for (const ry of rows) {
      for (let i = 0; i < ARROWS; i++) {
        const r = ((i + 0.5) / ARROWS) * R_MAX;
        const v = riverSpeedOverC(r);
        const drift = ((time * PACE * v * (plotX1 - plotX0)) / R_MAX) % cell;
        const x0 = rx(r) - drift + cell / 2;
        const len = Math.min(cell * 0.85, u(10) + v * u(16));
        if (x0 - len < plotX0 + holeR) continue;
        const color = r < 1 ? tokens.red : tokens.blue;
        drawArrow(
          ctx,
          x0,
          ry,
          x0 - len,
          ry,
          hexToRgba(color, on("river") ? 0.95 : 0.6),
          on("river") ? u(2.4) : u(1.5),
          u(6),
        );
      }
    }

    // Horizon and launch mark.
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = on("horizon") ? u(2.5) : u(1.4);
    ctx.setLineDash([u(5), u(4)]);
    ctx.beginPath();
    ctx.moveTo(hx, u(22));
    ctx.lineTo(hx, height - u(10));
    ctx.stroke();
    const lx = rx(launchRef.current);
    ctx.strokeStyle = hexToRgba(tokens.textLabel, on("launch") ? 1 : 0.5);
    ctx.lineWidth = on("launch") ? u(1.5) : 1;
    ctx.setLineDash([u(2), u(3)]);
    ctx.beginPath();
    ctx.moveTo(lx, midY - rowGap * 0.6);
    ctx.lineTo(lx, midY + rowGap * 0.6);
    ctx.stroke();
    ctx.setLineDash([]);

    // The photon, with an arrow for the way it swims (outward, at c).
    const r = fish.current;
    const fx = rx(r);
    const inside = r < 1;
    const color = inside ? tokens.red : tokens.cyan;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(fx, midY, o(6), 0, TAU);
    ctx.fill();
    drawArrow(ctx, fx + o(9), midY, fx + o(9) + u(22), midY, tokens.amber, u(2), u(6));
    if (on("photon")) drawFocusRing(ctx, fx, midY, o(6) + u(5), color, scale);

    // Labels.
    drawLabel(ctx, t("horizon"), hx, u(6), {
      bounds,
      color: tokens.amber,
      font: tokens.fontHudSmall,
      align: "center",
      baseline: "top",
      plate: tokens.bg1,
      scale,
    });
    drawLabel(ctx, "0", plotX0, height - u(6), {
      bounds,
      color: tokens.textLabel,
      font: tokens.fontHudSmall,
      align: "center",
      baseline: "bottom",
      scale,
    });
    drawLabel(ctx, `r = ${R_MAX} r_s`, plotX1, height - u(6), {
      bounds,
      color: tokens.textLabel,
      font: tokens.fontHudSmall,
      align: "right",
      baseline: "bottom",
      scale,
    });
  };

  const playback = useScenePlayback({
    elementRef: containerRef,
    draw,
    simulation: {
      step: (dt) => {
        const r = fish.current;
        const v = riverSpeedOverC(Math.max(r, 1e-3));
        fish.current = Math.min(R_MAX, Math.max(0, r + (1 - v) * PACE * dt));
      },
      reset: () => {
        fish.current = launchRef.current;
      },
      isDone: () => fish.current >= R_MAX || fish.current <= 0.05,
    },
  });

  const verdict = ground > 0.005 ? t("escapes") : ground < -0.005 ? t("sweptIn") : t("held");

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
          <SceneControls playback={playback} />
          <SceneReadout
            items={[
              { label: "r / r_s", value: fishR.toFixed(2), color: "var(--color-cyan)", guideKey: "photon" },
              { label: t("riverLabel"), value: `${vFish.toFixed(2)} c`, color: "var(--color-blue)", guideKey: "river" },
              {
                label: t("groundLabel"),
                value: `${ground >= 0 ? "+" : "−"}${Math.abs(ground).toFixed(2)} c`,
                color: "var(--color-amber)",
                guideKey: "ground",
              },
              { label: t("verdictLabel"), value: verdict, guideKey: "ground" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("launchShort")}
            ariaLabel={t("launch")}
            guideKey="launch"
            value={launch}
            min={0.3}
            max={2.8}
            step={0.01}
            onChange={(value) => {
              setLaunch(value);
              launchRef.current = value;
              fish.current = value;
            }}
            onCommit={() => playback.replay()}
            display={`${launch.toFixed(2)} r_s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
