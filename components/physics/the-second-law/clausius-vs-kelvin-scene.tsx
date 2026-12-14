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
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  clausiusViolatorImpliesKelvin,
  kelvinViolatorImpliesClausius,
} from "@/lib/physics/thermodynamics/second-law";

/** Heat handled by the impossible machine, or taken in by the engine, J. */
const HEAT = 100;
/** Smallest gap kept between the two temperatures, K. */
const GAP = 20;

type Mode = "both" | "kToC" | "cToK";
const MODES: readonly Mode[] = ["both", "kToC", "cToK"];

/** Energy in joules along each arrow of a machine; `up` is towards the hot side. */
interface Machine {
  forbidden: boolean;
  hot: { joules: number; up: boolean };
  cold: { joules: number; up: boolean } | null;
}

interface Setup {
  machines: readonly [Machine, Machine];
  /** Work out of the right machine, or passed from left to right. */
  work: { joules: number; link: boolean };
  /** Net change of heat in the hot and cold sides, and net work out, J. */
  net: { hot: number; cold: number; work: number };
}

function setup(mode: Mode, tHot: number, tCold: number): Setup {
  if (mode === "kToC") {
    const r = kelvinViolatorImpliesClausius(HEAT, tHot, tCold);
    return {
      machines: [
        { forbidden: true, hot: { joules: HEAT, up: false }, cold: null },
        {
          forbidden: false,
          hot: { joules: r.hotDelivered, up: true },
          cold: { joules: r.coldExtracted, up: true },
        },
      ],
      work: { joules: r.work, link: true },
      net: { hot: r.hotDelivered - HEAT, cold: -r.coldExtracted, work: 0 },
    };
  }
  if (mode === "cToK") {
    const r = clausiusViolatorImpliesKelvin(HEAT, tHot, tCold);
    return {
      machines: [
        {
          forbidden: true,
          hot: { joules: r.hotDelivered, up: true },
          cold: { joules: r.coldExtracted, up: true },
        },
        {
          forbidden: false,
          hot: { joules: HEAT, up: false },
          cold: { joules: r.coldExtracted, up: false },
        },
      ],
      work: { joules: r.work, link: false },
      net: { hot: r.hotDelivered - HEAT, cold: 0, work: r.work },
    };
  }
  return {
    machines: [
      {
        forbidden: true,
        hot: { joules: HEAT, up: true },
        cold: { joules: HEAT, up: true },
      },
      { forbidden: true, hot: { joules: HEAT, up: false }, cold: null },
    ],
    work: { joules: HEAT, link: false },
    net: { hot: 0, cold: -HEAT, work: HEAT },
  };
}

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
 * The Clausius and Kelvin–Planck statements are one law. Each forbids its own
 * impossible machine. Join either one to an ordinary reversible machine and
 * the pair does what the other statement forbids.
 */
