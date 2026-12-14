"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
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
  formatTick,
  hexToRgba,
  niceTicks,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  potentialForce,
  potentialFrom,
  standardPotential,
  type PotentialSystem,
} from "@/lib/physics/potential-energy";

interface SystemSetup {
  /** Horizontal axis: what is shown, and where the curve may be drawn. */
  axis: readonly [number, number];
  curve: readonly [number, number];
  ticks: readonly number[];
  unit: string;
  /** Slider range and step for the object; the zero uses the same range. */
  range: readonly [number, number];
  step: number;
  zeroStep: number;
  digits: number;
  /** The fixed place the object is compared with. */
  start: number;
  /** Lowest and highest energy shown, J, with the textbook zero. */
  span: readonly [number, number];
  /** J per unit of the vertical axis, and its name. */
  perUnit: number;
  energyUnit: string;
}

const EARTH_SURFACE = standardPotential("space", 1);

const SETUPS: Record<PotentialSystem, SystemSetup> = {
  ground: {
    axis: [-0.5, 10.5],
    curve: [0, 10],
    ticks: [0, 2, 4, 6, 8, 10],
    unit: "m",
    range: [0, 10],
    step: 0.1,
    zeroStep: 0.5,
    digits: 1,
    start: 0,
    span: [0, standardPotential("ground", 10)],
    perUnit: 1,
    energyUnit: "J",
  },
  space: {
    axis: [0, 10.5],
    curve: [1, 10.5],
    ticks: [1, 2, 4, 6, 8, 10],
    unit: "R",
    range: [1, 10],
    step: 0.1,
    zeroStep: 0.5,
    digits: 1,
    start: 1,
    span: [EARTH_SURFACE, 0],
    perUnit: 1e6,
    energyUnit: "MJ",
  },
  spring: {
    axis: [-0.7, 0.6],
    curve: [-0.5, 0.5],
    ticks: [-0.4, -0.2, 0, 0.2, 0.4],
    unit: "m",
    range: [-0.5, 0.5],
    step: 0.01,
    zeroStep: 0.05,
    digits: 2,
    start: 0,
    span: [0, standardPotential("spring", 0.5)],
    perUnit: 1,
    energyUnit: "J",
  },
};
const SYSTEMS = ["ground", "space", "spring"] as const;

/** The last slider step of the zero in space stands for "infinitely far". */
const SPACE_ZERO_INFINITE = 10.5;
const zeroPosition = (system: PotentialSystem, slider: number) =>
  system === "space" && slider >= SPACE_ZERO_INFINITE ? Infinity : slider;

/** Fixed decimals without a "-0.0". */
const fixed = (n: number, digits: number) =>
  (Math.abs(n) < 0.5 * 10 ** -digits ? 0 : n).toFixed(digits);

