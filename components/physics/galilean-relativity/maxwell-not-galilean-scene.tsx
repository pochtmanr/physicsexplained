"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
  type ScenePlayback,
} from "@/components/physics/_shared";
import { ModeRow } from "@/components/physics/capacitor-mode-row";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { galileanWaveSpeeds } from "@/lib/physics/relativity/galilean";

/** Speed of sound in air at 20 °C, m/s. */
const SPEED_OF_SOUND = 343;
/** One run, s. Lengths are in units of the distance the wave covers in it. */
const RUN = 1;
/** Four real seconds for one second of the run. */
const RATE = 0.25;
/** Stretch shown, in those units. */
const VIEW = { from: -2.1, to: 1.2 };
const V_MAX = 0.9;
/** A pulse, in the same units: its wavelength and the width of its envelope. */
const WAVELENGTH = 0.11;
const ENVELOPE = 0.06;

type Wave = "light" | "sound";

const grouped = (n: number) =>
  Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");

/** FIG.01d — two pulses and a moving observer: the Galilean prediction against experiment, for light and for sound. */
export function MaxwellNotGalileanScene() {
  const t = useTranslations("scenes.maxwellNotGalilean");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 400,
    minHeight: 296,
    initialWidth: 700,
    fullView: "fill",
  });
  const [wave, setWave] = useState<Wave>("light");
  const [v, setV] = useState(0.5);
  const light = wave === "light";
  const speed = light ? SPEED_OF_LIGHT : SPEED_OF_SOUND;
  const galileo = galileanWaveSpeeds(speed, v * speed);
  const measured = light ? { along: speed, against: speed } : galileo;

  // ---- Layout ---- three lanes over one axis.
  const u = (n: number) => n * tokens.scale;
  const side = u(8);
  const px = (width - 2 * side) / (VIEW.to - VIEW.from);
  const x0 = side - VIEW.from * px;
  const axisH = u(38);
  const rowH = (height - axisH) / 3;
  const baseOf = (i: number) => i * rowH + u(20) + (rowH - u(40)) / 2;
  const amplitude = Math.min((rowH - u(42)) / 2, u(46));
  /** Places after one run, in units of speed × run. S′ is the observer who moves at v in S. */
  const lanes = [
    { key: "frameS", along: 1, against: 1, s: 0, sPrime: v, dashed: false, title: t(light ? "laneS" : "laneAir") },
    {
      key: "galileo",
      along: galileo.along / speed,
      against: galileo.against / speed,
      s: -v,
      sPrime: 0,
      dashed: true,
      title: t("laneGalileo"),
    },
    {
      key: "measured",
      along: measured.along / speed,
      against: measured.against / speed,
      s: -v,
      sPrime: 0,
      dashed: false,
      title: t("laneMeasured"),
    },
  ];

  const playbackRef = useRef<ScenePlayback | null>(null);
  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    const time = (playbackRef.current?.getTime() ?? 0) / RUN;
    if (y > 3 * rowH) return null;
    const i = Math.min(2, Math.max(0, Math.floor(y / rowH)));
    if (i === 0) return "speed";
    const lane = lanes[i];
    if (i === 1) return x < x0 + ((lane.along - lane.against) / 2) * time * px ? "against" : "along";
    return "measured";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN,
    rate: RATE,
    draw: (seconds) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const time = seconds / RUN;

      // Lines of equal distance, through all lanes, and the axis
      const axisY = height - axisH + u(4);
      ctx.strokeStyle = tokens.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const n of [-2, -1, 0, 1]) {
        ctx.moveTo(x0 + n * px, u(20));
        ctx.lineTo(x0 + n * px, axisY + u(4));
      }
      ctx.stroke();
      ctx.strokeStyle = tokens.axes;
      ctx.beginPath();
      ctx.moveTo(side, axisY);
      ctx.lineTo(width - side, axisY);
      ctx.stroke();
      for (const n of [-2, -1, 0, 1]) {
        drawLabel(ctx, n < 0 ? `−${-n}` : `${n}`, x0 + n * px, axisY + u(11), {
          bounds,
          color: tokens.textLabel,
          font: tokens.fontHudSmall,
          align: "center",
        });
      }
      drawLabel(ctx, t(light ? "axisLight" : "axisSound"), width / 2, height - u(9), {
        bounds,
        color: tokens.textLabel,
        font: tokens.fontHudSmall,
        align: "center",
        direction: "inherit",
      });

      lanes.forEach((lane, i) => {
        const base = baseOf(i);
        ctx.strokeStyle = tokens.gridHeavy;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(side, base);
        ctx.lineTo(width - side, base);
        ctx.stroke();

        // A pulse keeps its shape and moves as a whole.
        const pulse = (at: number, focus: boolean) => {
          const centre = x0 + at * px;
          const reach = 3 * ENVELOPE * px;
          ctx.strokeStyle = hexToRgba(tokens.amber, focus || activeKey === null ? 1 : 0.6);
          ctx.lineWidth = u(focus ? 2.8 : 1.8);
          if (lane.dashed) ctx.setLineDash([u(3), u(2)]);
          ctx.beginPath();
          for (let k = 0; k <= 120; k++) {
            const d = -reach + (2 * reach * k) / 120;
            const s = d / px;
            const y =
              base -
              amplitude * Math.exp(-(s * s) / (2 * ENVELOPE * ENVELOPE)) * Math.cos((2 * Math.PI * s) / WAVELENGTH);
            if (k === 0) ctx.moveTo(centre + d, y);
            else ctx.lineTo(centre + d, y);
          }
          ctx.stroke();
          ctx.setLineDash([]);
        };
        pulse(lane.along * time, activeKey === "along" ? i === 1 : activeKey === "measured" && i === 2);
        pulse(-lane.against * time, activeKey === "against" ? i === 1 : activeKey === "measured" && i === 2);

        // The two observers
        const observer = (at: number, name: string, color: string, focus: boolean) => {
          const x = x0 + at * px;
          ctx.strokeStyle = color;
          ctx.lineWidth = u(focus ? 3 : 2);
          ctx.beginPath();
          ctx.moveTo(x, base - u(7));
          ctx.lineTo(x, base + u(7));
          ctx.stroke();
          return drawLabel(ctx, name, x, base + (rowH - u(40)) / 2 + u(10), {
            bounds,
            color,
            font: tokens.fontHudSmall,
            align: "center",
          });
        };
        const clear = Math.abs(lane.s - lane.sPrime) * time * px >= u(20);
        if (clear) observer(lane.s * time, "S", tokens.cyan, false);
        observer(lane.sPrime * time, "S′", tokens.magenta, activeKey === "speed");

        drawLabel(ctx, lane.title, width / 2, i * rowH + u(11), {
          bounds,
          color: tokens.textDim,
          font: tokens.fontHudSmall,
          align: "center",
          direction: "inherit",
          plate: tokens.bg,
          scale: tokens.scale,
        });
      });
    },
  });
  playbackRef.current = playback;

  const show = (n: number) => (light ? `${grouped(n / 1000)} km/s` : `${Math.round(n)} m/s`);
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
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("slow")} noteKey="slow" />
          <SceneReadout
            items={[
              { label: t("along"), value: show(galileo.along), guideKey: "along" },
              { label: t("against"), value: show(galileo.against), guideKey: "against" },
              {
                label: t("measured"),
                value: light ? show(speed) : `${show(measured.along)}, ${show(measured.against)}`,
                color: "var(--color-amber)",
                guideKey: "measured",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ModeRow
            guideKey="wave"
            label={t("wave")}
            value={wave}
            options={[
              { value: "light", label: t("light") },
              { value: "sound", label: t("sound") },
            ]}
            onChange={setWave}
          />
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={v}
            min={0}
            max={V_MAX}
            step={0.05}
            onChange={(n) => setV(Math.round(n * 100) / 100)}
            display={light ? `${v.toFixed(2)} c` : `${Math.round(v * SPEED_OF_SOUND)} m/s`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
