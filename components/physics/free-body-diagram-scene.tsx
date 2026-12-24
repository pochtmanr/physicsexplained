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
  applyDpr,
  drawArrow,
  drawLabel,
  hexToRgba,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import type { SceneTokens } from "@/components/physics/_shared";
import { g_SI } from "@/lib/physics/constants";
import {
  blockOnRope,
  blockOnSlope,
  forceSize,
  personInLift,
  type ForceKey,
  type FreeBody,
  type PlaneVector,
} from "@/lib/physics/newtons-laws";

const SITUATIONS = ["slope", "lift", "rope"] as const;
type Situation = (typeof SITUATIONS)[number];

/** Mass of the block on the slope and on the rope, kg. */
const BLOCK_MASS = 10;
/** Mass of the person in the lift, kg. */
const PERSON_MASS = 70;
/** Below this canvas width (at scale 1) the two drawings are stacked. */
const SIDE_BY_SIDE_WIDTH = 480;
/** The acceleration arrow has this share of the unit length at a = g. */
const ACCELERATION_SHARE = 0.5;

const SYMBOL: Record<ForceKey, string> = { weight: "W", normal: "N", friction: "f", tension: "T" };

const forceColor = (tokens: SceneTokens, key: ForceKey) =>
  ({ weight: tokens.amber, normal: tokens.mint, friction: tokens.red, tension: tokens.purple })[key];

interface Point {
  x: number;
  y: number;
}
interface Segment {
  key: string;
  from: Point;
  to: Point;
}

const toRad = (deg: number) => (deg * Math.PI) / 180;
const along = (p: Point, v: Point, n: number): Point => ({ x: p.x + v.x * n, y: p.y + v.y * n });

/** Distance from a point to a segment. */
function segmentDistance(px: number, py: number, { from, to }: Segment): number {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len2 = dx * dx + dy * dy;
  const s = len2 > 0 ? Math.min(1, Math.max(0, ((px - from.x) * dx + (py - from.y) * dy) / len2)) : 0;
  return Math.hypot(px - from.x - s * dx, py - from.y - s * dy);
}

/** A signed value without "-0". */
function signed(value: number, digits: number): string {
  const text = value.toFixed(digits);
  return Number(text) === 0 ? (0).toFixed(digits) : text.replace("-", "−");
}

function SituationRow({ value, onChange }: { value: Situation; onChange: (s: Situation) => void }) {
  const t = useTranslations("scenes.freeBodyDiagram");
  const { props } = useFigureLinkTarget("situation", "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {SITUATIONS.map((s) => (
        <Button key={s} active={value === s} aria-pressed={value === s} onClick={() => onChange(s)}>
          {t(s)}
        </Button>
      ))}
    </div>
  );
}

/**
 * FIG.03d — a free-body diagram for three situations: every force on one body
 * drawn from its centre, the same arrows added tip to tail, and the
 * acceleration their sum gives.
 *
 * The unit length `L` stands for the weight of the 10 kg block (98.1 N). The
 * lift uses a tenth of that scale, because a person weighs seven times as
 * much; the scale bar says which one is in use. Within one situation every
 * arrow has the same scale.
 */
