"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/lib/hooks/use-reduced-motion";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  SceneControls,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  IMPULSE_FACE_POINTS,
  PITCH,
  PIVOT_Y,
  RIM_OUTER,
  SECONDS_PENDULUM,
  TEETH,
  dailyErrorForLength,
  escapementState,
  palletOutline,
  toothOutline,
  type Pallet,
  type Vec,
} from "@/lib/physics/escapement";
import { smallAnglePeriod } from "@/lib/physics/pendulum";

/** One run: the time a seconds pendulum takes to send the wheel once round. */
const RUN_SECONDS = 30;
const MIN_LENGTH = 0.25;
const MAX_LENGTH = 1.25;
const QUARTER_LENGTH = 0.25;

/** Drawn sizes, in units of the escape wheel's radius. */
const LONGEST_ROD = 4.4;
const BOB = 0.3;
const DRUM = 0.16;
const DIAL_X = -1.75;
const DIAL = 0.55;
const WEIGHT_X = 1.5;

function signed(value: number, decimals: number): string {
  const text = Math.abs(value).toFixed(decimals);
  if (Number(text) === 0) return text;
  return `${value < 0 ? "−" : "+"}${text}`;
}

/**
 * A working deadbeat escapement: the pendulum rocks the anchor, the anchor
 * lets the weight turn the escape wheel half a tooth per beat, and the dial
 * counts the ticks. The length can change while the clock runs, so the phase
 * of the swing is stepped, not computed from the elapsed time.
 */
