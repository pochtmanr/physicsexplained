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
  SceneStage,
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useScenePlayback,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { LinkedGroup } from "@/components/physics/michelson-morley/linked-group";
import {
  EARTH_ORBITAL_SPEED,
  INSTRUMENTS,
  predictedFringeShift,
  predictedFringeShiftAtAngle,
} from "@/lib/physics/relativity/michelson-morley";

/** One turn of the stone took six minutes; here it takes this many seconds. */
const TURN = 12;
/** Fringes shown across one strip. */
const FRINGES_SHOWN = 5;
/** Distance of the mirrors from the centre and sideways step between crossings, as parts of the half-diagonal. */
const MIRROR_AT = 0.78;
const CROSSING_STEP = 0.035;

type Point = readonly [number, number];

/** Folded path along +x of the arm, from the splitter to its last mirror. The number of crossings is schematic. */
function foldedArm(folded: boolean): Point[] {
  const crossings = folded ? 5 : 0;
  const points: Point[] = [[0, 0]];
  for (let i = 0; i <= crossings; i++) {
    points.push([i % 2 === 0 ? MIRROR_AT : -MIRROR_AT, i * CROSSING_STEP]);
  }
  return points;
}

/**
 * FIG.03a — the instrument from above, turning in the wind it was built to find, with the
 * fringes a wind of 29.8 km/s should give and the fringes that were seen.
 */