export function ClausiusVsKelvinScene() {
  const t = useTranslations("scenes.clausiusVsKelvin");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [mode, setMode] = useState<Mode>("both");
  const [tHot, setTHot] = useState(400);
  const [tCold, setTCold] = useState(300);
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.5,
    maxHeight: 340,
    minHeight: 290,
    initialWidth: 640,
    fullView: "fill",
  });
  const { machines, work, net } = setup(mode, tHot, tCold);
  const entropy = net.hot / tHot + net.cold / tCold;

  // ---- Layout ----
  const u = (n: number) => n * tokens.scale;
  const bar = u(28);
  const hotTop = u(10);
  const coldTop = height - u(10) - bar;
  const midY = height / 2;
  const r = u(24);
  const xs = [width * 0.2, width * 0.66] as const;

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y <= hotTop + bar) return "hot";
    if (y >= coldTop) return "cold";
    if (Math.abs(y - midY) <= u(16)) {
      const from = work.link ? xs[0] + r : xs[1] + r;
      const to = work.link ? xs[1] - r : width;
      if (x > from && x < to) return "work";
    }
    const near = xs.findIndex((c) => Math.hypot(x - c, y - midY) <= r);
    return near >= 0 && machines[near]!.forbidden ? "broken" : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;

    for (const [key, top, color, kelvin] of [
      ["hot", hotTop, tokens.red, tHot],
      ["cold", coldTop, tokens.blue, tCold],
    ] as const) {
      ctx.fillStyle = hexToRgba(color, on(key) ? 0.4 : 0.25);
      ctx.fillRect(u(8), top, width - u(16), bar);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on(key) ? 2 : 1);
      ctx.strokeRect(u(8), top, width - u(16), bar);
      drawLabel(ctx, t(`${key}Side`), u(16), top + bar / 2, {
        bounds,
        color: tokens.textBright,
        font: tokens.fontHud,
        direction: "inherit",
      });
      drawLabel(ctx, `${kelvin} K`, width - u(16), top + bar / 2, {
        bounds,
        color: tokens.textBright,
        font: tokens.fontHud,
        align: "right",
      });
    }

    // More heat, thicker arrow; the steps are compressed so 1900 J still fits
    const thick = (joules: number) => u(1.5 + 1.5 * Math.sqrt(joules / HEAT));
    const arrow = (
      x0: number,
      y0: number,
      x1: number,
      y1: number,
      joules: number,
      color: string,
      strong: boolean,
    ) => {
      const w = thick(joules) + (strong ? u(1) : 0);
      drawArrow(ctx, x0, y0, x1, y1, color, w, w * 1.6 + u(6));
    };
    const gap = u(5);
    machines.forEach((m, i) => {
      const x = xs[i]!;
      const amount = (joules: number, y: number, color: string) =>
        drawLabel(ctx, `${joules.toFixed(0)} J`, x + u(16), y, {
          bounds,
          color,
          font: tokens.fontHud,
        });
      const up0 = midY - r - gap;
      const up1 = hotTop + bar + gap;
      if (m.hot.up) arrow(x, up0, x, up1, m.hot.joules, tokens.red, on("hot"));
      else arrow(x, up1, x, up0, m.hot.joules, tokens.red, on("hot"));
      amount(m.hot.joules, (up0 + up1) / 2, tokens.red);
      if (m.cold) {
        const down0 = midY + r + gap;
        const down1 = coldTop - gap;
        if (m.cold.up) arrow(x, down1, x, down0, m.cold.joules, tokens.blue, on("cold"));
        else arrow(x, down0, x, down1, m.cold.joules, tokens.blue, on("cold"));
        amount(m.cold.joules, (down0 + down1) / 2, tokens.blue);
      }

      // The machine: a circle, crossed out when it cannot exist
      const color = m.forbidden ? tokens.red : tokens.textDim;
      ctx.fillStyle = hexToRgba(color, 0.15);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(2.5);
      ctx.beginPath();
      ctx.arc(x, midY, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (m.forbidden) {
        const d = r * 0.5;
        ctx.lineWidth = u(4);
        ctx.beginPath();
        ctx.moveTo(x - d, midY - d);
        ctx.lineTo(x + d, midY + d);
        ctx.moveTo(x - d, midY + d);
        ctx.lineTo(x + d, midY - d);
        ctx.stroke();
        if (on("broken")) drawFocusRing(ctx, x, midY, r + u(6), tokens.red, tokens.scale);
      } else {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, midY, u(5), 0, Math.PI * 2);
        ctx.fill();
      }
    });

    const from = (work.link ? xs[0] : xs[1]) + r + gap;
    const to = work.link ? xs[1] - r - gap : width - u(10);
    arrow(from, midY, to, midY, work.joules, tokens.mint, on("work"));
    drawLabel(ctx, `${work.joules.toFixed(0)} J`, (from + to) / 2, midY - u(17), {
      bounds,
      color: tokens.mint,
      font: tokens.fontHud,
      align: "center",
    });
    drawLabel(ctx, t("work"), (from + to) / 2, midY + u(17), {
      bounds,
      color: tokens.textLabel,
      font: tokens.fontHudSmall,
      align: "center",
      direction: "inherit",
    });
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
          <p className="mt-2 px-2 text-sm text-[var(--color-fg-1)]" aria-live="polite">
            {t(`${mode}Text`)}
          </p>
          <SceneReadout
            items={[
              {
                label: t("hot"),
                value: `${signed(net.hot, 0)} J`,
                color: "var(--color-red)",
                guideKey: "hot",
              },
              {
                label: t("cold"),
                value: `${signed(net.cold, 0)} J`,
                color: "var(--color-blue)",
                guideKey: "cold",
              },
              {
                label: t("work"),
                value: `${signed(net.work, 0)} J`,
                color: "var(--color-mint)",
                guideKey: "work",
              },
              {
                label: t("entropy"),
                value: `${signed(entropy, 3)} J/K`,
                color: "var(--color-red)",
                guideKey: "entropy",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="wiring">
            {MODES.map((m) => (
              <Button
                key={m}
                active={mode === m}
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
              >
                {t(m)}
              </Button>
            ))}
          </LinkedRow>
          <SceneSlider
            label={t("hotSide")}
            guideKey="hotSide"
            value={tHot}
            min={330}
            max={600}
            step={10}
            onChange={(v) => setTHot(Math.max(tCold + GAP, v))}
            display={`${tHot} K`}
          />
          <SceneSlider
            label={t("coldSide")}
            guideKey="coldSide"
            value={tCold}
            min={200}
            max={380}
            step={10}
            onChange={(v) => setTCold(Math.min(tHot - GAP, v))}
            display={`${tCold} K`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
