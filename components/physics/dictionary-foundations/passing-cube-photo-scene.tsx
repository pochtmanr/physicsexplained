"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SceneReadout, SceneSlider, drawArrow, drawLabel, hexToRgba, useSceneHover } from "@/components/physics/_shared";
import { Choices, TermFigureCards, strokePath, useDrawing, useTermFigure } from "@/components/physics/dictionary-electrostatics/field-terms-kit";
import { line } from "@/components/physics/term-plot-kit";
import { lightDelayShift, measuredX, photographedX, terrellAngle, type BodyPoint } from "@/lib/physics/moving-shape";
import { gamma } from "@/lib/physics/relativity/types";

type Along = (p: BodyPoint, beta: number) => number;
const CELLS = 4;
const DEGREE = Math.PI / 180;

/** The same passing body measured at one moment and photographed, with a plan that shows why the two differ. Static. */
export function PassingCubePhotoScene() {
  const t = useTranslations("scenes.passingCubePhoto");
  const figure = useTermFigure({ ratio: 0.72, maxHeight: 460, minHeight: 400 });
  const { width, height, u, tokens } = figure;
  const [beta, setBeta] = useState(0.8);
  const [body, setBody] = useState<"cube" | "sphere">("cube");

  const split = height * 0.54;
  const title = u(26);
  /** Length of one side of the cube (and one diameter of the sphere), px. */
  const side = Math.min((width / 2) / 1.6, (split - title - u(14)) / 1.1);
  const viewY = title + (split - title) / 2;
  const views: readonly { key: "measured" | "photo"; cx: number; along: Along }[] = [
    { key: "measured", cx: width * 0.25, along: measuredX },
    { key: "photo", cx: width * 0.75, along: photographedX },
  ];
  const planSide = Math.min((height - split) * 0.42, width * 0.28);
  const planX = width / 2 + planSide * 0.3;
  const planY = split + u(16) + planSide / 2;
  const film = height - u(24);
  const near = planX - photographedX({ x: 0, y: 0, z: -0.5 }, beta) * planSide;

  const { activeKey } = useSceneHover(figure.canvasRef, (x, y) => {
    if (y < split) return x < width / 2 ? "measured" : "photo";
    return y > film - u(12) ? "side" : "delay";
  });

  useDrawing(figure, ({ ctx, bounds }) => {
    const on = (k: string) => activeKey === k;
    const prose = { bounds, font: tokens.fontLabel, color: tokens.textDim, direction: "inherit" } as const;
    const small = { ...prose, font: tokens.fontHudSmall, color: tokens.textLabel };
    const face = (cx: number, along: Along, corner: (a: number, b: number) => BodyPoint, color: string, strong: boolean) => {
      const at = (a: number, b: number) => {
        const p = corner(a, b);
        return { x: cx + along(p, beta) * side, y: viewY - p.y * side };
      };
      const outline = [at(-0.5, -0.5), at(0.5, -0.5), at(0.5, 0.5), at(-0.5, 0.5), at(-0.5, -0.5)];
      ctx.fillStyle = hexToRgba(color, 0.22);
      ctx.strokeStyle = color;
      ctx.lineWidth = u(strong ? 3 : 1.8);
      strokePath(ctx, outline);
      ctx.fill();
      ctx.lineWidth = 1;
      for (let i = 1; i < CELLS; i++) {
        const s = i / CELLS - 0.5;
        strokePath(ctx, [at(s, -0.5), at(s, 0.5)]);
        strokePath(ctx, [at(-0.5, s), at(0.5, s)]);
      }
    };
    const ball = (cx: number, along: Along, strong: boolean) => {
      // The part that is seen: all points whose light starts towards the camera.
      const turn = along === photographedX ? terrellAngle(beta) : 0;
      const curve = (points: BodyPoint[], color: string, w: number) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = w;
        ctx.beginPath();
        let pen = false;
        for (const p of points) {
          if (p.x * Math.sin(turn) + p.z * Math.cos(turn) > 1e-9) {
            pen = false;
            continue;
          }
          const [x, y] = [cx + along(p, beta) * side, viewY - p.y * side];
          if (pen) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
          pen = true;
        }
        ctx.stroke();
      };
      const spot = (la: number, lo: number): BodyPoint => ({
        x: 0.5 * Math.cos(la) * Math.sin(lo), y: 0.5 * Math.sin(la), z: -0.5 * Math.cos(la) * Math.cos(lo),
      });
      const range = (n: number) => Array.from({ length: n + 1 }, (_, i) => i / n);
      const round = range(120).map((s) => {
        const a = s * 2 * Math.PI;
        const rx = along === photographedX ? 0.5 : 0.5 / gamma(beta);
        return { x: cx + rx * Math.cos(a) * side, y: viewY + 0.5 * Math.sin(a) * side };
      });
      ctx.fillStyle = hexToRgba(tokens.cyan, 0.14);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = u(strong ? 3 : 1.8);
      strokePath(ctx, round);
      ctx.fill();
      for (let lo = -180; lo < 180; lo += 30) {
        // The meridian that faces the camera when the sphere is at rest is marked.
        curve(range(60).map((s) => spot((s - 0.5) * Math.PI, lo * DEGREE)), lo === 0 ? tokens.amber : tokens.cyan, lo === 0 ? u(3) : 1);
      }
      for (const la of [-60, -30, 0, 30, 60]) {
        // Start behind the sphere so that the hidden part is one gap.
        curve(range(120).map((s) => spot(la * DEGREE, Math.PI + s * 2 * Math.PI)), tokens.cyan, 1);
      }
    };

    for (const { key, cx, along } of views) {
      drawLabel(ctx, t(key), cx, u(14), { ...prose, align: "center", color: on(key) ? tokens.textBright : tokens.textDim });
      if (body === "sphere") {
        ball(cx, along, on(key));
        continue;
      }
      if (key === "photo" && beta > 0) face(cx, along, (a, b) => ({ x: -0.5, y: b, z: a }), tokens.amber, on("photo") || on("side"));
      face(cx, along, (a, b) => ({ x: a, y: b, z: -0.5 }), tokens.cyan, on(key));
    }
    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    line(ctx, width / 2, u(6), width / 2, split - u(6));
    line(ctx, 0, split, width, split);

    // Plan, seen from above. The camera is far away below the film; light runs straight down.
    const w = measuredX({ x: 1, y: 0, z: 0 }, beta) * planSide;
    const back = lightDelayShift(1, beta) * planSide;
    const nearLine = planY + planSide / 2;
    const box = (dx: number) => {
      ctx.beginPath();
      if (body === "cube") ctx.rect(planX + dx - w / 2, planY - planSide / 2, w, planSide);
      else ctx.ellipse(planX + dx, planY, w / 2, planSide / 2, 0, 0, Math.PI * 2);
    };
    if (beta > 0) {
      ctx.setLineDash([u(4), u(4)]);
      ctx.strokeStyle = hexToRgba(tokens.cyan, on("delay") ? 1 : 0.6);
      ctx.lineWidth = u(1.3);
      box(back);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    box(0);
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.22);
    ctx.fill();
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(2);
    ctx.stroke();
    if (beta > 0) drawArrow(ctx, planX + w / 2 + u(8), planY, planX + w / 2 + u(18) + beta * u(30), planY, tokens.cyan, u(2.2), u(8));
    if (body === "cube") {
      const rays: readonly [number, number, string][] = [
        [near + photographedX({ x: 0.5, y: 0, z: -0.5 }, beta) * planSide, nearLine, tokens.cyan],
        [near + photographedX({ x: -0.5, y: 0, z: -0.5 }, beta) * planSide, nearLine, tokens.cyan],
        [near + photographedX({ x: -0.5, y: 0, z: 0.5 }, beta) * planSide, planY - planSide / 2, tokens.amber],
      ];
      for (const [x, from, color] of rays) {
        ctx.strokeStyle = color;
        ctx.lineWidth = u(on("delay") ? 2 : 1.2);
        line(ctx, x, from, x, film);
      }
      ctx.lineWidth = u(on("side") ? 7 : 5);
      ctx.strokeStyle = tokens.cyan;
      line(ctx, rays[1][0], film, rays[0][0], film);
      if (beta > 0) {
        ctx.strokeStyle = tokens.amber;
        line(ctx, rays[2][0], film, rays[1][0], film);
      }
    }
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    line(ctx, u(16), film + u(5), width - u(16), film + u(5));
    drawLabel(ctx, t("film"), width - u(16), film + u(15), { ...small, align: "right" });
    drawLabel(ctx, t("plan"), u(10), split + u(14), small);
  });

  return (
    <TermFigureCards
      figure={figure}
      aria={t("aria")}
      panel={
        <SceneReadout
          items={[
            { label: t("width"), value: (1 / gamma(beta)).toFixed(2), color: "var(--color-cyan)", guideKey: "measured" },
            { label: t("side"), value: beta.toFixed(2), color: "var(--color-amber)", guideKey: "side" },
            { label: t("turned"), value: `${(terrellAngle(beta) / DEGREE).toFixed(0)}°`, guideKey: "photo" },
          ]}
        />
      }
    >
      <SceneSlider label={t("speed")} guideKey="speed" value={beta} min={0} max={0.98} step={0.02} onChange={setBeta} display={`${beta.toFixed(2)} c`} />
      <Choices guideKey="body" value={body} onChange={setBody} options={(["cube", "sphere"] as const).map((b) => ({ value: b, label: t(b) }))} />
    </TermFigureCards>
  );
}