export function InterferometerApparatusScene() {
  const t = useTranslations("scenes.interferometerApparatus");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: 420,
    minHeight: 400,
    fullView: "fill",
  });
  const [index, setIndex] = useState(1);
  const instrument = INSTRUMENTS[index];
  const u = (n: number) => n * tokens.scale;

  // Side by side on a wide canvas, stacked on a narrow one.
  const wide = width >= u(520);
  const plan = { w: wide ? width * 0.58 : width, h: wide ? height : height - u(142) };
  const cx = plan.w / 2;
  const cy = plan.h / 2 + u(8);
  // The lamp and the telescope stand at 1.1 half-diagonals and need room for a letter beyond.
  const half = (Math.min(plan.w / 2, plan.h / 2 - u(8)) - u(26)) / 1.1;
  const strip = wide
    ? { x: plan.w + u(10), w: width - plan.w - u(30), h: Math.min(u(90), height * 0.22) }
    : { x: u(20), w: width - u(40), h: u(36) };
  const stripTop = wide
    ? ([height / 2 - strip.h - u(14), height / 2 + u(30)] as const)
    : ([plan.h + u(22), plan.h + u(94)] as const);

  const change = predictedFringeShift(instrument.L, instrument.lambda, EARTH_ORBITAL_SPEED);

  const hover = useSceneHover(canvasRef, (x, y) => {
    for (const i of [0, 1] as const) {
      if (x >= strip.x && x <= strip.x + strip.w && y >= stripTop[i] - u(20) && y <= stripTop[i] + strip.h) {
        return i === 0 ? "expected" : "seen";
      }
    }
    if (Math.hypot(x - cx, y - cy) <= half) return "angle";
    if (x <= plan.w && y <= plan.h) return "wind";
    return null;
  });
  const { activeKey } = hover;

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: TURN,
    draw: (time) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const theta = (2 * Math.PI * time) / TURN;

      // The wind: parallel arrows, the same all over the room.
      const windOn = activeKey === "wind";
      const rows = 5;
      for (let i = 0; i < rows; i++) {
        const y = u(32) + ((plan.h - u(44)) * i) / (rows - 1);
        drawArrow(ctx, plan.w - u(8), y, u(8), y, hexToRgba(tokens.amber, windOn ? 0.9 : 0.4), u(windOn ? 2 : 1), u(8));
      }
      drawLabel(ctx, t("wind"), u(8), u(13), {
        bounds,
        color: windOn ? tokens.textBright : tokens.amber,
        direction: "inherit",
        font: tokens.fontLabel,
      });

      // The stone, with everything on it, turned by θ. At θ = 0 one arm lies along the wind.
      const at = ([x, y]: Point): Point => [
        cx + half * (x * Math.cos(theta) + y * Math.sin(theta)),
        cy - half * (x * Math.sin(theta) - y * Math.cos(theta)),
      ];
      const trace = (points: readonly Point[], close = false) => {
        ctx.beginPath();
        points.forEach((p, i) => {
          const [x, y] = at(p);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        if (close) ctx.closePath();
      };
      trace([[1, 0], [0, 1], [-1, 0], [0, -1]], true);
      ctx.fillStyle = tokens.bg1;
      ctx.fill();
      ctx.strokeStyle = activeKey === "angle" ? tokens.textBright : tokens.axes;
      ctx.lineWidth = u(activeKey === "angle" ? 2 : 1.25);
      ctx.stroke();

      const armOne = foldedArm(instrument.folded);
      const armTwo = armOne.map(([x, y]): Point => [y, -x]);
      const lamp: Point = [-1.1, 0];
      const telescope: Point = [0, 1.1];
      ctx.lineWidth = u(1.25);
      ctx.strokeStyle = tokens.amber;
      trace([lamp, [0, 0]]);
      ctx.stroke();
      trace([[0, 0], telescope]);
      ctx.stroke();
      ctx.strokeStyle = tokens.cyan;
      trace(armOne);
      ctx.stroke();
      ctx.strokeStyle = tokens.magenta;
      ctx.setLineDash([u(5), u(2)]);
      trace(armTwo);
      ctx.stroke();
      ctx.setLineDash([]);

      // Mirrors stand square to their arm; the splitter at 45° to both.
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(2);
      const reach = instrument.folded ? 0.028 : 0.07;
      armOne.slice(1).forEach(([x, y]) => {
        trace([[x, y - reach], [x, y + reach]]);
        ctx.stroke();
      });
      armTwo.slice(1).forEach(([x, y]) => {
        trace([[x - reach, y], [x + reach, y]]);
        ctx.stroke();
      });
      trace([[-0.07, 0.07], [0.07, -0.07]]);
      ctx.stroke();

      // Lamp and telescope turn with the stone.
      const [lampX, lampY] = at(lamp);
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.arc(lampX, lampY, u(4.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = u(5);
      ctx.strokeStyle = tokens.textDim;
      trace([[0, 1.04], [0, 1.14]]);
      ctx.stroke();
      const letter = (text: string, p: Point) => {
        const [x, y] = at(p);
        const away = Math.hypot(x - cx, y - cy);
        drawLabel(ctx, text, x + ((x - cx) / away) * u(14), y + ((y - cy) / away) * u(14), {
          bounds,
          color: tokens.textDim,
          align: "center",
          font: tokens.fontLabel,
          plate: tokens.bg,
          scale: tokens.scale,
        });
      };
      letter("S", lamp);
      letter("T", telescope);

      // What the telescope should show, and what it showed.
      const shift = predictedFringeShiftAtAngle(instrument.L, instrument.lambda, EARTH_ORBITAL_SPEED, theta);
      ([["expected", shift], ["seen", 0]] as const).forEach(([key, move], i) => {
        const top = stripTop[i];
        const on = activeKey === key;
        const spacing = strip.w / FRINGES_SHOWN;
        const middle = strip.x + strip.w / 2;
        const column = Math.max(1, strip.w / 240);
        for (let x = 0; x < strip.w; x += column) {
          const n = (x + column / 2 - strip.w / 2) / spacing - move;
          // White light: a black fringe in the middle, paler ones towards the sides.
          const light = 0.5 - 0.5 * Math.exp(-((n / 1.7) ** 2)) * Math.cos(2 * Math.PI * n);
          ctx.fillStyle = hexToRgba(tokens.amber, 0.85 * light);
          ctx.fillRect(strip.x + x, top, Math.min(column + 0.5, strip.w - x), strip.h);
        }
        ctx.strokeStyle = on ? tokens.textBright : tokens.axes;
        ctx.lineWidth = u(on ? 2 : 1);
        ctx.strokeRect(strip.x, top, strip.w, strip.h);
        // The cross wire of the telescope.
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(1);
        ctx.beginPath();
        ctx.moveTo(middle, top - u(4));
        ctx.lineTo(middle, top + strip.h + u(4));
        ctx.stroke();
        drawLabel(ctx, t(key === "expected" ? "expectedStrip" : "seenStrip"), strip.x, top - u(12), {
          bounds,
          color: on ? tokens.textBright : tokens.textDim,
          direction: "inherit",
          font: tokens.fontLabel,
        });
      });
    },
  });

  const theta = (2 * Math.PI * playback.time) / TURN;
  const now = predictedFringeShiftAtAngle(instrument.L, instrument.lambda, EARTH_ORBITAL_SPEED, theta);
  const signed = (n: number) => `${n < -0.0005 ? "−" : "+"}${Math.abs(n).toFixed(3)}`;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneControls playback={playback} scrub scrubKey="turn" note={t("sixMinutes")} />
          <SceneReadout
            items={[
              { label: t("angle"), value: `${Math.round((theta * 180) / Math.PI)}°`, guideKey: "angle" },
              { label: t("shiftNow"), value: signed(now), color: "var(--color-amber)", guideKey: "expected" },
              { label: t("change"), value: change.toFixed(2), color: "var(--color-amber)", guideKey: "change" },
              { label: t("seen"), value: `< ${instrument.seenBelow}`, guideKey: "seen" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedGroup guideKey="instrument">
            {INSTRUMENTS.map((item, i) => (
              <Button key={item.id} active={i === index} onClick={() => setIndex(i)}>
                {t(item.id)}
              </Button>
            ))}
          </LinkedGroup>
        </SceneControlGroup>
      </div>
    </div>
  );
}
