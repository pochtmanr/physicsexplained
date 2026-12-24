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
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { LinkedGroup } from "@/components/physics/michelson-morley/linked-group";
import { SPEED_OF_LIGHT } from "@/lib/physics/constants";
import {
  EARTH_ORBITAL_SPEED,
  MICHELSON_1887_ARM_LENGTH,
  MICHELSON_1887_WAVELENGTH,
  acrossLightAt,
  alongLightAt,
  contractedArm,
  delayInFringes,
  roundTripAcross,
  roundTripAlong,
  type AetherPoint,
} from "@/lib/physics/relativity/michelson-morley";

/** Largest speed of the instrument through the aether, as a part of c. */
const BETA_MAX = 0.6;
const BETA_START = 0.5;
const EARTH_BETA = EARTH_ORBITAL_SPEED / SPEED_OF_LIGHT;
/** One run (s). The arms are one light-second long, and the slowest round trip takes 3.125 s. */
const RUN = 3.2;
/** Arm lengths of track the whole run can cover, with a little to spare. */
const TRACK = 2.95;

const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";
/** "9.9 × 10⁻⁹" */
function scientific(value: number): string {
  const [mantissa, exponent] = value.toExponential(1).split("e");
  const digits = String(Math.abs(Number(exponent)));
  const raised = [...digits].map((d) => SUPERSCRIPT[Number(d)]).join("");
  return `${mantissa} × 10${exponent.startsWith("-") ? "⁻" : ""}${raised}`;
}

/**
 * FIG.03b — the two round trips, drawn at rest in the aether. The instrument slides past at v;
 * light moves at c in this picture whatever the instrument does.
 */
