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
import { BLOCKS, ZERO_CELSIUS } from "@/lib/physics/thermodynamics/entropy-ledger";
import { FILM_LENGTH, filmTallies } from "@/lib/physics/thermodynamics/second-law-figures";

/** Scene seconds per real second. */
const RATE = 20;
/** Ends of the two accounts: room for blocks at 100 °C and 0 °C. */
const ENERGY_TOP = 20_000;
const ENTROPY_TOP = 70;
/** Heat flow at first contact between 100 °C and 0 °C, W. */
const FLOW_MAX = (BLOCKS.capacity * 50) / BLOCKS.tau;
/** Canvas width (at scale 1) below which the two accounts are stacked. */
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
 * A film of two blocks in contact, with two accounts kept beside it. The energy
 * account closes at zero in either direction of the film. The entropy account
 * closes above zero forwards and below zero backwards.
 */
export function EnergyAllowsEntropyForbidsScene() {
  const t = useTranslations("scenes.energyAllowsEntropyForbids");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.35 : 0.55,
    maxHeight: tall ? 480 : 380,
    minHeight: tall ? 430 : 330,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;
  const stacked = width < u(STACK_BELOW);
  useEffect(() => setTall(stacked), [stacked]);

  const [startA, setStartA] = useState(80);
  const [startB, setStartB] = useState(20);
  const [backwards, setBackwards] = useState(false);
  const at = (time: number) =>
    filmTallies(startA + ZERO_CELSIUS, startB + ZERO_CELSIUS, time, backwards);

  // ---- Layout: the blocks, then the two accounts ----
  const blocksH = height * (stacked ? 0.34 : 0.42);
  const block = Math.min(width / 2 - u(20), blocksH - u(30));
  const middle = width / 2;
  const blockTop = (blocksH - block) / 2;
  const accountsH = height - blocksH - u(6);
  const accountH = stacked ? accountsH / 2 : accountsH;
  const accountW = (stacked ? width : width / 2) - u(16);
  const titleRow = u(24);
  const rowH = (accountH - titleRow) / 3;
  const barH = Math.min(u(22), rowH * 0.55);
  const accounts = (["energy", "entropy"] as const).map((key, i) => {
    const x0 = u(8) + (stacked ? 0 : (i * width) / 2);
    const top = blocksH + (stacked ? i * accountH : 0);
    const from = x0 + u(46);
    const to = x0 + accountW - u(72);
    return { key, x0, x1: x0 + accountW, top, zero: (from + to) / 2, half: (to - from) / 2 };
  });
  const rowY = (top: number, row: number) => top + titleRow + rowH * (row + 0.5);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y < blocksH) {
      if (y < blockTop || y > blockTop + block || Math.abs(x - middle) > block) return null;
      if (Math.abs(y - (blockTop + block * 0.7)) <= u(12)) return "heat";
      return x < middle ? "a" : "b";
    }
    const account = accounts.find(
      (p) => x >= p.x0 && x <= p.x1 && y >= p.top + titleRow && y <= p.top + accountH,
    );
    if (!account) return null;
    const row = Math.min(2, Math.floor((y - account.top - titleRow) / rowH));
    return row === 0 ? "a" : row === 1 ? "b" : account.key;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: FILM_LENGTH,
    rate: RATE,
    draw: (now) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (key: string) => activeKey === key;
      const s = at(now);

      // ---- The blocks, sealed off from everything else ----
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1);
      ctx.setLineDash([u(4), u(3)]);
      ctx.strokeRect(middle - block - u(7), blockTop - u(7), 2 * block + u(14), block + u(14));
      ctx.setLineDash([]);
      for (const [key, name, kelvin, x, edge] of [
        ["a", "A", s.a, middle - block, tokens.amber],
        ["b", "B", s.b, middle, tokens.cyan],
      ] as const) {
        const celsius = kelvin - ZERO_CELSIUS;
        const warmth = Math.min(1, Math.max(0, celsius / 100));
        ctx.fillStyle = hexToRgba(tokens.blue, 0.4 * (1 - warmth));
        ctx.fillRect(x, blockTop, block, block);
        ctx.fillStyle = hexToRgba(tokens.red, 0.4 * warmth);
        ctx.fillRect(x, blockTop, block, block);
        ctx.strokeStyle = edge;
        ctx.lineWidth = u(on(key) ? 3 : 1.5);
        const inset = ctx.lineWidth / 2;
        ctx.strokeRect(x + inset, blockTop + inset, block - 2 * inset, block - 2 * inset);
        const label = { bounds, color: tokens.textBright, align: "center" } as const;
        drawLabel(ctx, name, x + block / 2, blockTop + block * 0.18, {
          ...label,
          font: tokens.fontHud,
        });
        drawLabel(ctx, `${celsius.toFixed(0)} °C`, x + block / 2, blockTop + block * 0.42, {
          ...label,
          font: tokens.fontHudLarge,
        });
      }
      const strength = Math.abs(s.flow) / FLOW_MAX;
      if (strength > 0.01) {
        const way = Math.sign(s.flow);
        const reach = Math.max(u(8), block * 0.75 * strength);
        const y = blockTop + block * 0.7;
        drawArrow(
          ctx,
          middle - way * reach,
          y,
          middle + way * reach,
          y,
          tokens.textBright,
          u((on("heat") ? 3 : 2) + 3 * strength),
          u(7 + 5 * strength),
        );
      }

      // ---- The accounts: gains one way from the zero line, losses the other ----
      for (const p of accounts) {
        const energy = p.key === "energy";
        const values = energy
          ? [s.energyA, s.energyB, s.energyTotal]
          : [s.entropyA, s.entropyB, s.entropyTotal];
        const top = energy ? ENERGY_TOP : ENTROPY_TOP;
        drawLabel(ctx, t(`${p.key}Account`), p.x0, p.top + titleRow / 2, {
          bounds,
          color: tokens.textDim,
          font: tokens.fontLabel,
          direction: "inherit",
        });
        const verdict = energy ? s.firstLaw : s.secondLaw;
        const colors = [tokens.amber, tokens.cyan, verdict ? tokens.mint : tokens.red];
        // A rule above the sum, as in a written account
        ctx.strokeStyle = hexToRgba(tokens.axes, 0.5);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x0, p.top + titleRow + 2 * rowH);
        ctx.lineTo(p.x1, p.top + titleRow + 2 * rowH);
        ctx.stroke();
        values.forEach((value, row) => {
          const y = rowY(p.top, row);
          const key = row === 0 ? "a" : row === 1 ? "b" : p.key;
          const color = colors[row]!;
          const length = Math.max(-1, Math.min(1, value / top)) * p.half;
          ctx.fillStyle = hexToRgba(color, on(key) ? 0.85 : 0.55);
          ctx.fillRect(Math.min(p.zero, p.zero + length), y - barH / 2, Math.abs(length), barH);
          ctx.strokeStyle = color;
          ctx.lineWidth = u(on(key) ? 2 : 1);
          ctx.strokeRect(Math.min(p.zero, p.zero + length), y - barH / 2, Math.abs(length), barH);
          drawLabel(ctx, ["A", "B", "A + B"][row]!, p.x0, y, {
            bounds,
            color: tokens.textLabel,
            font: tokens.fontHudSmall,
          });
          drawLabel(
            ctx,
            energy ? `${signed(value / 1000, 1)} kJ` : `${signed(value, 1)} J/K`,
            p.x1,
            y,
            {
              bounds,
              color: row === 2 ? color : tokens.textBright,
              font: tokens.fontHudSmall,
              align: "right",
            },
          );
        });
        ctx.strokeStyle = tokens.axes;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.zero, p.top + titleRow);
        ctx.lineTo(p.zero, p.top + accountH - u(4));
        ctx.stroke();
      }
    },
  });

  const shown = at(playback.time);
  const celsius = (kelvin: number) => `${(kelvin - ZERO_CELSIUS).toFixed(1)} °C`;
  const heat = Math.abs(shown.energyA) / 1000;
  const way = heat < 0.05 ? "" : shown.energyA < 0 ? " A → B" : " B → A";
  const totalColor = shown.secondLaw ? "var(--color-mint)" : "var(--color-red)";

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
          <p className="mt-2 px-2 text-sm text-[var(--color-fg-1)]" aria-live="polite">
            {t(shown.secondLaw ? "allowed" : "forbidden")}
          </p>
          <SceneReadout
            items={[
              { label: t("a"), value: celsius(shown.a), color: "var(--color-amber)", guideKey: "a" },
              { label: t("b"), value: celsius(shown.b), color: "var(--color-cyan)", guideKey: "b" },
              { label: t("heat"), value: `${heat.toFixed(1)} kJ${way}`, guideKey: "heat" },
              {
                label: t("energy"),
                value: `${signed(shown.energyTotal, 0)} J`,
                color: "var(--color-mint)",
                guideKey: "energy",
              },
              {
                label: t("entropy"),
                value: `${signed(shown.entropyTotal, 2)} J/K`,
                color: totalColor,
                guideKey: "entropy",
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
            label={t("startA")}
            guideKey="startA"
            value={startA}
            min={0}
            max={100}
            step={5}
            onChange={setStartA}
            display={`${startA} °C`}
          />
          <SceneSlider
            label={t("startB")}
            guideKey="startB"
            value={startB}
            min={0}
            max={100}
            step={5}
            onChange={setStartB}
            display={`${startB} °C`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
