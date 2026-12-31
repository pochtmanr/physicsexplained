"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, drawArrow, drawLabel, hexToRgba, syncCanvas, useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { OptionRow } from "@/components/physics/how-heat-travels/option-row";
import { dot } from "@/components/physics/work-and-pv-diagrams/pv-kit";
import { BATH_KELVIN, FLASK_LIQUIDS, FLASK_WALLS, flaskLeak, type FlaskBath, type FlaskContents, type FlaskWall } from "@/lib/physics/thermodynamics/dictionary-m8a-2";
import { strokeLine } from "./heat-kit";
import { SceneShell } from "./m33-kit";
import { tenTo } from "./m43-kit";

const WAYS = ["gas", "radiation", "neck", "total"] as const;
/** Ends of the logarithmic power axis, powers of ten of a watt. */
const [LOW, HIGH] = [-4, 3];

const watts = (w: number) => (w === 0 ? "0 W" : w < 0.01 ? `${(1000 * w).toFixed(1)} mW` : `${Number(w.toPrecision(2))} W`);

/**
 * Dewar flask, dictionary figure: a one-litre flask built up step by step, with
 * the heat that comes in through the gap, as radiation and along the neck.
 */
export function FlaskLeakScene() {
  const t = useTranslations("scenes.flaskLeak");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.58, maxHeight: 380, minHeight: 300, initialWidth: 620, fullView: "fill" });
  const [wall, setWall] = useState<FlaskWall>("silvered");
  const [contents, setContents] = useState<FlaskContents>("nitrogen");
  const [bath, setBath] = useState<FlaskBath>("room");
  const r = flaskLeak(wall, contents, bath);

  const u = (n: number) => n * tokens.scale;
  // ---- The flask at the start, the four amounts of heat beside it ----
  const pictureW = Math.min(width * 0.44, (height - u(20)) * 0.75);
  const cx = pictureW / 2 + u(4);
  const flaskTop = u(26);
  const flaskBottom = height - u(18);
  const tall = flaskBottom - flaskTop;
  const outer = Math.min(pictureW / 2 - u(20), tall * 0.3);
  const gap = wall === "single" ? 0 : outer * 0.24;
  const inner = outer - gap;
  const neckIn = inner * 0.42;
  const shoulder = flaskTop + tall * 0.24;
  const axis = { left: pictureW + u(16), right: width - u(16), top: u(24), bottom: height - u(42) };
  const px = (w: number) => axis.left + ((Math.log10(Math.max(w, 10 ** LOW)) - LOW) / (HIGH - LOW)) * (axis.right - axis.left);
  const row = (i: number) => axis.top + ((i + 0.62) / WAYS.length) * (axis.bottom - axis.top);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (x > axis.left - u(10)) {
      const i = Math.round(((y - axis.top) / (axis.bottom - axis.top)) * WAYS.length - 0.45);
      return y < axis.bottom && WAYS[i] ? WAYS[i] : null;
    }
    if (Math.abs(x - cx) > outer + u(26) || y < u(4)) return null;
    if (y < shoulder) return "neck";
    if (Math.abs(x - cx) < inner - u(4)) return "contents";
    return y < shoulder + tall * 0.36 ? "gas" : "radiation";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const on = (key: string) => activeKey === key;
    const color = { gas: tokens.magenta, radiation: tokens.amber, neck: tokens.green, total: tokens.cyan };

    /** Outline of a bottle: half-width of the body and of the neck, and how deep it reaches. */
    const bottle = (half: number, neck: number, floor: number, inset: number) => {
      const round = half * 0.7;
      const shoulderY = shoulder + inset;
      ctx.beginPath();
      ctx.moveTo(cx - neck, flaskTop);
      ctx.lineTo(cx - neck, shoulderY - half * 0.35);
      ctx.quadraticCurveTo(cx - neck, shoulderY, cx - half, shoulderY + half * 0.35);
      ctx.lineTo(cx - half, floor - round);
      ctx.quadraticCurveTo(cx - half, floor, cx, floor);
      ctx.quadraticCurveTo(cx + half, floor, cx + half, floor - round);
      ctx.lineTo(cx + half, shoulderY + half * 0.35);
      ctx.quadraticCurveTo(cx + neck, shoulderY, cx + neck, shoulderY - half * 0.35);
      ctx.lineTo(cx + neck, flaskTop);
    };
    const innerFloor = flaskBottom - gap;
    if (gap > 0) {
      bottle(outer, neckIn + gap * 0.7, flaskBottom, 0);
      ctx.fillStyle = wall === "air" ? hexToRgba(tokens.magenta, 0.16) : tokens.bg1;
      ctx.fill();
      ctx.strokeStyle = wall === "silvered" ? tokens.textBright : tokens.textLabel;
      ctx.lineWidth = u(wall === "silvered" ? 3.4 : 1.6);
      ctx.stroke();
      strokeLine(ctx, cx - neckIn - gap * 0.7, flaskTop, cx - neckIn, flaskTop);
      strokeLine(ctx, cx + neckIn, flaskTop, cx + neckIn + gap * 0.7, flaskTop);
    }
    bottle(inner, neckIn, innerFloor, gap * 0.5);
    ctx.save();
    ctx.fillStyle = tokens.bg;
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = hexToRgba(tokens.blue, on("contents") ? 0.5 : 0.35);
    const level = shoulder + tall * 0.12;
    ctx.fillRect(cx - inner, level, 2 * inner, innerFloor - level);
    if (r.total > 0) for (let i = 0; i < 9; i++) dot(ctx, cx + inner * 0.75 * Math.sin(i * 2.3), level + ((i * 0.37) % 1) * (innerFloor - level), u(1.6 + (i % 3) * 0.5), hexToRgba(tokens.textBright, 0.7));
    ctx.restore();
    bottle(inner, neckIn, innerFloor, gap * 0.5);
    ctx.strokeStyle = wall === "silvered" ? tokens.textBright : tokens.textLabel;
    ctx.lineWidth = u(wall === "silvered" ? 3.4 : 1.6);
    ctx.stroke();

    // ---- Ways in: thicker for more heat, by powers of ten ----
    const thick = (w: number, key: string) => u(1.2 + 0.9 * Math.max(0, Math.log10(w) + 3) + (on(key) ? 1.5 : 0));
    const into = (y: number, w: number, key: "gas" | "radiation", dash: number[]) => {
      if (w <= 0) return;
      // Round line ends add the line width to each dash, so the gaps grow with it.
      const t = thick(w, key);
      ctx.setLineDash(dash.map((d, i) => u(d) + (i % 2 ? t : 0)));
      for (const side of [-1, 1]) {
        const reach = cx + side * (outer + u(16));
        const stop = cx + side * (inner - u(8));
        drawArrow(ctx, reach, y, stop, y, color[key], thick(w, key), u(9));
      }
      ctx.setLineDash([]);
    };
    const body = innerFloor - shoulder;
    into(shoulder + body * 0.34, r.gas, "gas", []);
    into(shoulder + body * 0.62, r.radiation, "radiation", [4, 3]);
    if (r.neck > 0) for (const side of [-1, 1]) drawArrow(ctx, cx + side * neckIn, flaskTop - u(14), cx + side * neckIn, shoulder - u(4), color.neck, thick(r.neck, "neck"), u(9));

    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel, direction: "inherit" as const };
    drawLabel(ctx, `${FLASK_LIQUIDS[contents].boils} K`, cx, innerFloor - body * 0.16, { ...small, direction: "ltr", align: "center", color: tokens.textBright, plate: tokens.bg, scale: tokens.scale });

    // ---- The same amounts on a scale of powers of ten ----
    ctx.lineWidth = 1;
    for (let n = LOW; n <= HIGH; n++) {
      const x = px(10 ** n);
      ctx.strokeStyle = tokens.grid;
      strokeLine(ctx, x, axis.top, x, axis.bottom);
      if ((n + 5) % 2 === 1 || width > u(420)) drawLabel(ctx, tenTo(n), x, axis.bottom + u(12), { ...small, direction: "ltr", align: "center", margin: 1 });
    }
    ctx.strokeStyle = tokens.axes;
    strokeLine(ctx, axis.left, axis.bottom, axis.right, axis.bottom);
    drawLabel(ctx, t("powerAxis"), axis.right, axis.bottom + u(28), { ...small, align: "right" });
    WAYS.forEach((way, i) => {
      const w = r[way];
      const y = row(i);
      drawLabel(ctx, t(way), axis.left, y - u(14), { ...small, color: on(way) ? tokens.textBright : tokens.textLabel });
      ctx.strokeStyle = hexToRgba(color[way], 0.6);
      ctx.lineWidth = u(on(way) ? 5 : 3);
      if (w > 0) {
        strokeLine(ctx, axis.left, y, px(w), y);
        dot(ctx, px(w), y, u(on(way) ? 7 : 5), color[way]);
      }
    });
  });

  const time = () => {
    if (!Number.isFinite(r.seconds)) return t("never");
    const [minutes, hours] = [r.seconds / 60, r.seconds / 3600];
    if (minutes < 100) return t("minutes", { n: Number(minutes.toPrecision(2)) });
    return hours < 48 ? t("hours", { n: Number(hours.toPrecision(2)) }) : t("days", { n: Number((hours / 24).toPrecision(2)) });
  };
  return (
    <SceneShell {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("gas"), value: watts(r.gas), color: "var(--color-magenta)", guideKey: "gas" },
            { label: t("radiation"), value: watts(r.radiation), color: "var(--color-amber)", guideKey: "radiation" },
            { label: t("neck"), value: watts(r.neck), color: "var(--color-green)", guideKey: "neck" },
            { label: t("total"), value: watts(r.total), color: "var(--color-cyan)", guideKey: "total" },
            { label: t("gone"), value: <span dir="auto">{time()}</span>, guideKey: "gone" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <OptionRow guideKey="wall" label={t("wall")} options={FLASK_WALLS.map((k) => ({ key: k, label: t(`walls.${k}`) }))} value={wall} onChange={setWall} />
        <OptionRow guideKey="contents" label={t("contents")} options={(["nitrogen", "helium"] as const).map((k) => ({ key: k, label: t(`liquids.${k}`) }))} value={contents} onChange={setContents} />
        <OptionRow guideKey="bath" label={t("bath")} options={(["room", "nitrogen"] as const).map((k) => ({ key: k, label: `${t(`baths.${k}`)}, ${Math.round(BATH_KELVIN[k])} K` }))} value={bath} onChange={setBath} />
      </SceneControlGroup>
    </SceneShell>
  );
}
