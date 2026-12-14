"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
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
  drawMeasure,
  drawPlotAxes,
  drawXTicks,
  plotValue,
  plotX,
  plotY,
  type Plot,
  type PlotFrame,
} from "@/components/physics/entropy-plot";
import {
  CHANGES,
  HEAT_TOTAL,
  ICE_CUBE,
  LIQUID,
  MOLECULES,
  entropyAtCelsius,
  moleculeAt,
  waterAfter,
} from "@/lib/physics/water-entropy";

/** The heater's whole run, s, and scene seconds per real second. */
const DURATION = HEAT_TOTAL / ICE_CUBE.power;
const RATE = 60;
const STEPS = 600;
/** Canvas width (at scale 1) below which the vessel sits above the graph. */
const STACK_BELOW = 520;

const RUN = Array.from({ length: STEPS + 1 }, (_, i) => {
  const heat = (i / STEPS) * HEAT_TOTAL;
  return { heat, ...waterAfter(heat) };
});

const celsius = (kelvin: number) => kelvin - 273.15;

function JumpButton({
  change,
  active,
  onJump,
  children,
}: {
  change: "melt" | "boil";
  active: boolean;
  onJump: () => void;
  children: React.ReactNode;
}) {
  const { props } = useFigureLinkTarget(change, "scene");
  return (
    <div className="figure-link" {...props}>
      <Button active={active} onClick={onJump}>
        {children}
      </Button>
    </div>
  );
}

/**
 * An ice cube on a steady heater, from −50 °C to steam at 150 °C, with its
 * entropy against temperature. Where it melts and boils the temperature stands
 * still and the entropy jumps, by the heat taken in divided by the temperature.
 */