function LinkedRow({ guideKey, children }: { guideKey: string; children: ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * Potential energy near the ground, far from the Earth and in a spring, with
 * a zero the reader can move. The numbers on the axis shift; the curve, the
 * difference between two places and the force stay as they are.
 */
export function PotentialEnergyZeroScene() {
  const t = useTranslations("scenes.potentialEnergyZero");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.68,
    maxHeight: 440,
    minHeight: 380,
    initialWidth: 640,
    fullView: "fill",
  });
  const [system, setSystem] = useState<PotentialSystem>("ground");
  const [positions, setPositions] = useState({ ground: 6, space: 2, spring: 0.3 });
  const [zeros, setZeros] = useState({ ground: 0, space: SPACE_ZERO_INFINITE, spring: 0 });
  const setup = SETUPS[system];
  const x = positions[system];
  const zeroAt = zeroPosition(system, zeros[system]);

  /** Energies in the unit of the axis, from the chosen zero. */
  const energy = (at: number) => potentialFrom(system, at, zeroAt) / setup.perUnit;
  const here = energy(x);
  const start = energy(setup.start);
  const offset = standardPotential(system, zeroAt) / setup.perUnit;
  const spanLo = setup.span[0] / setup.perUnit - offset;
  const spanHi = setup.span[1] / setup.perUnit - offset;

  const scale = tokens.scale;
  const u = (n: number) => n * scale;

  // ---- Layout: the object above, its curve below, on one horizontal axis ----
  const titleRow = u(26);
  const tickRow = u(24);
  const left = u(44);
  const right = width - u(18);
  const plotW = right - left;
  const stripH = Math.max(u(84), height * 0.21);
  const plot = { top: stripH + titleRow, bottom: height - tickRow };
  const plotH = plot.bottom - plot.top;
  const pad = (spanHi - spanLo) * 0.06;
  const toX = (at: number) =>
    left + ((at - setup.axis[0]) / (setup.axis[1] - setup.axis[0])) * plotW;
  const toPosition = (px: number) =>
    setup.axis[0] + ((px - left) / plotW) * (setup.axis[1] - setup.axis[0]);
  const toY = (value: number) =>
    plot.bottom - ((value - spanLo + pad) / (spanHi - spanLo + 2 * pad)) * plotH;
  const inPlot = (px: number, py: number) =>
    px >= left && px <= right && py >= plot.top && py <= plot.bottom;
  const onCurve = (at: number) => at >= setup.curve[0] && at <= setup.curve[1];

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    if (py < stripH) return "position";
    if (!inPlot(px, py)) return null;
    const between = (a: number, b: number) => py >= Math.min(a, b) && py <= Math.max(a, b);
    if (Math.hypot(px - toX(x), py - toY(here)) <= u(7)) return "force";
    if (Math.abs(px - toX(x)) <= u(7) && between(toY(0), toY(here))) return "here";
    if (Math.hypot(px - toX(setup.start), py - toY(start)) <= u(7)) return "start";
    if (Math.abs(px - toX(setup.start)) <= u(7) && between(toY(start), toY(here))) return "difference";
    if (Math.abs(py - toY(0)) <= u(6)) return "zero";
    const at = toPosition(px);
    if (onCurve(at) && Math.abs(py - toY(energy(at))) <= reach) return "here";
    return null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };
    const focus = (key: string) => activeKey === key;

    // ---- The object in its place ----
    const stripTop = u(8);
    const stripBottom = stripH - u(4);
    const midY = (stripTop + stripBottom) / 2;
    const objectR = u(7);
    const hillY = (at: number) =>
      stripBottom - (at / 10) * (stripBottom - stripTop - 2 * objectR);
    const objectY = (at: number) => (system === "ground" ? hillY(at) - objectR : midY);

    ctx.save();
    ctx.beginPath();
    ctx.rect(left, 0, plotW, stripH);
    ctx.clip();
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2);
    if (system === "ground") {
      ctx.beginPath();
      ctx.moveTo(left, hillY(0));
      ctx.lineTo(toX(0), hillY(0));
      ctx.lineTo(toX(10), hillY(10));
      ctx.lineTo(right, hillY(10));
      ctx.stroke();
    } else if (system === "space") {
      ctx.beginPath();
      ctx.arc(toX(0), midY, toX(1) - toX(0), 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba(tokens.blue, 0.3);
      ctx.fill();
      ctx.stroke();
    } else {
      // Wall, coil and block
      const block = u(8);
      line(left + u(1), stripTop, left + u(1), stripBottom);
      const from = left + u(2);
      const to = toX(x) - block;
      const turns = 9;
      const coil = Math.min(u(9), (stripBottom - stripTop) / 4);
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(from, midY);
      for (let i = 0; i < turns * 2; i++) {
        const at = from + ((i + 0.5) / (turns * 2)) * (to - from);
        ctx.lineTo(at, midY + (i % 2 === 0 ? -coil : coil));
      }
      ctx.lineTo(to, midY);
      ctx.stroke();
    }
    ctx.restore();

    // The fixed place to compare with, and the object.
    ctx.strokeStyle = tokens.textLabel;
    ctx.lineWidth = u(1.25);
    ctx.beginPath();
    ctx.arc(toX(setup.start), objectY(setup.start), objectR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = tokens.textBright;
    if (system === "spring") {
      ctx.fillRect(toX(x) - u(8), midY - u(8), u(16), u(16));
    } else {
      ctx.beginPath();
      ctx.arc(toX(x), objectY(x), objectR, 0, Math.PI * 2);
      ctx.fill();
    }
    if (focus("position")) {
      drawFocusRing(ctx, toX(x), objectY(x), objectR + u(7), tokens.cyan, scale);
    }

    // ---- Axes: the numbers follow the zero ----
    const { ticks, step } = niceTicks(spanLo - pad, spanHi + pad, plotH > u(260) ? 6 : 4);
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    ctx.lineWidth = 1;
    for (const tick of ticks) line(left, toY(tick), right, toY(tick));
    ctx.strokeStyle = tokens.axes;
    line(left, plot.top, left, plot.bottom);
    line(left, plot.bottom, right, plot.bottom);
    for (const tick of ticks) {
      drawLabel(ctx, formatTick(tick, step), left - u(6), toY(tick), {
        ...small,
        color: tick === 0 ? tokens.textBright : tokens.textLabel,
        align: "right",
      });
    }
    setup.ticks.forEach((tick, i) => {
      const text = formatTick(tick, system === "spring" ? 0.1 : 1);
      const last = i === setup.ticks.length - 1;
      drawLabel(ctx, last ? `${text} ${setup.unit}` : text, toX(tick), plot.bottom + tickRow * 0.55, {
        ...small,
        align: "center",
      });
    });
    drawLabel(ctx, t(setup.energyUnit === "MJ" ? "axisMega" : "axis"), u(6), stripH + titleRow / 2, {
      bounds,
      color: tokens.textDim,
      font: tokens.fontLabel,
      direction: "inherit",
    });

    // ---- The zero ----
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(focus("zero") ? 3 : 1.5);
    line(left, toY(0), right, toY(0));
    if (zeroAt !== Infinity) {
      ctx.lineWidth = u(1.5);
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(toX(zeroAt), toY(0), u(focus("zero") ? 6 : 4.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // ---- The energy here, and the difference from the start ----
    ctx.lineWidth = u(focus("here") ? 8 : 5);
    ctx.strokeStyle = hexToRgba(tokens.amber, 0.75);
    line(toX(x), toY(0), toX(x), toY(here));
    ctx.strokeStyle = hexToRgba(tokens.cyan, 0.8);
    ctx.lineWidth = u(1.25);
    ctx.setLineDash([u(4), u(3)]);
    line(toX(setup.start), toY(here), toX(x), toY(here));
    ctx.setLineDash([]);
    ctx.lineWidth = u(focus("difference") ? 6 : 3.5);
    line(toX(setup.start), toY(start), toX(setup.start), toY(here));

    // ---- Curve ----
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(focus("here") ? 3 : 2);
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const at = setup.curve[0] + (i / 200) * (setup.curve[1] - setup.curve[0]);
      if (i === 0) ctx.moveTo(toX(at), toY(energy(at)));
      else ctx.lineTo(toX(at), toY(energy(at)));
    }
    ctx.stroke();

    // The slope at the object, from two points close to it: the force.
    const h = (setup.axis[1] - setup.axis[0]) * 1e-4;
    const dx = toX(x + h) - toX(x - h);
    const dy = toY(energy(x + h)) - toY(energy(x - h));
    const half = u(focus("force") ? 40 : 28) / Math.hypot(dx, dy);
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, plot.top, plotW, plotH);
    ctx.clip();
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(focus("force") ? 3.5 : 2.25);
    line(
      toX(x) - dx * half,
      toY(here) - dy * half,
      toX(x) + dx * half,
      toY(here) + dy * half,
    );
    ctx.restore();

    // The two places
    ctx.fillStyle = tokens.bg1;
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.arc(toX(setup.start), toY(start), u(focus("start") ? 6 : 4.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(toX(x), toY(here), u(5), 0, Math.PI * 2);
    ctx.fill();

    // Measurement at the pointer
    if (pointer && inPlot(pointer.x, pointer.y)) {
      const at = toPosition(pointer.x);
      if (onCurve(at)) {
        const value = energy(at);
        const y = toY(value);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        line(left, y, pointer.x, y);
        line(pointer.x, y, pointer.x, plot.bottom);
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawLabel(ctx, `${fixed(value, 1)} ${setup.energyUnit}`, left + u(3), y, {
          ...plate,
          color: tokens.amber,
        });
        drawLabel(ctx, `${fixed(at, setup.digits)} ${setup.unit}`, pointer.x, plot.bottom + tickRow * 0.55, {
          ...plate,
          color: tokens.textBright,
          align: "center",
        });
      }
    }
  });

  const value = (n: number) => `${fixed(n, 1)} ${setup.energyUnit}`;
  const place = (at: number) => (at === Infinity ? "∞" : `${fixed(at, setup.digits)} ${setup.unit}`);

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
              { label: t("here"), value: value(here), color: "var(--color-amber)", guideKey: "here" },
              { label: t(`start.${system}`), value: value(start), guideKey: "start" },
              {
                label: t("difference"),
                value: value(here - start),
                color: "var(--color-cyan)",
                guideKey: "difference",
              },
              {
                label: t("force"),
                value: `${fixed(potentialForce(system, x), 2)} N`,
                color: "var(--color-magenta)",
                guideKey: "force",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="system">
            {SYSTEMS.map((id) => (
              <Button
                key={id}
                active={id === system}
                aria-pressed={id === system}
                onClick={() => setSystem(id)}
              >
                {t(`systems.${id}`)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("zero")}
            guideKey="zero"
            value={zeros[system]}
            min={setup.range[0]}
            max={system === "space" ? SPACE_ZERO_INFINITE : setup.range[1]}
            step={setup.zeroStep}
            onChange={(next) => setZeros((z) => ({ ...z, [system]: Number(next.toFixed(2)) }))}
            display={place(zeroAt)}
          />
          <SceneSlider
            label={t(`position.${system}`)}
            guideKey="position"
            value={x}
            min={setup.range[0]}
            max={setup.range[1]}
            step={setup.step}
            onChange={(next) => setPositions((p) => ({ ...p, [system]: Number(next.toFixed(2)) }))}
            display={place(x)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
