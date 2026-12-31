"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawFocusRing, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { dot, placeLabel } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import {
  CRYOGENS, CRYOGEN_NAMES, boilOff, gasFromLitre, leastPower, type Cryogen,
} from "@/lib/physics/thermodynamics/dictionary-m8a-3";
import { ChoiceRow } from "./m14-choice-row";
import { SceneShell, inPlot, toX, toY, type Plot } from "./m33-kit";
import { drawAxes, drawPoint } from "./m43-kit";
import { ticks } from "./m53-kit";

const LEAKS = [0.1, 0.2, 0.5, 1, 2, 5, 10] as const;
const T_TOP = 125;
/** Powers of ten on the vertical axis. */
const DECADES = [-3, -2, -1, 0, 1];

/** Three figures, without a tail of zeros or an exponent. */
const short = (v: number) => (v >= 100 ? Math.round(v).toLocaleString("en-US") : String(Number(v.toPrecision(3))));

/**
 * Cryogenics, dictionary figure: how much of each cold liquid one leak of heat
 * boils away in an hour, against its boiling point.
 */
export function CryogenBoilOffScene() {
  const t = useTranslations("scenes.cryogenBoilOff");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6, maxHeight: 400, minHeight: 300, initialWidth: 620, fullView: "fill",
  });
  const [liquid, setLiquid] = useState<Cryogen>("He");
  const [leakIndex, setLeakIndex] = useState(3);
  const leak = LEAKS[leakIndex];
  const u = (n: number) => n * tokens.scale;
  const plot: Plot = { left: u(46), right: width - u(14), top: u(30), bottom: height - u(40), x: [0, T_TOP], y: [-3.6, 1.5] };
  const at = (name: Cryogen) => ({ x: CRYOGENS[name].boils, y: Math.log10(boilOff(name, leak)) });

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(plot, x, y)) return null;
    const p = at(liquid);
    if (Math.hypot(x - toX(plot, p.x), y - toY(plot, p.y)) < u(12)) return "rate";
    if (Math.abs(x - toX(plot, p.x)) < u(7) && y > toY(plot, p.y)) return "boils";
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    drawAxes(ctx, tokens, plot, {
      bounds,
      xTicks: ticks(0, 120, 20),
      yTicks: DECADES.map((n) => ({ at: n, text: String(10 ** n) })),
      title: t("rateAxis"),
      xTitle: t("temperatureAxis"),
    });
    const chosen = at(liquid);
    drawPoint(ctx, tokens, plot, chosen.x, chosen.y, tokens.magenta, activeKey === "rate" || activeKey === "boils");
    // Places near the points are kept free of names.
    const taken = CRYOGEN_NAMES.map((name) => {
      const p = at(name);
      return { x: toX(plot, p.x) - u(4), y: toY(plot, p.y) - u(4), width: u(8), height: u(8) };
    });
    for (const name of CRYOGEN_NAMES) {
      if (name === liquid) continue;
      const p = at(name);
      dot(ctx, toX(plot, p.x), toY(plot, p.y), u(4), tokens.cyan);
    }
    if (activeKey === "rate") drawFocusRing(ctx, toX(plot, chosen.x), toY(plot, chosen.y), u(9), tokens.magenta, tokens.scale);
    for (const name of [liquid, ...CRYOGEN_NAMES.filter((n) => n !== liquid)]) {
      const p = at(name);
      const [X, Y] = [toX(plot, p.x), toY(plot, p.y)];
      placeLabel(
        ctx, name,
        [
          { x: X, y: Y - u(16), align: "center" }, { x: X, y: Y + u(17), align: "center" }, { x: X + u(8), y: Y },
          { x: X - u(8), y: Y, align: "right" }, { x: X, y: Y - u(32), align: "center" }, { x: X, y: Y + u(33), align: "center" },
        ],
        {
          bounds, font: tokens.fontHud, color: name === liquid ? tokens.magenta : tokens.textDim,
          scale: tokens.scale, plate: name === liquid ? tokens.bg : undefined,
        },
        taken,
      );
    }
  });

  const rate = boilOff(liquid, leak);
  const hours = 100 / rate;
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("boils"), value: `${CRYOGENS[liquid].boils.toFixed(1)} K`, guideKey: "boils" },
            { label: t("rate"), value: `${short(rate)} L/h`, color: "var(--color-magenta)", guideKey: "rate" },
            {
              label: t("lasts"), guideKey: "lasts",
              value: hours < 96 ? t("hours", { n: Math.round(hours) }) : t("days", { n: Math.round(hours / 24) }),
            },
            { label: t("gas"), value: `${short(Math.round(gasFromLitre(liquid)))} L`, guideKey: "gas" },
            { label: t("power"), value: `${short(leastPower(liquid, leak))} W`, guideKey: "power" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <ChoiceRow
          guideKey="liquid" label={t("liquid")} options={CRYOGEN_NAMES.map((key) => ({ key, label: t(`names.${key}`) }))}
          value={liquid} onChange={setLiquid}
        />
        <SceneSlider
          label={t("leak")} guideKey="leak" value={leakIndex} min={0} max={LEAKS.length - 1} step={1} onChange={setLeakIndex} display={`${leak} W`}
        />
      </SceneControlGroup>
    </SceneShell>
  );
}
