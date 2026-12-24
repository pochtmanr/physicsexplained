"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { scientific } from "@/components/playgrounds/matter-wave-lab/format";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
  drawChargeGlyph,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  type ScenePlayback,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { deflectElectron, electronAt, gravityDrop, type Deflection } from "@/lib/physics/electron-deflection";

/** Inline height cap; the drawing grows past it in full view. */
const MAX_HEIGHT = 420;
/** What the view always shows, cm. x = 0 is the far end of the plates, y = 0 the middle of the gap. */
const X_GUN = -7.5;
const X_MIN = -8.5;
const X_MAX = 12;
const HALF_H = 6;
/** Half the height of the screen, cm: no setting that clears the plates lands beyond it. */
const SCREEN_HALF = 5.5;
/** Plates 2.0 cm apart, 10 cm from their far end to the screen. */
const GAP = 0.02;
const SCREEN_DISTANCE = 0.1;
/** Largest plate voltage, V; the force arrow has full length there. */
const MAX_PLATE_VOLTAGE = 300;
/** Nanoseconds of flight shown per second. */
const NS_PER_SECOND = 2;

const tubeFor = (plateVoltage: number, accelVoltage: number, plateCm: number) =>
  deflectElectron({ plateVoltage, accelVoltage, plateLength: plateCm / 100, gap: GAP, screenDistance: SCREEN_DISTANCE });
/** Flight time from the gun to the plates' entrance, s. */
const leadTime = (d: Deflection, plateCm: number) => (-plateCm - X_GUN) / 100 / d.speed;
/** Scene seconds from the gun to the end of the path. */
const runLength = (d: Deflection, plateCm: number) =>
  ((leadTime(d, plateCm) + d.timeTotal) * 1e9) / NS_PER_SECOND;
/** Centimetres with a true minus sign. */
const cm = (metres: number) => `${(metres * 100).toFixed(2).replace("-", "−")} cm`;

/**
 * FIG.02d — an electron crosses the field between two charged plates and flies
 * on to a screen: a parabola inside, a straight line after, drawn to one scale
 * in both directions. The defaults are the tube of the topic's exam problem.
 */