export function FreeBodyDiagramScene() {
  const t = useTranslations("scenes.freeBodyDiagram");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const [tall, setTall] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: tall ? 1.2 : 0.5,
    maxHeight: tall ? 460 : 340,
    minHeight: tall ? 340 : 240,
    initialWidth: 640,
    fullView: "fill",
  });
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const stacked = width < u(SIDE_BY_SIDE_WIDTH);
  useEffect(() => setTall(stacked), [stacked]);

  const [situation, setSituation] = useState<Situation>("slope");
  const [slopeDeg, setSlopeDeg] = useState(30);
  const [mu, setMu] = useState(0.2);
  const [liftA, setLiftA] = useState(2.5);
  const [pull, setPull] = useState(50);
  const [ropeDeg, setRopeDeg] = useState(30);

  const theta = toRad(slopeDeg);
  const alpha = toRad(ropeDeg);
  const body: FreeBody =
    situation === "slope"
      ? blockOnSlope(BLOCK_MASS, theta, mu)
      : situation === "lift"
        ? personInLift(PERSON_MASS, liftA)
        : blockOnRope(BLOCK_MASS, pull, alpha, mu);
  const netAlong = situation === "lift" ? body.net.y : body.net.x;
  const accelerationAlong = situation === "lift" ? body.acceleration.y : body.acceleration.x;

  // ── Layout: two panels, one unit length ────────────────────────────────
  // The body panel needs 2L + 56, the sum panel L + 84 (titles and labels
  // included); each needs 2L + 40 across.
  const panelW = stacked ? width : width / 2;
  const L = Math.max(
    u(30),
    Math.min(
      (panelW - u(40)) / 2,
      stacked ? (height - u(140)) / 3 : Math.min((height - u(56)) / 2, height - u(84)),
    ),
  );
  const spare = stacked ? Math.max(0, height - 3 * L - u(140)) / 2 : 0;
  const bodyH = stacked ? 2 * L + u(56) + spare : height;
  const sumTop = stacked ? bodyH : 0;
  const sumH = height - sumTop;
  const bodyCx = panelW / 2;
  const sumCx = stacked ? panelW / 2 : panelW * 1.5;

  const pxPerNewton = (L / (BLOCK_MASS * g_SI)) * (situation === "lift" ? 0.1 : 1);
  const pxPerMs2 = (ACCELERATION_SHARE * L) / g_SI;
  const barNewtons = situation === "lift" ? 500 : 50;

  // Unit vectors of the body's axes on the canvas (y grows downwards there).
  const ex: Point = situation === "slope" ? { x: Math.cos(theta), y: Math.sin(theta) } : { x: 1, y: 0 };
  const ey: Point = situation === "slope" ? { x: Math.sin(theta), y: -Math.cos(theta) } : { x: 0, y: -1 };
  const place = (p: Point, v: PlaneVector, k: number): Point => ({
    x: p.x + (v.x * ex.x + v.y * ey.x) * k,
    y: p.y + (v.x * ex.y + v.y * ey.y) * k,
  });

  // Centre of the body. Titles take the top 20, the label above the longest
  // normal force another 16.
  const centre: Point = {
    x: bodyCx - (situation === "rope" ? 0.1 * L : situation === "lift" ? 0.1 * L : 0),
    y: u(36) + L + Math.max(0, bodyH - 2 * L - u(56)) / 2,
  };
  const halfW = 0.25 * L;
  const halfH = 0.18 * L;
  const cabinHalf = 0.42 * L;

  const bodyArrows: Segment[] = body.forces.map((f) => ({
    key: f.key,
    from: centre,
    to: place(centre, f, pxPerNewton),
  }));
  const accelerationMid: Point =
    situation === "slope"
      ? along(centre, ex, 0.6 * L)
      : situation === "lift"
        ? { x: centre.x + cabinHalf + u(16), y: centre.y }
        : { x: centre.x - 0.5 * L, y: centre.y - 0.45 * L };
  const accelerationArrow: Segment = {
    key: "acceleration",
    from: place(accelerationMid, body.acceleration, -pxPerMs2 / 2),
    to: place(accelerationMid, body.acceleration, pxPerMs2 / 2),
  };

  // The sum: each arrow starts where the last one ended. The arrows of the
  // lift all lie on one line, so there they stand side by side instead.
  const sumSpare = Math.max(0, sumH - L - u(84)) / 2;
  const origin: Point =
    situation === "slope"
      ? { x: sumCx, y: sumTop + sumSpare + u(56) }
      : situation === "lift"
        ? { x: sumCx, y: sumTop + sumSpare + u(28) + 0.36 * L }
        : { x: sumCx - 0.2 * L, y: sumTop + sumSpare + u(38) + L };
  const column = situation === "lift" ? u(22) : 0;
  const sumArrows: Segment[] = [];
  let tail: Point = { x: origin.x - column, y: origin.y };
  for (const f of body.forces) {
    const tip = place(tail, f, pxPerNewton);
    sumArrows.push({ key: f.key, from: tail, to: tip });
    tail = { x: tip.x + column, y: tip.y };
  }
  // The net force is drawn beside its line, so that it never hides friction.
  const netOffset: Point =
    situation === "slope"
      ? { x: ey.x * u(14), y: ey.y * u(14) }
      : situation === "lift"
        ? { x: column, y: 0 }
        : { x: 0, y: u(14) };
  const netFrom: Point = { x: origin.x + netOffset.x, y: origin.y + netOffset.y };
  const netArrow: Segment = { key: "net", from: netFrom, to: place(netFrom, body.net, pxPerNewton) };
  const netPx = netAlong * pxPerNewton;

  // Slope: the foot of the ramp and its upper end, L from the block each way.
  const contact = along(centre, ey, -halfH);
  const foot = along(contact, ex, L);
  const top = along(contact, ex, -L);

  const hover = useSceneHover(canvasRef, (px, py) => {
    const reach = u(8);
    let best: string | null = null;
    let bestDistance = reach;
    for (const s of [...bodyArrows, accelerationArrow, ...sumArrows, netArrow]) {
      const d = segmentDistance(px, py, s);
      if (d < bestDistance) {
        best = s.key;
        bestDistance = d;
      }
    }
    if (best) return best;
    if (situation === "slope" && Math.hypot(px - foot.x, py - foot.y) <= u(26)) return "slopeAngle";
    if (situation === "rope" && Math.hypot(px - centre.x, py - centre.y) <= 0.5 * L && px > centre.x + halfW) {
      return "ropeAngle";
    }
    return null;
  });
  const { activeKey } = hover;

  const titles = { body: t("titleBody"), sum: t("titleSum") };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };

    // A slider marks the arrow it changes.
    const focus =
      activeKey === "mu"
        ? "friction"
        : activeKey === "pull"
          ? "tension"
          : activeKey === "liftAcceleration"
            ? "acceleration"
            : activeKey;
    const isArrow = ["weight", "normal", "friction", "tension", "net", "acceleration"].includes(focus ?? "");
    const fade = (key: string) => (isArrow && focus !== key ? 0.35 : 1);
    const lengthOf = (s: Segment) => Math.hypot(s.to.x - s.from.x, s.to.y - s.from.y);
    const arrow = (s: Segment, color: string, base = 2, dashed = false) => {
      const len = lengthOf(s);
      if (len < u(1.5)) return;
      ctx.save();
      ctx.globalAlpha = fade(s.key);
      if (dashed) ctx.setLineDash([u(4), u(3)]);
      drawArrow(ctx, s.from.x, s.from.y, s.to.x, s.to.y, color, u(focus === s.key ? base + 1 : base), Math.min(u(9), len * 0.7));
      ctx.restore();
    };
    const name = (text: string, p: Point, color: string, align: "left" | "center" | "right" = "center", plate = false) =>
      drawLabel(ctx, text, p.x, p.y, {
        bounds,
        color,
        align,
        font: tokens.fontLabel,
        plate: plate ? tokens.bg : undefined,
        scale,
      });
    const line = (from: Point, to: Point, color: string, w = 1, dash: number[] = []) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      ctx.restore();
    };

    // Panel titles and the line between the panels.
    for (const [text, x, y] of [
      [titles.body, bodyCx, u(13)],
      [titles.sum, sumCx, sumTop + u(13)],
    ] as const) {
      drawLabel(ctx, text, x, y, {
        bounds,
        color: tokens.textDim,
        align: "center",
        font: tokens.fontLabel,
        direction: "inherit",
      });
    }
    if (stacked) line({ x: u(12), y: sumTop }, { x: width - u(12), y: sumTop }, tokens.grid);
    else line({ x: panelW, y: u(12) }, { x: panelW, y: height - u(12) }, tokens.grid);

    // ── The situation ──────────────────────────────────────────────────
    const fill = hexToRgba(tokens.textDim, 0.16);
    ctx.lineWidth = u(1);
    if (situation === "slope") {
      ctx.fillStyle = hexToRgba(tokens.textDim, 0.06);
      ctx.beginPath();
      ctx.moveTo(foot.x, foot.y);
      ctx.lineTo(top.x, top.y);
      ctx.lineTo(top.x, foot.y);
      ctx.closePath();
      ctx.fill();
      line({ x: top.x, y: foot.y }, foot, tokens.gridHeavy);
      line(top, foot, tokens.axes, u(1.5));
      const on = activeKey === "slopeAngle";
      ctx.strokeStyle = on ? tokens.cyan : tokens.axes;
      ctx.lineWidth = u(on ? 2 : 1);
      ctx.beginPath();
      ctx.arc(foot.x, foot.y, u(20), Math.PI, Math.PI + theta);
      ctx.stroke();
      name("θ", { x: foot.x + u(6), y: foot.y - u(5) }, on ? tokens.cyan : tokens.textLabel, "left");
    } else if (situation === "rope") {
      const floorY = centre.y + halfH;
      line({ x: centre.x - 0.85 * L, y: floorY }, { x: centre.x + L, y: floorY }, tokens.axes, u(1.5));
      const on = activeKey === "ropeAngle";
      const color = on ? tokens.cyan : tokens.axes;
      line(centre, { x: centre.x + 0.5 * L, y: centre.y }, color, 1, [u(3), u(3)]);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(on ? 2 : 1);
      ctx.beginPath();
      ctx.arc(centre.x, centre.y, 0.36 * L, -alpha, 0);
      ctx.stroke();
      name("α", { x: centre.x + 0.5 * L + u(4), y: centre.y + u(9) }, on ? tokens.cyan : tokens.textLabel, "left", true);
    } else {
      const floorY = centre.y + 0.38 * L;
      const roofY = centre.y - 0.55 * L;
      // Two cables, clear of the arrows in the middle.
      for (const dx of [-0.16 * L, 0.16 * L]) {
        line({ x: centre.x + dx, y: roofY }, { x: centre.x + dx, y: u(24) }, tokens.gridHeavy);
      }
      ctx.strokeStyle = tokens.axes;
      ctx.strokeRect(centre.x - cabinHalf, roofY, 2 * cabinHalf, floorY - roofY);
      line({ x: centre.x - cabinHalf, y: floorY }, { x: centre.x + cabinHalf, y: floorY }, tokens.axes, u(2));
      // The person: a head and a body standing on the cabin floor.
      ctx.fillStyle = fill;
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1);
      ctx.beginPath();
      ctx.roundRect(centre.x - 0.13 * L, centre.y - 0.2 * L, 0.26 * L, 0.58 * L, 0.1 * L);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(centre.x, centre.y - 0.33 * L, 0.1 * L, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    if (situation !== "lift") {
      ctx.save();
      ctx.translate(centre.x, centre.y);
      ctx.rotate(situation === "slope" ? theta : 0);
      ctx.fillStyle = fill;
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1);
      ctx.beginPath();
      ctx.roundRect(-halfW, -halfH, 2 * halfW, 2 * halfH, u(2));
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // ── Every force, from the centre of the body ───────────────────────
    for (const s of bodyArrows) arrow(s, forceColor(tokens, s.key as ForceKey));
    ctx.fillStyle = tokens.textBright;
    ctx.beginPath();
    ctx.arc(centre.x, centre.y, u(2.5), 0, Math.PI * 2);
    ctx.fill();
    for (const s of bodyArrows) {
      const len = lengthOf(s);
      if (len < u(4)) continue;
      const key = s.key as ForceKey;
      if (key === "weight") {
        name(SYMBOL.weight, { x: s.to.x - u(7), y: s.to.y - u(6) }, tokens.amber, "right");
        continue;
      }
      const dir = { x: (s.to.x - s.from.x) / len, y: (s.to.y - s.from.y) / len };
      if (key === "normal" && situation === "lift") {
        // Beside the person, whose head is where the arrow often ends.
        name(SYMBOL.normal, { x: s.to.x + 0.13 * L + u(8), y: s.to.y + u(6) }, tokens.mint, "center", true);
        continue;
      }
      // Past the tip, and past the block's edge or the arc of the rope angle
      // when the arrow is too short to reach them.
      const clear =
        key === "tension" ? Math.max(0.36 * L + u(8), halfW + u(9)) : key === "friction" ? halfW + u(9) : 0;
      const at = along(s.from, dir, Math.max(len + u(10), clear));
      // A nearly level rope would put its name on the name of the angle.
      if (key === "tension") at.y -= u(7) * Math.cos(alpha);
      name(SYMBOL[key], at, forceColor(tokens, key));
    }

    // Acceleration: dashed, because it is not a force and has its own scale.
    if (lengthOf(accelerationArrow) > u(3)) {
      arrow(accelerationArrow, tokens.magenta, 2, true);
      const labelAt =
        situation === "lift"
          ? { x: accelerationMid.x + u(12), y: accelerationMid.y }
          : along(accelerationMid, ey, u(12));
      name("a", labelAt, tokens.magenta);
    }

    // ── The same arrows, tip to tail ───────────────────────────────────
    if (situation === "lift") {
      const dash = [u(2), u(3)];
      line(sumArrows[0].from, netArrow.from, tokens.gridHeavy, 1, dash);
      line(sumArrows[0].to, sumArrows[1].from, tokens.gridHeavy, 1, dash);
      line(sumArrows[1].to, netArrow.to, tokens.gridHeavy, 1, dash);
    } else {
      const end = sumArrows[sumArrows.length - 1].to;
      line(origin, netArrow.from, tokens.gridHeavy, 1, [u(2), u(3)]);
      line(end, netArrow.to, tokens.gridHeavy, 1, [u(2), u(3)]);
    }
    for (const s of sumArrows) arrow(s, forceColor(tokens, s.key as ForceKey));
    arrow(netArrow, tokens.cyan, 3);
    for (const s of sumArrows) {
      const len = lengthOf(s);
      if (len < u(8)) continue;
      const key = s.key as ForceKey;
      const mid = { x: (s.from.x + s.to.x) / 2, y: (s.from.y + s.to.y) / 2 };
      const color = forceColor(tokens, key);
      if (key === "friction") {
        // Past its tip, unless the first arrow of the sum starts there.
        if (netPx > 0 && netPx < u(20)) continue;
        name(SYMBOL.friction, along(s.to, ex, -u(9)), color);
      } else if (key === "weight") {
        name(SYMBOL.weight, { x: mid.x + (situation === "rope" ? u(10) : -u(10)), y: mid.y }, color);
      } else if (key === "tension") {
        name(SYMBOL.tension, { x: mid.x - Math.sin(alpha) * u(11), y: mid.y - Math.cos(alpha) * u(11) }, color);
      } else if (situation === "slope") {
        name(SYMBOL.normal, along(mid, ex, u(11)), color);
      } else {
        name(SYMBOL.normal, { x: mid.x + (situation === "lift" ? u(9) : -u(10)), y: mid.y }, color);
      }
    }
    const netMid = { x: (netArrow.from.x + netArrow.to.x) / 2, y: (netArrow.from.y + netArrow.to.y) / 2 };
    const netLabel = Math.abs(netPx) < u(1.5) ? "ΣF = 0" : "ΣF";
    if (situation === "lift") name(netLabel, { x: netMid.x + u(9), y: netMid.y }, tokens.cyan, "left");
    else name(netLabel, along(netMid, situation === "slope" ? ey : { x: 0, y: 1 }, u(13)), tokens.cyan);

    // Scale bar, in the corner the sum never reaches.
    const barLen = barNewtons * pxPerNewton;
    const barEnd = { x: sumCx + panelW / 2 - u(10), y: height - u(9) };
    const barStart = { x: barEnd.x - barLen, y: barEnd.y };
    line(barStart, barEnd, tokens.textLabel, u(1.5));
    for (const p of [barStart, barEnd]) line({ x: p.x, y: p.y - u(3) }, { x: p.x, y: p.y + u(3) }, tokens.textLabel);
    drawLabel(ctx, `${barNewtons} N`, barEnd.x, barEnd.y - u(10), {
      bounds,
      color: tokens.textLabel,
      align: "right",
      font: tokens.fontHudSmall,
    });
  });

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={t(`aria.${situation}`)}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: "W", value: `${forceSize(body, "weight").toFixed(1)} N`, color: "var(--color-amber)", guideKey: "weight" },
              { label: "N", value: `${forceSize(body, "normal").toFixed(1)} N`, color: "var(--color-mint)", guideKey: "normal" },
              ...(situation === "lift"
                ? []
                : [{ label: "f", value: `${forceSize(body, "friction").toFixed(1)} N`, color: "var(--color-red)", guideKey: "friction" }]),
              ...(situation === "rope"
                ? [{ label: "T", value: `${forceSize(body, "tension").toFixed(1)} N`, color: "var(--color-purple)", guideKey: "tension" }]
                : []),
              { label: "ΣF", value: `${signed(netAlong, 1)} N`, color: "var(--color-cyan)", guideKey: "net" },
              { label: "a = ΣF/m", value: `${signed(accelerationAlong, 2)} m/s²`, color: "var(--color-magenta)", guideKey: "acceleration" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SituationRow value={situation} onChange={setSituation} />
          {situation === "slope" ? (
            <SceneSlider
              label={t("slopeAngle")}
              guideKey="slopeAngle"
              value={slopeDeg}
              min={10}
              max={60}
              step={1}
              onChange={setSlopeDeg}
              display={`${slopeDeg}°`}
            />
          ) : null}
          {situation === "lift" ? (
            <SceneSlider
              label={t("liftAcceleration")}
              guideKey="liftAcceleration"
              value={liftA}
              min={-9.8}
              max={4}
              step={0.1}
              onChange={setLiftA}
              display={`${signed(liftA, 1)} m/s²`}
            />
          ) : null}
          {situation === "rope" ? (
            <>
              <SceneSlider
                label={t("pull")}
                guideKey="pull"
                value={pull}
                min={20}
                max={80}
                step={1}
                onChange={setPull}
                display={`${pull} N`}
              />
              <SceneSlider
                label={t("ropeAngle")}
                guideKey="ropeAngle"
                value={ropeDeg}
                min={0}
                max={60}
                step={1}
                onChange={setRopeDeg}
                display={`${ropeDeg}°`}
              />
            </>
          ) : null}
          {situation !== "lift" ? (
            <SceneSlider
              label={t("mu")}
              guideKey="mu"
              value={mu}
              min={0}
              max={0.6}
              step={0.01}
              onChange={setMu}
              display={mu.toFixed(2)}
            />
          ) : null}
        </SceneControlGroup>
      </div>
    </div>
  );
}
