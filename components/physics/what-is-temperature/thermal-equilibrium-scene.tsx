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
  drawArrow,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  mixHex,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  contactFinalTemperature,
  contactPairAt,
  type ContactPair,
} from "@/lib/physics/thermodynamics/temperature";

/** Scene seconds shown, and how many of them pass per real second. */
const DURATION = 300;
const RATE = 20;
/** Block A: about a kilogram of copper. */
const CAPACITY_A = 400;
/** Contact between the blocks and, when not insulated, each block's leak to the room, W/K. */
const CONTACT = 8;
const LEAK = 1;
const ROOM_C = 20;
const T_AXIS_MAX = 100;
const INLINE_MAX_HEIGHT = 420;

const minus = (s: string) => s.replace("-", "−");
const signed = (v: number, digits: number) => (v > 0 ? "+" : "") + minus(v.toFixed(digits));

/** The insulation switch, wired to its guide entry like a slider. */
function InsulationToggle({
  insulated,
  onChange,
  labels,
}: {
  insulated: boolean;
  onChange: (v: boolean) => void;
  labels: { on: string; off: string };
}) {
  const { props } = useFigureLinkTarget("insulation", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      <Button active={insulated} onClick={() => onChange(true)}>
        {labels.on}
      </Button>
      <Button active={!insulated} onClick={() => onChange(false)}>
        {labels.off}
      </Button>
    </div>
  );
}

/**
 * FIG.01d — two blocks in contact. The same heat current G (T_A − T_B) leaves
 * one block and enters the other; without insulation each block also leaks to
 * the room. Both cases are the exact solution of the coupled equations
 * (`contactPairAt`), so the curves do not depend on the frame rate. Time runs
 * twenty times faster than real.
 */
