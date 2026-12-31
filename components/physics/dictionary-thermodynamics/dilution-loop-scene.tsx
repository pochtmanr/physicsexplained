"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, SceneControls, ScenePanel, SceneReadout, SceneSlider, drawLabel, hexToRgba, syncCanvas, useSceneHover, useScenePlayback,
  useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { flowInLitres, mixingPower } from "@/lib/physics/thermodynamics/dictionary-m8a-3";
import { polyline } from "./m24-kit";
import { SceneShell } from "./m33-kit";

/** Seconds one helium-3 atom of the drawing takes round the loop. */
const LAP = 12;
type Pt = readonly [number, number];

/** Points of a path and the distance to each. */
function measured(points: readonly Pt[]) {
  const far = [0];
  for (let i = 1; i < points.length; i++) {
    far.push(far[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  }
  return {
    at(part: number): Pt {
      const d = (((part % 1) + 1) % 1) * far[far.length - 1];
      let i = 1;
      while (i < far.length - 1 && far[i] < d) i++;
      const f = (d - far[i - 1]) / (far[i] - far[i - 1] || 1);
      const [a, b] = [points[i - 1], points[i]];
      return [a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1])];
    },
  };
}

/**
 * Dilution refrigerator, dictionary figure: the closed loop of helium-3. It
 * comes down as a liquid, crosses the boundary in the mixing chamber, where it
 * takes up heat, and returns through the still to the pump.
 */
