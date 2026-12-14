"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
  BLOCKS,
  ZERO_CELSIUS,
  blocksBackwards,
  blocksInContact,
  type BlocksState,
} from "@/lib/physics/thermodynamics/entropy-ledger";

/** Length of the run and of the time axis, s. */
const T_MAX = 300;
const STEPS = 300;
/** Scene seconds per real second. */
const RATE = 20;
/** Half the entropy axis, J/K: room for 100 °C against 0 °C. */
const ENTROPY_TOP = 75;
/** Heat flow at first contact between 100 °C and 0 °C, W. */
const FLOW_MAX = (BLOCKS.capacity * 50) / BLOCKS.tau;
/** Canvas width (at scale 1) below which the blocks sit above the graphs. */
const STACK_BELOW = 520;

const signed = (value: number, digits: number) => {
  const text = Math.abs(value).toFixed(digits);
  if (Number(text) === 0) return text;
  return `${value < 0 ? "−" : "+"}${text}`;
};

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Two copper blocks in contact, sealed off from everything else. Their
 * temperatures meet, one entropy falls, the other rises by more, and the total
 * climbs. Run backwards, the same film keeps the energy balanced and lowers
 * the total entropy.
 */
export function HeatFlowBlocksScene() {
  const t = useTranslations("scenes.heatFlowBlocks");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.4 : 0.6,
    maxHeight: tall ? 540 : 400,
    minHeight: tall ? 490 : 380,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;
  const stacked = width < u(STACK_BELOW);
  useEffect(() => setTall(stacked), [stacked]);

  const [leftStart, setLeftStart] = useState(100);
  const [rightStart, setRightStart] = useState(0);
  const [backwards, setBackwards] = useState(false);

  const samples = useMemo(() => {
    const l = leftStart + ZERO_CELSIUS;
    const r = rightStart + ZERO_CELSIUS;
    return Array.from({ length: STEPS + 1 }, (_, i) => {
      const time = (i / STEPS) * T_MAX;
      return backwards ? blocksBackwards(l, r, time, T_MAX) : blocksInContact(l, r, time);
    });
  }, [leftStart, rightStart, backwards]);
  const sampleAt = (time: number): BlocksState =>
    samples[Math.min(STEPS, Math.max(0, Math.round((time / T_MAX) * STEPS)))]!;
  const totalColor = backwards && leftStart !== rightStart ? "red" : "mint";

  // ---- Layout ----
  const panelW = stacked ? width : width * 0.36;
  const panelH = stacked ? height * 0.32 : height;
  const block = Math.min(panelW / 2 - u(14), panelH - u(52));
  const middle = panelW / 2;
  const blockTop = (panelH - block - u(20)) / 2;

  const titleRow = u(24);
  const tickRow = u(24);
  const left = (stacked ? 0 : panelW) + u(40);
  const right = width - u(18);
  const graphsTop = stacked ? panelH : 0;
  const room = height - graphsTop - 2 * titleRow - tickRow;
  const heatPlot = { top: graphsTop + titleRow, bottom: graphsTop + titleRow + room * 0.45 };
  const entropyPlot = { top: heatPlot.bottom + titleRow, bottom: height - tickRow };
  const toX = (time: number) => left + (time / T_MAX) * (right - left);
  const toTime = (x: number) => ((x - left) / (right - left)) * T_MAX;
  const tempY = (celsius: number) =>
    heatPlot.bottom - (celsius / 100) * (heatPlot.bottom - heatPlot.top);
  const entropyY = (s: number) =>
    (entropyPlot.top + entropyPlot.bottom) / 2 -
    (s / ENTROPY_TOP) * ((entropyPlot.bottom - entropyPlot.top) / 2);

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (x >= left && x <= right) {
      const s = sampleAt(toTime(x));
      if (y >= heatPlot.top - u(4) && y <= heatPlot.bottom) {
        const toLeft = Math.abs(y - tempY(s.left - ZERO_CELSIUS));
        const toRight = Math.abs(y - tempY(s.right - ZERO_CELSIUS));
        return toLeft <= toRight ? "left" : "right";
      }
      if (y >= entropyPlot.top - u(4) && y <= entropyPlot.bottom) {
        const near = [
          ["total", s.dsTotal],
          ["left", s.dsLeft],
          ["right", s.dsRight],
        ] as const;
        return near.reduce((a, b) =>
          Math.abs(y - entropyY(b[1])) < Math.abs(y - entropyY(a[1])) ? b : a,
        )[0];
      }
    }
    if (y < blockTop || y > blockTop + block || Math.abs(x - middle) > block) return null;
    if (Math.abs(y - (blockTop + block * 0.68)) <= u(12)) return "heat";
    return x < middle ? "left" : "right";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: T_MAX,
    rate: RATE,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };
      const on = (key: string) => activeKey === key;
      const s = sampleAt(now);

      // ---- The blocks, sealed off from everything else ----
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(4), u(3)]);
      ctx.strokeRect(middle - block - u(7), blockTop - u(7), 2 * block + u(14), block + u(14));
      ctx.setLineDash([]);
      for (const side of ["left", "right"] as const) {
        const x = side === "left" ? middle - block : middle;
        const celsius = s[side] - ZERO_CELSIUS;
        const warmth = Math.min(1, Math.max(0, celsius / 100));
        ctx.fillStyle = hexToRgba(tokens.blue, 0.4 * (1 - warmth));
        ctx.fillRect(x, blockTop, block, block);
        ctx.fillStyle = hexToRgba(tokens.red, 0.4 * warmth);
        ctx.fillRect(x, blockTop, block, block);
        ctx.strokeStyle = side === "left" ? tokens.amber : tokens.cyan;
        ctx.lineWidth = u(on(side) ? 3 : 1.5);
        const inset = ctx.lineWidth / 2;
        ctx.strokeRect(x + inset, blockTop + inset, block - 2 * inset, block - 2 * inset);
        drawLabel(ctx, `${celsius.toFixed(0)} °C`, x + block / 2, blockTop + block * 0.3, {
          bounds,
          color: tokens.textBright,
          font: tokens.fontHudLarge,
          align: "center",
        });
        drawLabel(ctx, t(side), x + block / 2, blockTop + block + u(19), {
          ...small,
          align: "center",
          direction: "inherit",
        });
      }
      // Heat passing now
      const strength = Math.abs(s.flow) / FLOW_MAX;
      if (strength > 0.01) {
        const way = Math.sign(s.flow);
        const half = Math.max(u(8), block * 0.75 * strength);
        const y = blockTop + block * 0.68;
        drawArrow(
          ctx,
          middle - way * half,
          y,
          middle + way * half,
          y,
          tokens.textBright,
          u((on("heat") ? 3 : 2) + 3 * strength),
          u(7 + 5 * strength),
        );
      }

      // ---- Graphs ----
      ctx.lineWidth = 1;
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
      for (const c of [50, 100]) line(left, tempY(c), right, tempY(c));
      for (const e of [-50, 50]) line(left, entropyY(e), right, entropyY(e));
      ctx.strokeStyle = tokens.axes;
      line(left, entropyY(0), right, entropyY(0));
      for (const plot of [heatPlot, entropyPlot]) {
        line(left, plot.top, left, plot.bottom);
        line(left, plot.bottom, right, plot.bottom);
      }
      for (const c of [0, 50, 100]) {
        drawLabel(ctx, String(c), left - u(6), tempY(c), { ...small, align: "right" });
      }
      for (const e of [-50, 0, 50]) {
        drawLabel(ctx, String(e).replace("-", "−"), left - u(6), entropyY(e), {
          ...small,
          align: "right",
        });
      }
      for (let time = 0; time <= T_MAX; time += 100) {
        line(toX(time), entropyPlot.bottom, toX(time), entropyPlot.bottom + u(4));
        drawLabel(
          ctx,
          time === T_MAX ? `${time} s` : String(time),
          toX(time),
          entropyPlot.bottom + u(14),
          { ...small, align: "center" },
        );
      }

      // The whole run faintly, the part already played in full colour
      const curve = (y: (p: BlocksState) => number) => {
        ctx.beginPath();
        samples.forEach((p, i) => {
          const x = toX((i / STEPS) * T_MAX);
          if (i === 0) ctx.moveTo(x, y(p));
          else ctx.lineTo(x, y(p));
        });
        ctx.stroke();
      };
      const focused = on("left") || on("right") || on("total");
      for (const played of [false, true]) {
        ctx.save();
        ctx.beginPath();
        if (played) ctx.rect(left, 0, toX(now) - left, height);
        else ctx.rect(toX(now), 0, right - toX(now), height);
        ctx.clip();
        const pen = (color: string, key: string, w: number) => {
          ctx.strokeStyle = hexToRgba(color, (played ? 1 : 0.3) * (focused && !on(key) ? 0.4 : 1));
          ctx.lineWidth = u(on(key) ? w + 1 : w);
        };
        pen(tokens.amber, "left", 2);
        curve((p) => tempY(p.left - ZERO_CELSIUS));
        curve((p) => entropyY(p.dsLeft));
        pen(tokens.cyan, "right", 2);
        curve((p) => tempY(p.right - ZERO_CELSIUS));
        curve((p) => entropyY(p.dsRight));
        pen(tokens[totalColor], "total", 3);
        curve((p) => entropyY(p.dsTotal));
        ctx.restore();
      }

      const scrubOn = on("scrub");
      ctx.strokeStyle = scrubOn ? tokens.cyan : tokens.textBright;
      ctx.lineWidth = u(scrubOn ? 2 : 1);
      ctx.setLineDash([u(3), u(3)]);
      for (const plot of [heatPlot, entropyPlot]) line(toX(now), plot.top, toX(now), plot.bottom);
      ctx.setLineDash([]);

      for (const [title, plot] of [
        [t("temperatureAxis"), heatPlot],
        [t("entropyAxis"), entropyPlot],
      ] as const) {
        drawLabel(ctx, title, left - u(32), plot.top - titleRow / 2, {
          bounds,
          color: tokens.textDim,
          font: tokens.fontLabel,
          direction: "inherit",
        });
      }

      // Measurement at the pointer
      if (pointer && pointer.x >= left && pointer.x <= right) {
        const inHeat = pointer.y >= heatPlot.top && pointer.y <= heatPlot.bottom;
        const inEntropy = pointer.y >= entropyPlot.top && pointer.y <= entropyPlot.bottom;
        if (inHeat || inEntropy) {
          const time = toTime(pointer.x);
          const p = sampleAt(time);
          const value = inHeat
            ? (on("right") ? p.right : p.left) - ZERO_CELSIUS
            : on("left")
              ? p.dsLeft
              : on("right")
                ? p.dsRight
                : p.dsTotal;
          const color = on("right")
            ? tokens.cyan
            : inHeat || on("left")
              ? tokens.amber
              : tokens[totalColor];
          const y = inHeat ? tempY(value) : entropyY(value);
          const plot = inHeat ? heatPlot : entropyPlot;
          ctx.strokeStyle = tokens.textBright;
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          line(left, y, pointer.x, y);
          line(pointer.x, y, pointer.x, plot.bottom);
          ctx.setLineDash([]);
          ctx.fillStyle = tokens.bg1;
          ctx.strokeStyle = color;
          ctx.lineWidth = u(2);
          ctx.beginPath();
          ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          const plate = {
            bounds,
            font: tokens.fontHudSmall,
            plate: tokens.bg1,
            scale: tokens.scale,
          } as const;
          drawLabel(ctx, value.toFixed(1).replace("-", "−"), left - u(2), y, {
            ...plate,
            color,
            align: "right",
          });
          drawLabel(ctx, time.toFixed(0), pointer.x, entropyPlot.bottom + u(14), {
            ...plate,
            color: tokens.textBright,
            align: "center",
          });
        }
      }
    },
  });

  const shown = sampleAt(playback.time);
  const celsius = (kelvin: number) => `${(kelvin - ZERO_CELSIUS).toFixed(1)} °C`;
  const kilojoules = (Math.abs(shown.heat) / 1000).toFixed(1);
  const way = Number(kilojoules) === 0 ? "" : shown.heat > 0 ? " →" : " ←";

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
              {
                label: t("left"),
                value: celsius(shown.left),
                color: "var(--color-amber)",
                guideKey: "left",
              },
              {
                label: t("right"),
                value: celsius(shown.right),
                color: "var(--color-cyan)",
                guideKey: "right",
              },
              { label: t("heat"), value: `${kilojoules} kJ${way}`, guideKey: "heat" },
              { label: t("energy"), value: "0 J", guideKey: "energy" },
              {
                label: t("total"),
                value: `${signed(shown.dsTotal, 2)} J/K`,
                color: `var(--color-${totalColor})`,
                guideKey: "total",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="direction">
            {(
              [
                ["forwards", false],
                ["backwards", true],
              ] as const
            ).map(([key, value]) => (
              <Button
                key={key}
                active={backwards === value}
                aria-pressed={backwards === value}
                onClick={() => {
                  setBackwards(value);
                  playback.replay();
                }}
              >
                {t(key)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("leftStart")}
            guideKey="leftStart"
            value={leftStart}
            min={0}
            max={100}
            step={5}
            onChange={setLeftStart}
            display={`${leftStart} °C`}
          />
          <SceneSlider
            label={t("rightStart")}
            guideKey="rightStart"
            value={rightStart}
            min={0}
            max={100}
            step={5}
            onChange={setRightStart}
            display={`${rightStart} °C`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