export function EscapementScene() {
  const t = useTranslations("scenes.escapement");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 1.1,
    maxHeight: 520,
    minHeight: 380,
    initialWidth: 520,
    fullView: "fill",
  });
  const [length, setLength] = useState(SECONDS_PENDULUM);
  const [slow, setSlow] = useState(false);
  const reducedMotion = useReducedMotion();
  const period = smallAnglePeriod(length);

  /** Half-swings since the start, and the time they took. */
  const runRef = useRef({ beats: 0, elapsed: 0 });
  const staleRunRef = useRef(false);

  const u = (n: number) => n * tokens.scale;
  const pivotY = u(26);
  const R = Math.min((height - pivotY - u(8)) / (LONGEST_ROD + BOB + 0.02), width / 4.7);
  const cx = width / 2 + 0.3 * R;
  const wheelY = pivotY + PIVOT_Y * R;
  const dialX = cx + DIAL_X * R;
  const rod = (LONGEST_ROD * R * length) / MAX_LENGTH;
  const px = (p: Vec) => ({ x: cx + p.x * R, y: wheelY - p.y * R });
  const bobAt = (anchor: number) => ({
    x: cx + rod * Math.sin(anchor),
    y: pivotY + rod * Math.cos(anchor),
  });
  const weightTop = (wheel: number) => wheelY + (0.4 + DRUM * wheel) * R;

  const hover = useSceneHover(canvasRef, (x, y) => {
    const s = escapementState(runRef.current.beats);
    const bob = bobAt(s.anchor);
    if (Math.hypot(x - bob.x, y - bob.y) <= BOB * R + u(4)) return "period";
    for (const pallet of ["entry", "exit"] as Pallet[]) {
      const tip = px(palletOutline(pallet, s.anchor)[0]!);
      if (Math.hypot(x - tip.x, y - tip.y) <= 0.24 * R) return "state";
    }
    if (Math.hypot(x - dialX, y - wheelY) <= DIAL * R + u(4)) return "dial";
    if (Math.hypot(x - cx, y - wheelY) <= R) return "teeth";
    const top = weightTop(s.wheel);
    if (Math.abs(x - cx - WEIGHT_X * R) <= 0.3 * R && y >= wheelY - 0.3 * R && y <= top + 0.5 * R) {
      return "weight";
    }
    return null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    rate: slow ? 0.25 : 1,
    simulation: {
      step: (dt) => {
        const run = runRef.current;
        const step = Math.min(dt, RUN_SECONDS - run.elapsed);
        runRef.current = {
          beats: run.beats + (2 * step) / period,
          elapsed: run.elapsed + step,
        };
      },
      reset: () => {
        runRef.current = { beats: 0, elapsed: 0 };
      },
      isDone: () => runRef.current.elapsed >= RUN_SECONDS - 1e-9,
    },
    draw: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const s = escapementState(runRef.current.beats);
      const pushing = s.phase === "impulse";
      const trace = (points: Vec[]) => {
        ctx.beginPath();
        points.forEach((p, i) => {
          const q = px(p);
          if (i === 0) ctx.moveTo(q.x, q.y);
          else ctx.lineTo(q.x, q.y);
        });
      };
      const circle = (x: number, y: number, r: number) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
      };

      // ---- Pendulum, behind the wheel ----
      const bob = bobAt(s.anchor);
      const pendulumOn = activeKey === "period" || activeKey === "length";
      ctx.strokeStyle = tokens.gridHeavy;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(3), u(4)]);
      ctx.beginPath();
      ctx.moveTo(cx, pivotY);
      ctx.lineTo(cx, pivotY + rod + BOB * R);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(pendulumOn ? 3 : 2);
      ctx.beginPath();
      ctx.moveTo(cx, pivotY);
      ctx.lineTo(bob.x, bob.y);
      ctx.stroke();
      ctx.fillStyle = tokens.cyan;
      circle(bob.x, bob.y, BOB * R);
      ctx.fill();

      // ---- Escape wheel: rim, spokes, teeth ----
      const wheelOn = activeKey === "teeth";
      const metal = wheelOn ? tokens.textBright : tokens.textDim;
      ctx.lineWidth = u(wheelOn ? 2 : 1.25);
      ctx.strokeStyle = metal;
      ctx.fillStyle = tokens.bg1;
      ctx.beginPath();
      ctx.arc(cx, wheelY, RIM_OUTER * R, 0, Math.PI * 2);
      ctx.arc(cx, wheelY, (RIM_OUTER - 0.12) * R, 0, Math.PI * 2, true);
      ctx.fill();
      for (let i = 0; i < 5; i++) {
        const a = s.wheel + (i * 2 * Math.PI) / 5;
        ctx.beginPath();
        ctx.moveTo(cx, wheelY);
        ctx.lineTo(
          cx + Math.sin(a) * (RIM_OUTER - 0.12) * R,
          wheelY - Math.cos(a) * (RIM_OUTER - 0.12) * R,
        );
        ctx.stroke();
      }
      circle(cx, wheelY, (RIM_OUTER - 0.12) * R);
      ctx.stroke();
      circle(cx, wheelY, RIM_OUTER * R);
      ctx.stroke();
      for (let i = 0; i < TEETH; i++) {
        trace(toothOutline(i, s.wheel));
        ctx.closePath();
        // One painted tooth, so the eye can follow it round.
        ctx.fillStyle = i === 0 ? tokens.amber : metal;
        ctx.fill();
      }

      // ---- Weight, cord and drum: what drives the wheel ----
      const weightOn = activeKey === "weight";
      const pulley = { x: cx + (WEIGHT_X - 0.1) * R, y: wheelY - (DRUM - 0.1) * R };
      const top = weightTop(s.wheel);
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(weightOn ? 2.5 : 1.5);
      ctx.beginPath();
      ctx.moveTo(cx, wheelY - DRUM * R);
      ctx.lineTo(pulley.x, pulley.y - 0.1 * R);
      ctx.arc(pulley.x, pulley.y, 0.1 * R, -Math.PI / 2, 0);
      ctx.lineTo(cx + WEIGHT_X * R, top);
      ctx.stroke();
      ctx.fillStyle = tokens.bg1;
      circle(cx, wheelY, DRUM * R);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = u(1.25);
      circle(pulley.x, pulley.y, 0.07 * R);
      ctx.stroke();
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.roundRect(cx + (WEIGHT_X - 0.15) * R, top, 0.3 * R, 0.42 * R, u(2));
      ctx.fill();

      // ---- Anchor and pallets ----
      const arm = (pallet: Pallet) => {
        const outline = palletOutline(pallet, s.anchor);
        const active = pushing && pallet === s.pallet;
        // From the pivot to the upper end of the pallet, clear of the teeth.
        const upper = IMPULSE_FACE_POINTS + (outline.length - IMPULSE_FACE_POINTS) / 2;
        const a = outline[upper - 1]!;
        const b = outline[upper]!;
        const end = px({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
        ctx.strokeStyle = tokens.cyan;
        ctx.lineWidth = 0.09 * R;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(cx, pivotY);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
        ctx.lineCap = "butt";
        trace(outline);
        ctx.closePath();
        ctx.fillStyle = tokens.cyan;
        ctx.fill();
        // The slanted impulse face lights up while a tooth pushes on it.
        trace(outline.slice(0, IMPULSE_FACE_POINTS));
        ctx.strokeStyle = active ? tokens.magenta : hexToRgba(tokens.textBright, 0.6);
        ctx.lineWidth = u(active ? 3 : 1);
        ctx.stroke();
      };
      arm("entry");
      arm("exit");
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1.5);
      circle(cx, pivotY, u(4));
      ctx.fill();
      ctx.stroke();

      // ---- Seconds dial ----
      const dialOn = activeKey === "dial" || activeKey === "error";
      const dialR = DIAL * R;
      ctx.strokeStyle = dialOn ? tokens.textBright : tokens.axes;
      ctx.lineWidth = u(dialOn ? 2 : 1.25);
      circle(dialX, wheelY, dialR);
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 60; i += 5) {
        const a = (i * Math.PI) / 30;
        ctx.moveTo(dialX + Math.sin(a) * dialR, wheelY - Math.cos(a) * dialR);
        ctx.lineTo(dialX + Math.sin(a) * dialR * 0.88, wheelY - Math.cos(a) * dialR * 0.88);
      }
      ctx.stroke();
      for (const n of [60, 15, 30, 45]) {
        const a = (n * Math.PI) / 30;
        drawLabel(ctx, String(n), dialX + Math.sin(a) * dialR * 0.66, wheelY - Math.cos(a) * dialR * 0.66, {
          bounds,
          color: tokens.textLabel,
          align: "center",
          font: tokens.fontHudSmall,
        });
      }
      const hand = (s.ticks * Math.PI) / 30;
      ctx.strokeStyle = tokens.magenta;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(dialX, wheelY);
      ctx.lineTo(dialX + Math.sin(hand) * dialR * 0.84, wheelY - Math.cos(hand) * dialR * 0.84);
      ctx.stroke();
      ctx.fillStyle = tokens.magenta;
      circle(dialX, wheelY, u(2.5));
      ctx.fill();

      // ---- Names ----
      const name = (text: string, x: number, y: number, align: "left" | "right" | "center", on: boolean) =>
        drawLabel(ctx, text, x, y, {
          bounds,
          color: on ? tokens.textBright : tokens.textLabel,
          align,
          direction: "inherit",
          font: tokens.fontHudSmall,
        });
      const named = (p: Pallet) => activeKey === "state" && s.pallet === p;
      name(t("entryPallet"), cx - 0.98 * R, pivotY + 0.42 * R, "right", named("entry"));
      name(t("exitPallet"), cx + 0.98 * R, pivotY + 0.42 * R, "left", named("exit"));
      name(t("dialName"), dialX, wheelY + dialR + u(12), "center", dialOn);
      name(t("weight"), cx + WEIGHT_X * R, top + 0.42 * R + u(10), "center", weightOn);

      // ---- Emphasis ----
      if (pendulumOn) drawFocusRing(ctx, bob.x, bob.y, BOB * R + u(5), tokens.cyan, tokens.scale);
      if (activeKey === "state") {
        const tip = px(palletOutline(s.pallet, s.anchor)[0]!);
        drawFocusRing(ctx, tip.x, tip.y, 0.22 * R, tokens.magenta, tokens.scale);
      }
      if (wheelOn) {
        // The angle of one tooth, beside the painted one: one full period's turn.
        const first = toothOutline(0, s.wheel)[1];
        const from = Math.atan2(-first.y, first.x);
        ctx.strokeStyle = tokens.amber;
        ctx.lineWidth = u(2);
        ctx.beginPath();
        ctx.arc(cx, wheelY, R + u(5), from, from + PITCH);
        ctx.stroke();
      }
    },
  });

  const restart = () => {
    if (reducedMotion) playback.seek(0);
    else playback.replay();
  };
  const changeLength = (value: number) => {
    if (value === length) return;
    setLength(value);
    if (playback.status === "ended") staleRunRef.current = true;
  };
  const commitLength = () => {
    if (!staleRunRef.current) return;
    staleRunRef.current = false;
    if (playback.status === "ended") restart();
  };
  const pickLength = (value: number) => {
    if (value === length) return;
    setLength(value);
    if (playback.status === "ended") restart();
  };

  const now = escapementState(runRef.current.beats);
  const error = dailyErrorForLength(length) / 60;
  const stateText = now.phase === "impulse"
    ? t(now.pallet === "entry" ? "pushesEntry" : "pushesExit")
    : now.phase === "drop"
      ? t("drops")
      : t(now.pallet === "entry" ? "restsEntry" : "restsExit");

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
            note={slow ? t("quarterSpeed") : t("realSpeed")}
            noteKey="speed"
          >
            <Button active={slow} aria-pressed={slow} onClick={() => setSlow(!slow)}>
              ¼×
            </Button>
          </SceneControls>
          <SceneReadout
            items={[
              {
                label: t("period"),
                value: `${period.toFixed(2)} s`,
                color: "var(--color-cyan)",
                guideKey: "period",
              },
              {
                label: t("teeth"),
                value: (now.ticks / 2).toFixed(1),
                color: "var(--color-amber)",
                guideKey: "teeth",
              },
              {
                label: t("dial"),
                value: `${now.ticks} s`,
                color: "var(--color-magenta)",
                guideKey: "dial",
              },
              { label: t("error"), value: `${signed(error, 1)} min`, guideKey: "error" },
              { label: t("state"), value: <span dir="auto">{stateText}</span>, guideKey: "state" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("length")}
            guideKey="length"
            value={length}
            min={MIN_LENGTH}
            max={MAX_LENGTH}
            step={0.002}
            onChange={changeLength}
            onCommit={commitLength}
            display={`${length.toFixed(3)} m`}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button active={length === SECONDS_PENDULUM} onClick={() => pickLength(SECONDS_PENDULUM)}>
              {t("secondsPendulum")}
            </Button>
            <Button active={length === QUARTER_LENGTH} onClick={() => pickLength(QUARTER_LENGTH)}>
              {t("quarterLength")}
            </Button>
          </div>
        </SceneControlGroup>
      </div>
    </div>
  );
}