export function IceToSteamEntropyScene() {
  const t = useTranslations("scenes.iceToSteamEntropy");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.3 : 0.55,
    maxHeight: tall ? 480 : 380,
    minHeight: tall ? 430 : 330,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;
  const stacked = width < u(STACK_BELOW);
  useEffect(() => setTall(stacked), [stacked]);

  // ---- Layout ----
  const panelW = stacked ? width : width * 0.36;
  const panelH = stacked ? height * 0.36 : height;
  const vessel = {
    w: Math.min(panelW - u(20), (panelH - u(20)) * 1.5),
    h: Math.min(panelH - u(20), (panelW - u(20)) * 1.3),
  };
  const vesselX = (panelW - vessel.w) / 2;
  const floor = (panelH + vessel.h) / 2;
  const ball = Math.max(u(3), Math.min(vessel.w / 34, vessel.h / 30));
  const graph: Plot = {
    top: (stacked ? panelH : 0) + u(24),
    bottom: height - u(24),
    lo: 0,
    hi: 300,
  };
  const frame: PlotFrame = {
    left: (stacked ? 0 : panelW) + u(40),
    right: width - u(24),
    xMin: ICE_CUBE.startCelsius,
    xMax: ICE_CUBE.endCelsius,
    bounds: { width, height },
    tokens,
  };
  const jumps = [
    { key: "melt", at: 0, entropy: CHANGES.melt.entropy, color: tokens.cyan },
    { key: "boil", at: 100, entropy: CHANGES.boil.entropy, color: tokens.red },
  ] as const;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x >= frame.left && x <= frame.right && y >= graph.top && y <= graph.bottom) {
      const jump = jumps.find(
        (j) =>
          Math.abs(x - plotX(frame, j.at)) <= u(7) &&
          y >= plotY(graph, j.entropy[1]) - u(4) &&
          y <= plotY(graph, j.entropy[0]) + u(4),
      );
      return jump ? jump.key : "entropy";
    }
    const overVessel = Math.abs(x - panelW / 2) <= vessel.w / 2 && y <= floor && y >= floor - vessel.h;
    return overVessel ? "molecules" : null;
  });
  const on = (key: string) => activeKey === key;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    rate: RATE,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const s = waterAfter(now * ICE_CUBE.power);

      // ---- The vessel ----
      ctx.strokeStyle = on("molecules") ? tokens.cyan : tokens.axes;
      ctx.lineWidth = u(on("molecules") ? 2.5 : 1.5);
      ctx.strokeRect(vesselX, floor - vessel.h, vessel.w, vessel.h);
      const liquid = s.melted * (1 - s.boiled) * LIQUID * vessel.h;
      ctx.fillStyle = hexToRgba(tokens.cyan, 0.12);
      ctx.fillRect(vesselX, floor - liquid, vessel.w, liquid);
      const colors = { ice: tokens.textBright, water: tokens.cyan, steam: tokens.red };
      for (let i = 0; i < MOLECULES; i++) {
        const m = moleculeAt(i, s, now / RATE);
        ctx.fillStyle = colors[m.state];
        ctx.beginPath();
        ctx.arc(
          vesselX + ball + m.x * (vessel.w - 2 * ball),
          floor - ball - m.y * (vessel.h - 2 * ball),
          ball,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }

      // ---- Entropy against temperature ----
      drawPlotAxes(
        ctx,
        frame,
        graph,
        t("entropyAxis"),
        [0, 100, 200, 300].map((value) => ({ value, label: value === 300 ? "" : String(value) })),
      );
      drawXTicks(ctx, frame, graph.bottom, [-50, 0, 50, 100, 150], "°C");

      const played = now * ICE_CUBE.power;
      const path = (from: number, to: number) => {
        ctx.beginPath();
        const points = [
          { ...waterAfter(from) },
          ...RUN.filter((p) => p.heat > from && p.heat < to),
          { ...waterAfter(to) },
        ];
        points.forEach((p, i) => {
          const x = plotX(frame, celsius(p.kelvin));
          const y = plotY(graph, p.entropy);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
      };
      ctx.lineJoin = "round";
      ctx.lineWidth = u(on("entropy") ? 3 : 2);
      ctx.strokeStyle = hexToRgba(tokens.mint, 0.3);
      path(played, HEAT_TOTAL);
      ctx.strokeStyle = tokens.mint;
      path(0, played);

      // The two jumps, with the entropy each one adds
      for (const j of jumps) {
        const x = plotX(frame, j.at);
        const [low, high] = j.entropy;
        if (on(j.key)) {
          ctx.strokeStyle = j.color;
          ctx.lineWidth = u(4);
          ctx.beginPath();
          ctx.moveTo(x, plotY(graph, low));
          ctx.lineTo(x, plotY(graph, high));
          ctx.stroke();
        }
        drawLabel(
          ctx,
          `+${(high - low).toFixed(1)}`,
          x - u(8),
          plotY(graph, (low + high) / 2) - u(j.key === "melt" ? 8 : 0),
          {
            bounds: frame.bounds,
            color: tokens.textLabel,
            font: tokens.fontHudSmall,
            align: "right",
          },
        );
      }

      const dotX = plotX(frame, celsius(s.kelvin));
      const dotY = plotY(graph, s.entropy);
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(dotX, dotY, u(5), 0, Math.PI * 2);
      ctx.fill();
      if (on("scrub") || on("temperature") || on("heat")) {
        drawFocusRing(ctx, dotX, dotY, u(10), tokens.amber, tokens.scale);
      }

      if (pointer && on("entropy") && pointer.x >= frame.left && pointer.x <= frame.right) {
        const x = plotValue(frame, pointer.x);
        const value = entropyAtCelsius(x);
        drawMeasure(ctx, frame, graph, graph.bottom, {
          x,
          value,
          text: value.toFixed(0),
          color: tokens.mint,
        });
      }
    },
  });

  const heat = playback.time * ICE_CUBE.power;
  const shown = waterAfter(heat);
  const jumpTo = (change: "melt" | "boil") => playback.seek(CHANGES[change].heat[0] / ICE_CUBE.power);
  const during = (share: number) => share > 0 && share < 1;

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
          <SceneControls
            playback={playback}
            scrub
            scrubKey="scrub"
            note={t("speed")}
            noteKey="speed"
          />
          <SceneReadout
            items={[
              { label: t("heat"), value: `${(heat / 1000).toFixed(1)} kJ`, guideKey: "heat" },
              {
                label: t("temperature"),
                value: `${celsius(shown.kelvin).toFixed(0).replace("-", "−")} °C = ${shown.kelvin.toFixed(0)} K`,
                color: "var(--color-amber)",
                guideKey: "temperature",
              },
              {
                label: t("entropy"),
                value: `${shown.entropy.toFixed(1)} J/K`,
                color: "var(--color-mint)",
                guideKey: "entropy",
              },
              {
                label: t("rate"),
                value: `${(1000 / shown.kelvin).toFixed(2)} J/K`,
                guideKey: "rate",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <div className="flex flex-wrap items-center gap-2">
            <JumpButton change="melt" active={during(shown.melted)} onJump={() => jumpTo("melt")}>
              {t("melt")}
            </JumpButton>
            <JumpButton change="boil" active={during(shown.boiled)} onJump={() => jumpTo("boil")}>
              {t("boil")}
            </JumpButton>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