export function ThermalEquilibriumScene() {
  const t = useTranslations("scenes.thermalEquilibrium");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.7,
    maxHeight: INLINE_MAX_HEIGHT,
    minHeight: 340,
    initialWidth: 600,
    fullView: "fill",
  });
  const [startA, setStartA] = useState(80);
  const [startB, setStartB] = useState(20);
  const [capacityB, setCapacityB] = useState(400);
  const [insulated, setInsulated] = useState(true);

  const pair: ContactPair = {
    capacityA: CAPACITY_A,
    capacityB,
    startA,
    startB,
    contact: CONTACT,
    leak: insulated ? 0 : LEAK,
    room: ROOM_C,
  };
  const finalC = contactFinalTemperature(pair);

  // Layout: the blocks in a band on top, the graph below.
  const u = (n: number) => n * tokens.scale;
  // The widest pair of blocks (A, and B at four times A's capacity) must fit the width.
  const objectScale = Math.min(2.6, width / 290, Math.max(tokens.scale, height / INLINE_MAX_HEIGHT));
  const o = (n: number) => n * objectScale;
  const mid = width / 2;
  const blockTop = u(30);
  const blockH = o(46);
  const blockWA = o(64);
  const blockWB = o(64) * Math.sqrt(capacityB / CAPACITY_A);
  const blockMidY = blockTop + blockH / 2;
  const bandBottom = blockTop + blockH + o(5) + u(24);
  const gx = u(44);
  const gy = bandBottom + u(16);
  const gw = width - gx - u(18);
  const gh = height - gy - u(34);
  const xOfT = (s: number) => gx + (s / DURATION) * gw;
  const yOfC = (c: number) => gy + gh - (c / T_AXIS_MAX) * gh;

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (y >= blockTop - u(4) && y <= blockTop + blockH + u(4)) {
      if (Math.abs(x - mid) < u(12)) return "flow";
      if (x >= mid - blockWA && x < mid) return "tempA";
      if (x > mid && x <= mid + blockWB) return "tempB";
      return null;
    }
    if (x < gx || x > gx + gw || y < gy - u(6) || y > gy + gh + u(6)) return null;
    const s = contactPairAt(pair, ((x - gx) / gw) * DURATION);
    const dA = Math.abs(y - yOfC(s.tA));
    const dB = Math.abs(y - yOfC(s.tB));
    if (Math.min(dA, dB) < u(10)) return dA <= dB ? "tempA" : "tempB";
    if (Math.abs(y - yOfC(insulated ? finalC : ROOM_C)) < u(8)) return "final";
    return null;
  });
  const key = hover.activeKey;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: DURATION,
    rate: RATE,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const now = contactPairAt(pair, time);
      const colorA = tokens.red;
      const colorB = tokens.blue;
      const fill = (c: number) => mixHex(tokens.blue, tokens.red, Math.min(1, Math.max(0, c / T_AXIS_MAX)), 0.5);

      // ── Blocks ──
      ctx.fillStyle = fill(now.tA);
      ctx.fillRect(mid - blockWA, blockTop, blockWA, blockH);
      ctx.fillStyle = fill(now.tB);
      ctx.fillRect(mid, blockTop, blockWB, blockH);
      // A block is marked for its temperature and for anything else that is its own.
      const focusA = key === "tempA" || key === "startA" || key === "energyA";
      const focusB = key === "tempB" || key === "startB" || key === "energyB" || key === "capacityB";
      ctx.lineWidth = u(focusA ? 2.5 : 1.5);
      ctx.strokeStyle = focusA ? tokens.textBright : colorA;
      ctx.strokeRect(mid - blockWA, blockTop, blockWA, blockH);
      ctx.lineWidth = u(focusB ? 2.5 : 1.5);
      ctx.strokeStyle = focusB ? tokens.textBright : colorB;
      ctx.strokeRect(mid, blockTop, blockWB, blockH);

      // Insulation: a jacket round the pair. Without it, heat leaks to the room.
      const insFocus = key === "insulation";
      if (insulated) {
        ctx.strokeStyle = insFocus ? tokens.cyan : tokens.textDim;
        ctx.lineWidth = u(3);
        ctx.strokeRect(mid - blockWA - o(5), blockTop - o(5), blockWA + blockWB + o(10), blockH + o(10));
      } else {
        const leakArrow = (x: number, c: number) => {
          const len = Math.min(u(16), (u(16) * Math.abs(c - ROOM_C)) / 40);
          if (len < u(4)) return;
          const y0 = blockTop - u(3);
          const out = c > ROOM_C;
          drawArrow(ctx, x, out ? y0 : y0 - len - u(4), x, out ? y0 - len - u(4) : y0, insFocus ? tokens.cyan : tokens.textDim, u(1.5), u(6));
        };
        leakArrow(mid - blockWA * 0.75, now.tA);
        leakArrow(mid + blockWB * 0.75, now.tB);
      }
      drawLabel(ctx, insulated ? t("insulatedLabel") : t("roomLabel", { temp: ROOM_C }), u(10), blockMidY, {
        bounds,
        color: insFocus ? tokens.cyan : tokens.textDim,
        font: tokens.fontHudSmall,
        direction: "inherit",
      });

      // Heat current across the contact, from the hotter block to the colder.
      const flowFocus = key === "flow";
      if (Math.abs(now.flowAB) > 0.5) {
        const dir = now.flowAB > 0 ? 1 : -1;
        const half = o(14);
        const thick = u(1.5) + u(3.5) * Math.min(1, Math.abs(now.flowAB) / 400);
        drawArrow(ctx, mid - dir * half, blockMidY, mid + dir * half, blockMidY, flowFocus ? tokens.cyan : tokens.textBright, thick, u(7) + thick);
      }
      if (flowFocus) drawFocusRing(ctx, mid, blockMidY, o(20), tokens.cyan, tokens.scale);

      // Names and temperatures under the blocks, on either side of the contact.
      const labelY = blockTop + blockH + o(5) + u(12);
      drawLabel(ctx, `A  ${minus(now.tA.toFixed(1))} °C`, mid - u(8), labelY, {
        bounds,
        color: colorA,
        align: "right",
        font: tokens.fontHudLarge,
      });
      drawLabel(ctx, `B  ${minus(now.tB.toFixed(1))} °C`, mid + u(8), labelY, {
        bounds,
        color: colorB,
        font: tokens.fontHudLarge,
      });

      // ── Graph ──
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const c of [25, 50, 75, 100]) {
        ctx.moveTo(gx, yOfC(c));
        ctx.lineTo(gx + gw, yOfC(c));
      }
      for (let s = 60; s <= DURATION; s += 60) {
        ctx.moveTo(xOfT(s), gy);
        ctx.lineTo(xOfT(s), gy + gh);
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      // Where it ends: the common temperature, and the room when heat leaks.
      const finalFocus = key === "final";
      const level = (c: number, color: string, strong: boolean) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = strong ? u(1.5) : 1;
        ctx.setLineDash([u(3), u(4)]);
        ctx.beginPath();
        ctx.moveTo(gx, yOfC(c));
        ctx.lineTo(gx + gw, yOfC(c));
        ctx.stroke();
        ctx.setLineDash([]);
      };
      level(finalC, insulated ? (finalFocus ? tokens.cyan : tokens.mint) : tokens.axes, insulated && finalFocus);
      if (!insulated) level(ROOM_C, finalFocus ? tokens.cyan : tokens.mint, finalFocus);

      // The two curves: faint for the whole run, bright up to now.
      const curve = (pick: (s: { tA: number; tB: number }) => number, color: string, dash: number[], upTo: number, alpha: number, lw: number) => {
        ctx.strokeStyle = hexToRgba(color, alpha);
        ctx.lineWidth = lw;
        ctx.setLineDash(dash);
        ctx.beginPath();
        const steps = Math.max(2, Math.ceil((upTo / DURATION) * 150));
        for (let i = 0; i <= steps; i++) {
          const s = (upTo * i) / steps;
          const y = yOfC(pick(contactPairAt(pair, s)));
          if (i === 0) ctx.moveTo(xOfT(s), y);
          else ctx.lineTo(xOfT(s), y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      };
      const dashB = [u(7), u(4)];
      const dimA = key === "tempB" ? 0.35 : 1;
      const dimB = key === "tempA" ? 0.35 : 1;
      curve((s) => s.tA, colorA, [], DURATION, 0.3 * dimA, u(1.5));
      curve((s) => s.tB, colorB, dashB, DURATION, 0.3 * dimB, u(1.5));
      if (time > 0) {
        curve((s) => s.tA, colorA, [], time, dimA, u(key === "tempA" ? 3 : 2));
        curve((s) => s.tB, colorB, dashB, time, dimB, u(key === "tempB" ? 3 : 2));
      }
      for (const [c, color] of [
        [now.tA, colorA],
        [now.tB, colorB],
      ] as const) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(xOfT(time), yOfC(c), u(4), 0, Math.PI * 2);
        ctx.fill();
      }

      // Labels after the curves.
      for (const c of [0, 25, 50, 75, 100]) {
        drawLabel(ctx, String(c), gx - u(6), yOfC(c), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
      }
      for (let s = 0; s <= DURATION; s += 60) {
        drawLabel(ctx, String(s), xOfT(s), gy + gh + u(12), { bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall });
      }
      drawLabel(ctx, "°C", gx - u(6), gy - u(15), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });
      drawLabel(ctx, "t (s)", gx + gw, gy + gh + u(27), { bounds, color: tokens.textLabel, align: "right", font: tokens.fontHudSmall });

      // Curve names at the start: the hotter one above its curve, the colder below.
      const aAbove = startA >= startB;
      drawLabel(ctx, "A", gx + u(8), yOfC(startA) + (aAbove ? -u(11) : u(11)), {
        bounds,
        color: colorA,
        font: tokens.fontLabel,
        plate: tokens.bg,
        scale: tokens.scale,
      });
      drawLabel(ctx, "B", gx + u(8), yOfC(startB) + (aAbove ? u(11) : -u(11)), {
        bounds,
        color: colorB,
        font: tokens.fontLabel,
        plate: tokens.bg,
        scale: tokens.scale,
      });
      // Level names at the far end. The upper level's name goes above its line and the
      // lower one's below, unless that would put it on the time axis.
      const finalAbove = insulated || finalC >= ROOM_C;
      const finalLabelAbove = finalAbove || finalC < 10;
      drawLabel(ctx, "T_f", gx + gw - u(4), yOfC(finalC) + (finalLabelAbove ? -u(10) : u(10)), {
        bounds,
        color: insulated ? tokens.mint : tokens.textLabel,
        align: "right",
        font: tokens.fontHudSmall,
        plate: tokens.bg,
        scale: tokens.scale,
      });
      if (!insulated) {
        drawLabel(ctx, t("room"), gx + gw - u(4), yOfC(ROOM_C) + (finalAbove ? u(10) : -u(10)), {
          bounds,
          color: tokens.mint,
          align: "right",
          font: tokens.fontHudSmall,
          plate: tokens.bg,
          scale: tokens.scale,
          direction: "inherit",
        });
      }

      // Measurement guidelines while the pointer is on the plot.
      const p = hover.pointer;
      if (p && p.x >= gx && p.x <= gx + gw && p.y >= gy && p.y <= gy + gh) {
        const sec = ((p.x - gx) / gw) * DURATION;
        const at = contactPairAt(pair, sec);
        const useA = Math.abs(p.y - yOfC(at.tA)) <= Math.abs(p.y - yOfC(at.tB));
        const val = useA ? at.tA : at.tB;
        const color = useA ? colorA : colorB;
        const px = xOfT(sec);
        const py = yOfC(val);
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.setLineDash([u(4), u(3)]);
        ctx.beginPath();
        ctx.moveTo(gx, py);
        ctx.lineTo(px, py);
        ctx.lineTo(px, gy + gh);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tokens.bg1;
        ctx.beginPath();
        ctx.arc(px, py, u(5), 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = u(2);
        ctx.stroke();
        drawLabel(ctx, `${minus(val.toFixed(1))} °C`, gx + u(4), py - u(10), {
          bounds,
          color,
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        });
        drawLabel(ctx, `${sec.toFixed(0)} s`, px, gy + gh - u(10), {
          bounds,
          color: tokens.textBright,
          align: "center",
          font: tokens.fontHudSmall,
          plate: tokens.bg1,
          scale: tokens.scale,
        });
      }
    },
  });

  const shown = contactPairAt(pair, Math.min(playback.time, DURATION));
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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("speed", { rate: RATE })} noteKey="speed" />
          <SceneReadout
            items={[
              { label: <>T<sub>A</sub></>, value: `${minus(shown.tA.toFixed(1))} °C`, color: "var(--color-red)", guideKey: "tempA" },
              { label: <>T<sub>B</sub></>, value: `${minus(shown.tB.toFixed(1))} °C`, color: "var(--color-blue)", guideKey: "tempB" },
              { label: t("flow"), value: `${signed(shown.flowAB, 0)} W`, guideKey: "flow" },
              {
                label: insulated ? <>T<sub>f</sub></> : t("room"),
                value: `${minus((insulated ? finalC : ROOM_C).toFixed(1))} °C`,
                color: "var(--color-mint)",
                guideKey: "final",
              },
              { label: <>ΔU<sub>A</sub></>, value: `${signed(shown.energyA / 1000, 2)} kJ`, guideKey: "energyA" },
              { label: <>ΔU<sub>B</sub></>, value: `${signed(shown.energyB / 1000, 2)} kJ`, guideKey: "energyB" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("startA")}
            guideKey="startA"
            value={startA}
            min={0}
            max={100}
            step={1}
            onChange={setStartA}
            display={`${startA} °C`}
          />
          <SceneSlider
            label={t("startB")}
            guideKey="startB"
            value={startB}
            min={0}
            max={100}
            step={1}
            onChange={setStartB}
            display={`${startB} °C`}
          />
          <SceneSlider
            label={t("capacityB")}
            guideKey="capacityB"
            value={capacityB}
            min={100}
            max={1600}
            step={50}
            onChange={setCapacityB}
            display={`${capacityB} J/K`}
          />
          <InsulationToggle insulated={insulated} onChange={setInsulated} labels={{ on: t("insulationOn"), off: t("insulationOff") }} />
        </SceneControlGroup>
      </div>
    </div>
  );
}