export function InterferometerArmsScene() {
  const t = useTranslations("scenes.interferometerArms");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 400,
    minHeight: 280,
    fullView: "fill",
  });
  const [beta, setBeta] = useState(BETA_START);
  const [contracted, setContracted] = useState(false);

  const u = (n: number) => n * tokens.scale;

  // Physics, in light-seconds and seconds.
  const arm = contracted ? contractedArm(1, beta) : 1;
  const tAlong = roundTripAlong(arm, beta, 1);
  const tAcross = roundTripAcross(1, beta, 1);
  const tLast = Math.max(tAlong, tAcross);
  const lag = contracted ? 0 : delayInFringes(1, 1, beta);
  const fringes = contracted ? 0 : delayInFringes(MICHELSON_1887_ARM_LENGTH, MICHELSON_1887_WAVELENGTH, beta);

  // Layout: the picture on top, two time bars under it.
  const padX = u(20);
  const pictureTop = u(28);
  const pictureBottom = height - u(94);
  const px = Math.min((width - 2 * padX) / TRACK, pictureBottom - pictureTop);
  const baseY = pictureTop + (pictureBottom - pictureTop + px) / 2;
  const toPx = (p: AetherPoint) => ({ x: padX + p.x * px, y: baseY - p.y * px });
  const barX = padX;
  const barW = width - 2 * padX;
  const barY = [height - u(48), height - u(18)] as const;
  const toBar = (time: number) => barX + (time / RUN) * barW;

  const timeRef = useRef(0);
  const hover = useSceneHover(canvasRef, (x, y) => {
    if (y > pictureBottom + u(20)) return y < (barY[0] + barY[1]) / 2 ? "along" : "across";
    const now = Math.min(timeRef.current, tLast);
    const near = (p: AetherPoint) => {
      const at = toPx(p);
      return Math.hypot(at.x - x, at.y - y) <= u(12);
    };
    if (near(alongLightAt(now, beta, arm)) || Math.abs(y - baseY) <= u(9)) return "along";
    if (near(acrossLightAt(now, beta)) || (y < baseY && y > baseY - px - u(9))) return "across";
    return null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: RUN,
    rate: 0.5,
    draw: (time) => {
      timeRef.current = time;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const now = Math.min(time, tLast);
      const alongOn = activeKey === "along";
      const acrossOn = activeKey === "across";
      const dimAlong = acrossOn ? 0.35 : 1;
      const dimAcross = alongOn ? 0.35 : 1;

      // Which way the instrument moves.
      drawArrow(ctx, width - padX - u(44), u(13), width - padX, u(13), activeKey === "speed" ? tokens.amber : tokens.textDim, u(1.5), u(8));
      drawLabel(ctx, t("motion"), width - padX - u(52), u(13), {
        bounds,
        color: activeKey === "speed" ? tokens.amber : tokens.textDim,
        align: "right",
        direction: "inherit",
        font: tokens.fontLabel,
      });

      const line = (points: AetherPoint[], dy = 0) => {
        ctx.beginPath();
        points.forEach((p, i) => {
          const at = toPx(p);
          if (i === 0) ctx.moveTo(at.x, at.y + dy);
          else ctx.lineTo(at.x, at.y + dy);
        });
        ctx.stroke();
      };

      // The whole of both light paths, faint; the part already covered, strong.
      const turnAlong = arm / (1 - beta);
      const turnAcross = tAcross / 2;
      const origin = { x: 0, y: 0 };
      const paths = (whole: boolean) => {
        ctx.lineWidth = u(whole ? 1 : 2);
        ctx.setLineDash(whole ? [u(3), u(3)] : []);
        const until = whole ? tLast : now;
        ctx.globalAlpha = (whole ? 0.55 : 1) * dimAlong;
        ctx.strokeStyle = tokens.cyan;
        line([origin, alongLightAt(Math.min(until, turnAlong), beta, arm)], -u(3));
        if (until > turnAlong) line([alongLightAt(turnAlong, beta, arm), alongLightAt(until, beta, arm)], u(3));
        ctx.globalAlpha = (whole ? 0.55 : 1) * dimAcross;
        ctx.strokeStyle = tokens.magenta;
        line([origin, acrossLightAt(Math.min(until, turnAcross), beta)]);
        if (until > turnAcross) line([acrossLightAt(turnAcross, beta), acrossLightAt(until, beta)]);
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;
      };
      paths(true);
      paths(false);

      // The instrument where it is now: a splitter and two mirrors on two arms.
      const splitter = toPx({ x: beta * now, y: 0 });
      const far = toPx({ x: beta * now + arm, y: 0 });
      const side = toPx({ x: beta * now, y: 1 });
      ctx.strokeStyle = hexToRgba(tokens.textDim, 0.45);
      ctx.lineWidth = u(1);
      ctx.beginPath();
      ctx.moveTo(side.x, side.y);
      ctx.lineTo(splitter.x, splitter.y);
      ctx.lineTo(far.x, far.y);
      ctx.stroke();
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(3);
      ctx.beginPath();
      ctx.moveTo(far.x, far.y - u(10));
      ctx.lineTo(far.x, far.y + u(10));
      ctx.moveTo(side.x - u(10), side.y);
      ctx.lineTo(side.x + u(10), side.y);
      ctx.stroke();
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(splitter.x - u(8), splitter.y + u(8));
      ctx.lineTo(splitter.x + u(8), splitter.y - u(8));
      ctx.stroke();
      // Where the far mirror would be without the contraction.
      if (contracted && arm < 0.995) {
        const rest = toPx({ x: beta * now + 1, y: 0 });
        ctx.strokeStyle = activeKey === "contraction" ? tokens.amber : tokens.textLabel;
        ctx.lineWidth = u(activeKey === "contraction" ? 2 : 1.5);
        ctx.setLineDash([u(3), u(3)]);
        ctx.beginPath();
        ctx.moveTo(rest.x, rest.y - u(10));
        ctx.lineTo(rest.x, rest.y + u(10));
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // The two pulses of light.
      const pulse = (p: AetherPoint, color: string, alpha: number, on: boolean, dy = 0) => {
        const at = toPx(p);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(at.x, at.y + dy, u(4.5), 0, Math.PI * 2);
        ctx.fill();
        if (on) drawFocusRing(ctx, at.x, at.y + dy, u(10), color, tokens.scale);
        ctx.globalAlpha = 1;
      };
      pulse(alongLightAt(now, beta, arm), tokens.cyan, dimAlong, alongOn, now <= turnAlong ? -u(3) : u(3));
      pulse(acrossLightAt(now, beta), tokens.magenta, dimAcross, acrossOn);

      // Time bars: how long each light has been under way.
      const bars = [
        { key: "along", end: tAlong, color: tokens.cyan, alpha: dimAlong, label: t("alongArm") },
        { key: "across", end: tAcross, color: tokens.magenta, alpha: dimAcross, label: t("acrossArm") },
      ] as const;
      bars.forEach((bar, i) => {
        const y = barY[i];
        drawLabel(ctx, bar.label, barX, y - u(13), {
          bounds,
          color: activeKey === bar.key ? tokens.textBright : tokens.textDim,
          direction: "inherit",
          font: tokens.fontHudSmall,
        });
        ctx.strokeStyle = tokens.gridHeavy;
        ctx.lineWidth = 1;
        ctx.strokeRect(barX, y - u(4), toBar(bar.end) - barX, u(8));
        ctx.globalAlpha = bar.alpha;
        ctx.fillStyle = bar.color;
        ctx.fillRect(barX, y - u(4), toBar(Math.min(time, bar.end)) - barX, u(8));
        ctx.globalAlpha = 1;
      });
      // The lead of one light over the other, once both are home.
      if (time >= tLast && toBar(tAlong) - toBar(tAcross) > u(2)) {
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(activeKey === "difference" ? 2.5 : 1.5);
        ctx.setLineDash([u(3), u(2)]);
        ctx.beginPath();
        for (const end of [tAcross, tAlong]) {
          ctx.moveTo(toBar(end), barY[0] - u(9));
          ctx.lineTo(toBar(end), barY[1] + u(8));
        }
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(toBar(tAcross), barY[1]);
        ctx.lineTo(toBar(tAlong), barY[1]);
        ctx.stroke();
      }
    },
  });

  const slow = beta < 0.005;
  const seconds = (value: number) => `${value.toFixed(slow && beta > 0 ? 8 : 3)} s`;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="scrub" note={t("slowMotion")} />
          <SceneReadout
            items={[
              { label: t("tAlong"), value: seconds(tAlong), color: "var(--color-cyan)", guideKey: "along" },
              { label: t("tAcross"), value: seconds(tAcross), color: "var(--color-magenta)", guideKey: "across" },
              {
                label: t("difference"),
                value: lag > 0 && lag < 0.001 ? `${scientific(lag)} s` : `${lag.toFixed(3)} s`,
                color: "var(--color-amber)",
                guideKey: "difference",
              },
              {
                label: t("fringes"),
                value: fringes >= 1000 ? scientific(fringes) : fringes.toFixed(2),
                guideKey: "fringes",
              },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("speed")}
            guideKey="speed"
            value={beta}
            min={0}
            max={BETA_MAX}
            step={0.01}
            onChange={setBeta}
            display={`${slow && beta > 0 ? beta.toFixed(4) : beta.toFixed(2)} c`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button active={beta === EARTH_BETA} onClick={() => setBeta(EARTH_BETA)}>
              {t("earthSpeed")}
            </Button>
            <Button active={beta === BETA_START} onClick={() => setBeta(BETA_START)}>
              {t("halfC")}
            </Button>
            <LinkedGroup guideKey="contraction">
              <Button active={contracted} aria-pressed={contracted} onClick={() => setContracted(!contracted)}>
                {t("contraction")}
              </Button>
            </LinkedGroup>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