export function DilutionLoopScene() {
  const t = useTranslations("scenes.dilutionLoop");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72, maxHeight: 460, minHeight: 320, initialWidth: 620, fullView: "fill",
  });
  const [flow, setFlow] = useState(500);
  const [milli, setMilli] = useState(100);
  const u = (n: number) => n * tokens.scale;

  // ---- Layout: one column of parts, their names beside it ----
  const partW = Math.min(u(230), Math.max(u(92), width * 0.38));
  const x0 = Math.max(u(8), width * 0.42 - partW * 0.95);
  const x1 = x0 + partW;
  const row = (f: number) => u(10) + f * (height - u(20));
  const parts = {
    pump: { top: row(0), bottom: row(0.1) },
    precooler: { top: row(0.2), bottom: row(0.28) },
    still: { top: row(0.37), bottom: row(0.5) },
    exchanger: { top: row(0.56), bottom: row(0.7) },
    mixer: { top: row(0.76), bottom: row(1) },
  } as const;
  type Part = keyof typeof parts;
  const down = x0 + partW * 0.24;
  const up = x0 + partW * 0.76;
  const boundary = (parts.mixer.top + parts.mixer.bottom) / 2;
  const middle = (p: Part) => (parts[p].top + parts[p].bottom) / 2;
  const floor = parts.mixer.bottom - u(8);
  const loop: Pt[] = [
    [up, middle("pump")], [down, middle("pump")], [down, boundary - u(4)], [down, floor], [up, floor], [up, middle("pump")],
  ];

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x < x0 || x > width) return null;
    const hit = (Object.keys(parts) as Part[]).find((p) => y >= parts[p].top && y <= parts[p].bottom);
    if (hit === "pump") return "pumped";
    if (hit === "mixer") return "power";
    return hit === "precooler" ? null : (hit ?? null);
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: LAP,
    draw: (clock) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const box = (p: Part, on: boolean, fill?: string) => {
        const { top, bottom } = parts[p];
        if (fill) {
          ctx.fillStyle = fill;
          ctx.fillRect(x0, top, partW, bottom - top);
        }
        ctx.strokeStyle = on ? tokens.magenta : tokens.textDim;
        ctx.lineWidth = u(on ? 2.6 : 1.5);
        ctx.strokeRect(x0, top, partW, bottom - top);
      };

      // Liquids: the dilute column reaches from the mixing chamber into the still.
      const poor = hexToRgba(tokens.blue, 0.28);
      const rich = hexToRgba(tokens.amber, 0.28);
      const tube = u(7);
      ctx.fillStyle = poor;
      ctx.fillRect(up - tube, parts.still.top + (parts.still.bottom - parts.still.top) * 0.45, tube * 2, boundary - parts.still.top);
      ctx.fillRect(x0, parts.still.top + (parts.still.bottom - parts.still.top) * 0.45, partW, (parts.still.bottom - parts.still.top) * 0.55);
      ctx.fillStyle = rich;
      ctx.fillRect(down - tube, parts.precooler.top, tube * 2, parts.mixer.top - parts.precooler.top);
      ctx.fillRect(x0, parts.mixer.top, partW, boundary - parts.mixer.top);
      ctx.fillStyle = poor;
      ctx.fillRect(x0, boundary, partW, parts.mixer.bottom - boundary);
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.5);
      ctx.setLineDash([u(5), u(3)]);
      polyline(ctx, [[x0, boundary], [x1, boundary]]);
      ctx.stroke();
      ctx.setLineDash([]);

      box("pump", activeKey === "pumped");
      box("precooler", false);
      box("still", activeKey === "still");
      box("exchanger", activeKey === "exchanger");
      box("mixer", activeKey === "power" || activeKey === "perMole");

      ctx.strokeStyle = hexToRgba(tokens.textDim, 0.6);
      ctx.lineWidth = u(1);
      polyline(ctx, loop);
      ctx.stroke();

      const path = measured(loop);
      const count = Math.max(3, Math.round(3 + flow / 55));
      ctx.fillStyle = tokens.textBright;
      for (let i = 0; i < count; i++) {
        const [x, y] = path.at(i / count + clock / LAP);
        ctx.beginPath();
        ctx.arc(x, y, u(activeKey === "flow" ? 3.6 : 2.6), 0, Math.PI * 2);
        ctx.fill();
      }

      // Names and temperatures.
      const name = (p: Part, text: string, value: string) => {
        const y = middle(p);
        const opts = { bounds, direction: "inherit" as const };
        drawLabel(ctx, text, x1 + u(8), y - u(7), { ...opts, font: tokens.fontHud, color: tokens.textBright });
        drawLabel(ctx, value, x1 + u(8), y + u(8), { ...opts, font: tokens.fontHudSmall, color: tokens.textLabel });
      };
      name("pump", t("pump"), t("room"));
      name("precooler", t("precooler"), "1 K");
      name("still", t("still"), "0.7 K");
      name("exchanger", t("exchanger"), `0.7 K → ${milli} mK`);
      name("mixer", t("mixer"), `${milli} mK`);
      const inside = { bounds, font: tokens.fontHudSmall, align: "center", direction: "inherit", plate: tokens.bg, scale: tokens.scale } as const;
      const mid = (x0 + x1) / 2;
      drawLabel(ctx, t("rich"), mid, (parts.mixer.top + boundary) / 2, { ...inside, color: tokens.amber });
      drawLabel(ctx, t("poor"), mid, (boundary + parts.mixer.bottom) / 2 - u(3), { ...inside, color: tokens.blue });
    },
  });

  const watts = mixingPower(flow * 1e-6, milli / 1000);
  const perMole = mixingPower(1, milli / 1000);
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneControls playback={playback} />
        <SceneReadout
          items={[
            { label: t("power"), value: `${Number((watts * 1e6).toPrecision(3))} µW`, color: "var(--color-magenta)", guideKey: "power" },
            { label: t("perMole"), value: perMole < 0.1 ? `${Number((perMole * 1000).toPrecision(3))} mJ/mol` : `${Number(perMole.toPrecision(3))} J/mol`, guideKey: "perMole" },
            { label: t("pumped"), value: `${flowInLitres(flow * 1e-6).toFixed(2)} L/min`, guideKey: "pumped" },
            { label: t("still"), value: "0.7 K", guideKey: "still" },
            { label: t("exchanger"), value: `0.7 K → ${milli} mK`, guideKey: "exchanger" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("temperature")} guideKey="temperature" value={milli} min={5} max={150} step={5} onChange={setMilli} display={`${milli} mK`} />
        <SceneSlider label={t("flow")} guideKey="flow" value={flow} min={50} max={2000} step={50} onChange={setFlow} display={`${flow} µmol/s`} />
      </SceneControlGroup>
    </SceneShell>
  );
}
