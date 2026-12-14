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
  drawFocusRing,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { chargeInsideTube, insideLinePoint } from "@/lib/physics/faraday-cage";

const LINES = 14;

function LinkedRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * A positive charge inside a metal tube. Moving it changes the lines inside
 * and nothing outside. Earthing the tube removes the field outside.
 */
export function ChargeInsideCageScene() {
  const t = useTranslations("scenes.chargeInsideCage");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.62,
    maxHeight: 400,
    minHeight: 290,
    initialWidth: 640,
    fullView: "fill",
  });
  const u = (n: number) => n * tokens.scale;
  const [offset, setOffset] = useState(0.4);
  const [earthed, setEarthed] = useState(false);
  const { inner, outer, outsideField } = chargeInsideTube(earthed);

  // ---- Layout ----
  const cx = width / 2;
  const cy = height / 2;
  const wall = u(20);
  const a = Math.min(width, height) * 0.5 - wall - Math.min(width, height) * 0.17;
  const chargeR = u(9);

  const { activeKey } = useSceneHover(canvasRef, (px, py) => {
    const r = Math.hypot(px - cx, py - cy);
    if (Math.hypot(px - cx - offset * a, py - cy) <= chargeR + u(5)) return "position";
    if (r < a) return Math.abs(r - a) < u(5) ? "inner" : null;
    if (r < a + wall / 2) return "inner";
    if (r < a + wall + u(4)) return "outer";
    if (earthed && Math.abs(px - cx) < u(22) && py > cy) return "earth";
    return "field";
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const on = (key: string) => activeKey === key;
    const line = (x0: number, y0: number, x1: number, y1: number) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };
    const head = (x: number, y: number, angle: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(u(5), 0);
      ctx.lineTo(-u(4), -u(3.5));
      ctx.lineTo(-u(4), u(3.5));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };
    const sign = (angle: number, r: number, positive: boolean, strong: boolean) => {
      const x = cx + r * Math.cos(angle);
      const y = cy - r * Math.sin(angle);
      ctx.strokeStyle = positive ? tokens.red : tokens.blue;
      ctx.lineWidth = u(strong ? 2.75 : 1.75);
      line(x - u(3), y, x + u(3), y);
      if (positive) line(x, y - u(3), x, y + u(3));
    };

    // ---- The metal ----
    ctx.strokeStyle = hexToRgba(tokens.textDim, 0.3);
    ctx.lineWidth = wall;
    ctx.beginPath();
    ctx.arc(cx, cy, a + wall / 2, 0, 2 * Math.PI);
    ctx.stroke();
    if (earthed) {
      const top = cy + a + wall;
      const y = height - u(18);
      ctx.strokeStyle = on("earth") ? tokens.cyan : tokens.textDim;
      ctx.lineWidth = u(on("earth") ? 3 : 2);
      line(cx, top, cx, y);
      line(cx - u(12), y, cx + u(12), y);
      line(cx - u(7), y + u(5), cx + u(7), y + u(5));
      line(cx - u(3), y + u(10), cx + u(3), y + u(10));
    }

    // ---- Lines inside, ending on the inner wall ----
    for (let i = 0; i < LINES; i++) {
      ctx.strokeStyle = ctx.fillStyle = tokens.cyan;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      for (let k = 0; k <= 30; k++) {
        const p = insideLinePoint(offset, i, LINES, k / 30);
        if (k === 0) ctx.moveTo(cx + p.x * a, cy - p.y * a);
        else ctx.lineTo(cx + p.x * a, cy - p.y * a);
      }
      ctx.stroke();
      const p = insideLinePoint(offset, i, LINES, 0.66);
      const q = insideLinePoint(offset, i, LINES, 0.7);
      head(cx + p.x * a, cy - p.y * a, Math.atan2(-(q.y - p.y), q.x - p.x));
      const end = insideLinePoint(offset, i, LINES, 1);
      sign(Math.atan2(end.y, end.x), a + u(5), false, on("inner"));
    }

    // ---- Charge and lines outside, the same wherever the charge is ----
    if (outer > 0) {
      const reach = Math.min(width, height) / 2 - u(6);
      for (let i = 0; i < LINES; i++) {
        const angle = (2 * Math.PI * (i + 0.5)) / LINES;
        const from = a + wall;
        const x = (r: number) => cx + r * Math.cos(angle);
        const y = (r: number) => cy - r * Math.sin(angle);
        ctx.strokeStyle = ctx.fillStyle = on("field") ? tokens.textBright : tokens.textDim;
        ctx.lineWidth = u(on("field") ? 2.5 : 1.5);
        line(x(from), y(from), x(reach), y(reach));
        head(x((from + reach) / 2), y((from + reach) / 2), -angle);
        sign(angle, a + wall - u(5), true, on("outer"));
      }
    }

    // ---- The charge ----
    const x = cx + offset * a;
    ctx.fillStyle = tokens.bg1;
    ctx.strokeStyle = tokens.red;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.arc(x, cy, chargeR, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    line(x - u(4), cy, x + u(4), cy);
    line(x, cy - u(4), x, cy + u(4));
    if (on("position")) drawFocusRing(ctx, x, cy, chargeR + u(5), tokens.cyan, tokens.scale);
  }, [tokens, width, height, offset, earthed, outer, activeKey, a, cx, cy, wall, chargeR]);

  const percent = (v: number) => `${v < 0 ? "−" : v > 0 ? "+" : ""}${Math.abs(v) * 100}%`;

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
          <SceneReadout
            items={[
              { label: t("inner"), value: percent(inner), color: "var(--color-blue)", guideKey: "inner" },
              { label: t("outer"), value: percent(outer), color: "var(--color-red)", guideKey: "outer" },
              { label: t("field"), value: `${outsideField * 100}%`, guideKey: "field" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <LinkedRow guideKey="earth">
            <Button active={!earthed} onClick={() => setEarthed(false)}>
              {t("insulated")}
            </Button>
            <Button active={earthed} onClick={() => setEarthed(true)}>
              {t("earthed")}
            </Button>
          </LinkedRow>
          <SceneSlider
            label={t("position")}
            guideKey="position"
            value={offset}
            min={-0.6}
            max={0.6}
            step={0.02}
            onChange={setOffset}
            display={`${offset < 0 ? "−" : ""}${Math.round(Math.abs(offset) * 100)}%`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