export function ElectronDeflectionScene() {
  const t = useTranslations("scenes.electronDeflection");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: MAX_HEIGHT,
    minHeight: 190,
    initialWidth: 640,
    fullView: "fill",
  });
  const [plateVoltage, setPlateVoltage] = useState(300);
  const [accelVoltage, setAccelVoltage] = useState(1140);
  const [plateCm, setPlateCm] = useState(4);
  const playbackRef = useRef<ScenePlayback | null>(null);

  const d = tubeFor(plateVoltage, accelVoltage, plateCm);
  const lead = leadTime(d, plateCm);
  const duration = runLength(d, plateCm);

  // ---- Layout: one scale both ways, centred ----
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const perCm = Math.min(width / (X_MAX - X_MIN), height / (2 * HALF_H));
  const objectScale = Math.min(2, Math.max(scale, height / MAX_HEIGHT));
  const o = (n: number) => n * objectScale;
  const left = (width - (X_MAX - X_MIN) * perCm) / 2;
  const cy = height / 2;
  const px = (xCm: number) => left + (xCm - X_MIN) * perCm;
  const py = (yCm: number) => cy - yCm * perCm;
  const halfGap = (GAP / 2) * 100;
  const plateH = Math.max(u(4), 0.15 * perCm);
  const screenX = px(SCREEN_DISTANCE * 100);
  const ballR = o(6);

  /** Electron `sceneTime` seconds into the run: its place in cm, and whether the field acts on it. */
  const stateAt = (sceneTime: number) => {
    const time = sceneTime * NS_PER_SECOND * 1e-9 - lead;
    const p = electronAt(d, time);
    return { x: p.x * 100 - plateCm, y: p.y * 100, inField: time >= 0 && time < d.timeInPlates };
  };
  const exit = { x: d.speed * d.timeInPlates * 100 - plateCm, y: d.exitY * 100 };
  const end = stateAt(duration);
  const forceLen = (plateVoltage / MAX_PLATE_VOLTAGE) * Math.min(o(26), halfGap * perCm);

  const { activeKey } = useSceneHover(canvasRef, (mx, my) => {
    const near = u(9);
    const s = stateAt(playbackRef.current?.getTime() ?? 0);
    if (Math.hypot(mx - px(s.x), my - py(s.y)) <= ballR + near) return "force";
    if (Math.hypot(mx - px(exit.x), my - py(exit.y)) <= near) return "exit";
    if (Math.abs(mx - screenX) <= near) return "screen";
    if (mx >= px(-plateCm) - near && mx <= px(0) + near) {
      const off = Math.abs(my - cy) - halfGap * perCm;
      if (off < 0) return "field";
      if (off <= plateH + u(16)) return "plateVoltage";
    }
    if (mx <= px(X_GUN) + near && Math.abs(my - cy) <= 0.6 * perCm + near) return "speed";
    if (mx > px(0) && mx < screenX && Math.abs(my - py(exit.y + ((mx - px(0)) / perCm) * d.exitSlope)) <= near) return "straight";
    return null;
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const on = (k: string) => activeKey === k;
      const s = stateAt(time);
      const line = (x0: number, y0: number, x1: number, y1: number) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      };

      // The way it would go with no field.
      ctx.strokeStyle = hexToRgba(tokens.axes, 0.6);
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(4)]);
      line(px(X_GUN), cy, screenX, cy);
      ctx.setLineDash([]);

      // Field between the plates: from the positive one to the negative one.
      if (plateVoltage !== 0) {
        const down = plateVoltage > 0 ? 1 : -1;
        const reach = halfGap * perCm - plateH / 2 - u(3);
        const color = hexToRgba(tokens.amber, on("field") ? 1 : 0.55);
        const n = Math.max(2, Math.round(plateCm));
        for (let i = 0; i < n; i++) {
          const x = px(-plateCm + ((i + 0.5) * plateCm) / n);
          drawArrow(ctx, x, cy - down * reach, x, cy + down * reach, color, on("field") ? u(2) : u(1.2), u(6));
        }
      }

      // Plates, with their signs on the outside.
      const plateW = plateCm * perCm;
      const platesOn = on("plateVoltage") || on("plateLength");
      for (const side of [1, -1] as const) {
        const sign = Math.sign(plateVoltage) * side;
        const color = sign > 0 ? tokens.red : sign < 0 ? tokens.blue : tokens.textMute;
        const y = py(side * halfGap) + (side > 0 ? -plateH : 0);
        ctx.fillStyle = hexToRgba(color, platesOn ? 0.75 : 0.45);
        ctx.strokeStyle = color;
        ctx.lineWidth = platesOn ? u(2) : u(1.2);
        ctx.fillRect(px(-plateCm), y, plateW, plateH);
        ctx.strokeRect(px(-plateCm), y, plateW, plateH);
        if (sign === 0) continue;
        const sy = side > 0 ? y - u(9) : y + plateH + u(9);
        const arm = u(4);
        ctx.lineWidth = u(1.5);
        for (let i = 0; i < 3; i++) {
          const sx = px(-plateCm + ((i + 0.5) * plateCm) / 3);
          line(sx - arm, sy, sx + arm, sy);
          if (sign > 0) line(sx, sy - arm, sx, sy + arm);
        }
      }

      // Electron gun: a box with a slit.
      ctx.fillStyle = hexToRgba(tokens.textLabel, 0.25);
      ctx.strokeStyle = on("speed") || on("accelVoltage") ? tokens.cyan : tokens.textLabel;
      ctx.lineWidth = on("speed") || on("accelVoltage") ? u(2) : u(1.2);
      const gunX = px(X_GUN - 0.8);
      ctx.fillRect(gunX, py(0.6), 0.8 * perCm, 1.2 * perCm);
      ctx.strokeRect(gunX, py(0.6), 0.8 * perCm, 1.2 * perCm);

      // Screen with a centimetre scale on its far side.
      ctx.strokeStyle = on("screen") ? tokens.cyan : tokens.textLabel;
      ctx.lineWidth = u(3);
      line(screenX, py(SCREEN_HALF), screenX, py(-SCREEN_HALF));
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      for (let c = -5; c <= 5; c++) line(screenX, py(c), screenX + u(c % 2 === 0 ? 6 : 3), py(c));

      // The whole path, faint, then the part already flown.
      const trace = (until: number) => {
        ctx.beginPath();
        const steps = 120;
        for (let i = 0; i <= steps; i++) {
          const p = stateAt((until * i) / steps);
          if (i === 0) ctx.moveTo(px(p.x), py(p.y));
          else ctx.lineTo(px(p.x), py(p.y));
        }
        ctx.stroke();
      };
      ctx.strokeStyle = hexToRgba(tokens.cyan, 0.35);
      ctx.lineWidth = u(1.5);
      trace(duration);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(2);
      trace(Math.min(time, duration));

      // After the plates: a straight line that points back to their middle.
      if (on("straight") && !d.hitsPlate) {
        ctx.lineWidth = u(3);
        line(px(0), py(exit.y), px(end.x), py(end.y));
        ctx.lineWidth = u(1.5);
        ctx.setLineDash([u(4), u(3)]);
        line(px(-plateCm / 2), cy, px(0), py(exit.y));
        ctx.setLineDash([]);
        drawFocusRing(ctx, px(-plateCm / 2), cy, u(5), tokens.cyan, scale);
      }

      // Where it lands: a spot on the screen, or on the plate that stopped it.
      if (time >= duration - 1e-6) {
        ctx.fillStyle = hexToRgba(tokens.mint, 0.35);
        ctx.beginPath();
        ctx.arc(px(end.x), py(end.y), ballR + u(5), 0, Math.PI * 2);
        ctx.fill();
      }

      // Force on the electron: only while it is between the plates.
      if (s.inField && Math.abs(forceLen) > 1) {
        const dir = Math.sign(forceLen);
        drawArrow(ctx, px(s.x), py(s.y) - dir * ballR, px(s.x), py(s.y) - dir * ballR - forceLen,
          tokens.magenta, on("force") ? u(3) : u(2), Math.min(u(8), Math.abs(forceLen)));
      }
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(px(s.x), py(s.y), ballR, 0, Math.PI * 2);
      ctx.fill();
      drawChargeGlyph(ctx, tokens, px(s.x), py(s.y), ballR, -1, u(1.5));
      if (on("force")) drawFocusRing(ctx, px(s.x), py(s.y), ballR + u(5), tokens.cyan, scale);

      // Measured from the undeflected line, while its number is pointed at.
      const measure = (xCm: number, yCm: number, text: string) => {
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = u(2);
        line(px(xCm), cy, px(xCm), py(yCm));
        // Between the plates and the screen, on the empty side of the undeflected line.
        drawLabel(ctx, text, px(xCm) + (xCm > 5 ? -u(8) : u(8)), cy + (yCm >= 0 ? u(14) : -u(14)), {
          bounds, color: tokens.cyan, font: tokens.fontLabel, align: xCm > 5 ? "right" : "left", plate: tokens.bg1, scale,
        });
      };
      if (on("exit")) measure(exit.x, exit.y, cm(d.exitY));
      if (on("screen") && d.screenY !== null) measure(SCREEN_DISTANCE * 100, end.y, cm(d.screenY));

      // Names and the scale's numbers.
      const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall, scale } as const;
      for (const c of [-4, -2, 0, 2, 4]) {
        drawLabel(ctx, String(c).replace("-", "−"), screenX + u(9), py(c), small);
      }
      drawLabel(ctx, "cm", screenX + u(9), py(SCREEN_HALF), small);
      const names = { ...small, direction: "inherit" } as const;
      drawLabel(ctx, t("gun"), gunX, cy + halfGap * perCm + plateH + u(30), names);
      drawLabel(ctx, t("screen"), screenX - u(6), py(plateVoltage >= 0 ? -SCREEN_HALF : SCREEN_HALF), {
        ...names,
        align: "right",
      });
    },
  });
  // The hit test above runs between renders and needs the live clock.
  playbackRef.current = playback;

  /** New settings keep the electron at the same fraction of its run. */
  const retune = (nextPlate: number, nextAccel: number, nextCm: number) => {
    const next = runLength(tubeFor(nextPlate, nextAccel, nextCm), nextCm);
    playback.seek((playback.getTime() / duration) * next);
    setPlateVoltage(nextPlate);
    setAccelVoltage(nextAccel);
    setPlateCm(nextCm);
  };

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
          <SceneControls playback={playback} note={t("slow")} noteKey="slow" />
          <SceneReadout
            items={[
              { label: t("speed"), value: `${scientific(d.speed)} m/s`, guideKey: "speed" },
              { label: t("field"), value: `${Math.round(Math.abs(d.field))} N/C`, color: "var(--color-amber)", guideKey: "field" },
              { label: t("time"), value: `${(d.timeInPlates * 1e9).toFixed(2)} ns`, guideKey: "time" },
              { label: t("exit"), value: d.hitsPlate ? t("hits") : cm(d.exitY), guideKey: "exit" },
              { label: t("onScreen"), value: d.screenY === null ? "–" : cm(d.screenY), color: "var(--color-cyan)", guideKey: "screen" },
              { label: t("gravity"), value: `${scientific(gravityDrop(d.timeTotal), 2)} m`, guideKey: "gravity" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={<>V<sub>d</sub></>}
            ariaLabel={t("plateVoltage")}
            guideKey="plateVoltage"
            value={plateVoltage}
            min={-MAX_PLATE_VOLTAGE}
            max={MAX_PLATE_VOLTAGE}
            step={10}
            onChange={(v) => retune(v, accelVoltage, plateCm)}
            display={`${String(plateVoltage).replace("-", "−")} V`}
          />
          <SceneSlider
            label={<>V<sub>a</sub></>}
            ariaLabel={t("accelVoltage")}
            guideKey="accelVoltage"
            value={accelVoltage}
            min={800}
            max={3000}
            step={20}
            onChange={(v) => retune(plateVoltage, v, plateCm)}
            display={`${accelVoltage} V`}
          />
          <SceneSlider
            label="L"
            ariaLabel={t("plateLength")}
            guideKey="plateLength"
            value={plateCm}
            min={2}
            max={6}
            step={0.5}
            onChange={(v) => retune(plateVoltage, accelVoltage, v)}
            display={`${plateCm.toFixed(1)} cm`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
