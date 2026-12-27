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
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  WALL_BOX,
  WALL_GASES,
  WallGas,
  expectedPressure,
  type WallGasName,
  type WallSetup,
} from "@/lib/physics/thermodynamics/wall-pressure";

const START: WallSetup = { gas: "N₂", count: 100, kelvin: 300, length: 40 };
/** Picoseconds that pass in one second of viewing. */
const PACE = 20;
/** A hit stays visible on the wall for this long, ps. */
const FLASH = 12;
/** Drawn size of each molecule, px. Not to scale. */
const SIZE: Record<WallGasName, number> = { "H₂": 1.7, "N₂": 2.4, Xe: 3.2 };

function GasRow({ children }: { children: React.ReactNode }) {
  const { props } = useFigureLinkTarget("gas", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Point molecules bounce about in a flat box. Every blow on a wall is added
 * up, and their sum per time and per length of wall is set beside the pressure
 * that Bernoulli's argument expects. The averages start afresh whenever the
 * reader changes the gas.
 */
export function MolecularPressureScene() {
  const t = useTranslations("scenes.molecularPressure");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72,
    maxHeight: 460,
    minHeight: 350,
    initialWidth: 640,
    fullView: "fill",
  });
  const [setup, setSetup] = useState(START);
  const gasRef = useRef<WallGas | null>(null);
  gasRef.current ??= new WallGas(START);

  // ---- Layout: the box above, the record of the pressure below ----
  const u = (n: number) => n * tokens.scale;
  const plotLeft = u(38);
  const plotRight = width - u(8);
  const plotBottom = height - u(22);
  const plotTop = plotBottom - Math.max(u(72), height * 0.24);
  const boxRoom = plotTop - u(28) - u(8);
  const px = Math.min((width - u(16)) / WALL_BOX.maxLength, boxRoom / WALL_BOX.height);
  const boxLeft = (width - WALL_BOX.maxLength * px) / 2;
  const boxTop = u(8) + (boxRoom - WALL_BOX.height * px) / 2;
  const boxBottom = boxTop + WALL_BOX.height * px;
  const boxRight = boxLeft + setup.length * px;

  /** Start of the stretch of time shown, ps, and the top of the pressure scale, mN/m. */
  const from = () => Math.max(0, gasRef.current!.now - WALL_BOX.watch);
  const top = () => 1.35 * Math.max(expectedPressure(setup), ...gasRef.current!.bars.map((b) => Math.max(b.expected, b.measured / 1.35)));
  const toX = (time: number) => plotLeft + ((time - from()) / WALL_BOX.watch) * (plotRight - plotLeft);
  const toY = (p: number) => plotBottom - (p / top()) * (plotBottom - plotTop);
  const inPlot = (x: number, y: number) => x >= plotLeft && x <= plotRight && y >= plotTop && y <= plotBottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (inPlot(x, y)) return Math.abs(y - toY(expectedPressure(setup))) < u(6) ? "expected" : "measured";
    const outside = Math.max(boxLeft - x, x - boxRight, boxTop - y, y - boxBottom);
    if (Math.abs(outside) < u(8)) return "hits";
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    simulation: {
      step: (dt) => gasRef.current!.advance(dt * PACE),
      reset: () => {
        gasRef.current = new WallGas(setup);
      },
      isDone: () => gasRef.current!.settled,
    },
    draw: () => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const gas = gasRef.current!;
      const bounds = { width, height };
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
      const line = (ax: number, ay: number, bx: number, by: number) => {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      };

      // ---- The box; the longest one stays as an outline ----
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(4)]);
      ctx.strokeRect(boxLeft, boxTop, WALL_BOX.maxLength * px, boxBottom - boxTop);
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(activeKey === "hits" || activeKey === "length" ? 3 : 1.5);
      ctx.strokeRect(boxLeft, boxTop, boxRight - boxLeft, boxBottom - boxTop);

      // Marks where molecules have just struck.
      const boxW = boxRight - boxLeft;
      const boxH = boxBottom - boxTop;
      const mark = u(activeKey === "hits" ? 6 : 4);
      ctx.lineWidth = u(activeKey === "hits" ? 5 : 3.5);
      for (const hit of gas.recent) {
        const age = (gas.now - hit.time) / FLASH;
        if (age >= 1) continue;
        const x = boxLeft + hit.x * boxW;
        const y = boxTop + hit.y * boxH;
        ctx.strokeStyle = hexToRgba(tokens.magenta, 1 - age);
        if (hit.x === 0 || hit.x === 1) line(x, Math.max(boxTop, y - mark), x, Math.min(boxBottom, y + mark));
        else line(Math.max(boxLeft, x - mark), y, Math.min(boxRight, x + mark), y);
      }

      const r = SIZE[setup.gas] * Math.min(2.6, Math.max(tokens.scale, px / 11.5));
      ctx.fillStyle = tokens.amber;
      for (let i = 0; i < setup.count; i++) {
        const [x, y] = gas.position(i);
        ctx.beginPath();
        ctx.arc(boxLeft + x * boxW, boxTop + y * boxH, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // ---- The record ----
      const max = top();
      const { ticks, step } = niceTicks(0, max, 3);
      ctx.lineWidth = 1;
      for (const p of ticks) {
        ctx.strokeStyle = p === 0 ? tokens.axes : tokens.grid;
        line(plotLeft, toY(p), plotRight, toY(p));
        if (toY(p) > plotTop + u(4) || p === 0) {
          drawLabel(ctx, formatTick(p, step), plotLeft - u(5), toY(p), { ...small, align: "right", margin: 1 });
        }
      }
      const x0 = from();
      ctx.save();
      ctx.beginPath();
      ctx.rect(plotLeft, plotTop, plotRight - plotLeft, plotBottom - plotTop);
      ctx.clip();
      const measuredOn = activeKey === "measured";
      for (const bar of gas.bars) {
        const left = toX(Math.max(x0, bar.start));
        const right = toX(bar.end);
        const now = bar.since === gas.changedAt;
        ctx.fillStyle = hexToRgba(tokens.cyan, (now ? 0.35 : 0.16) + (measuredOn && now ? 0.15 : 0));
        ctx.fillRect(left + 0.5, toY(bar.measured), Math.max(1, right - left - 1), plotBottom - toY(bar.measured));
      }
      // What the law expects: a level for each setting.
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(activeKey === "expected" ? 3 : 1.75);
      ctx.setLineDash([u(6), u(4)]);
      for (const bar of gas.bars) {
        if (bar.since !== gas.changedAt) line(toX(Math.max(x0, bar.start)), toY(bar.expected), toX(bar.end), toY(bar.expected));
      }
      const level = toY(expectedPressure(setup));
      line(toX(Math.max(x0, gas.changedAt)), level, plotRight, level);
      ctx.setLineDash([]);
      // The mean since the last change.
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(measuredOn ? 3 : 2);
      ctx.beginPath();
      let begun = false;
      for (const bar of gas.bars) {
        if (bar.since !== gas.changedAt) continue;
        if (begun) ctx.lineTo(toX(bar.end), toY(bar.mean));
        else ctx.moveTo(toX(bar.end), toY(bar.mean));
        begun = true;
      }
      ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      line(plotLeft, plotTop, plotLeft, plotBottom);

      const prose = { ...small, align: "center", direction: "inherit" } as const;
      const middle = (plotLeft + plotRight) / 2;
      drawLabel(ctx, t("pressureAxis"), middle, plotTop - u(12), prose);
      drawLabel(ctx, t("timeAxis"), middle, height - u(10), prose);

      // ---- Measurement at the pointer ----
      if (pointer && inPlot(pointer.x, pointer.y)) {
        const time = x0 + ((pointer.x - plotLeft) / (plotRight - plotLeft)) * WALL_BOX.watch;
        const bar = gas.bars.find((b) => time >= b.start && time < b.end);
        if (bar) {
          const y = Math.max(plotTop, toY(bar.measured));
          ctx.strokeStyle = tokens.cyan;
          ctx.lineWidth = 1;
          ctx.setLineDash([u(4), u(3)]);
          line(plotLeft, y, toX((bar.start + bar.end) / 2), y);
          ctx.setLineDash([]);
          drawLabel(ctx, bar.measured.toFixed(2), plotLeft - u(1), y, {
            ...small,
            color: tokens.cyan,
            align: "right",
            plate: tokens.bg1,
            scale: tokens.scale,
            margin: 1,
          });
        }
      }
    },
  });

  const change = (part: Partial<WallSetup>) => {
    const next = { ...setup, ...part };
    setSetup(next);
    gasRef.current!.change(next);
  };
  /** A run that had ended goes on with the new gas. */
  const resume = () => {
    if (playback.status === "ended" && !gasRef.current!.settled) playback.play();
  };

  const gas = gasRef.current;
  const watched = gas.now - gas.changedAt;
  const pressure = (p: number) => (Number.isFinite(p) ? `${p.toFixed(3)} mN/m` : "—");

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
          <SceneControls playback={playback} note={t("pace", { pace: PACE })} noteKey="pace" />
          <SceneReadout
            items={[
              { label: t("measured"), value: pressure(gas.measured()), color: "var(--color-cyan)", guideKey: "measured" },
              { label: t("expected"), value: pressure(expectedPressure(setup)), color: "var(--color-mint)", guideKey: "expected" },
              {
                label: t("hits"),
                value: watched > 0 ? ((100 * gas.hits) / watched).toFixed(0) : "—",
                color: "var(--color-magenta)",
                guideKey: "hits",
              },
              {
                label: t("push"),
                value: gas.hits > 0 ? `${((gas.impulse / gas.hits) * 1e24).toFixed(1)} × 10⁻²⁴ kg·m/s` : "—",
                guideKey: "push",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <GasRow>
            {WALL_GASES.map((name) => (
              <Button
                key={name}
                active={setup.gas === name}
                aria-pressed={setup.gas === name}
                onClick={() => {
                  if (setup.gas === name) return;
                  change({ gas: name });
                  resume();
                }}
              >
                {t(`gas.${name}`)}
              </Button>
            ))}
          </GasRow>
          <SceneSlider
            label={t("count")}
            guideKey="count"
            value={setup.count}
            min={WALL_BOX.minCount}
            max={WALL_BOX.maxCount}
            step={10}
            onChange={(count) => change({ count })}
            onCommit={resume}
          />
          <SceneSlider
            label={t("kelvin")}
            guideKey="kelvin"
            value={setup.kelvin}
            min={WALL_BOX.minKelvin}
            max={WALL_BOX.maxKelvin}
            step={25}
            onChange={(kelvin) => change({ kelvin })}
            onCommit={resume}
            display={`${setup.kelvin} K`}
          />
          <SceneSlider
            label={t("length")}
            guideKey="length"
            value={setup.length}
            min={WALL_BOX.minLength}
            max={WALL_BOX.maxLength}
            step={1}
            onChange={(length) => change({ length })}
            onCommit={resume}
            display={`${setup.length} nm`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
