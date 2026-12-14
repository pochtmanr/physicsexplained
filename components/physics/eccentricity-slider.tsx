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
  drawLabel,
  hexToRgba,
  syncCanvas,
  useFigureLinkTarget,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { apsides, widthRatio } from "@/lib/physics/eccentricity";

const E_MAX = 0.98;
const PRESETS = [
  { key: "earth", e: 0.0167 },
  { key: "mercury", e: 0.2056 },
  { key: "pluto", e: 0.2488 },
  { key: "halley", e: 0.968 },
] as const;

const percent = (share: number, digits: number) => `${(share * 100).toFixed(digits)}%`;
const formatE = (e: number) => String(Number(e.toFixed(4)));

function PresetRow({ guideKey, children }: { guideKey: string; children: React.ReactNode }) {
  const { props } = useFigureLinkTarget(guideKey, "scene");
  return (
    <div className="figure-link flex flex-wrap items-center gap-2" {...props}>
      {children}
    </div>
  );
}

/**
 * One orbit, always drawn with the same length, beside a graph of the two
 * things its eccentricity does: the Sun leaves the centre in step with e,
 * while the width hardly changes until e is large.
 */
export function EccentricitySlider() {
  const t = useTranslations("scenes.eccentricityShape");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  // Stacked on a phone, side by side when there is room.
  const [stacked, setStacked] = useState(false);
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.56,
    maxHeight: stacked ? 460 : 360,
    minHeight: stacked ? 440 : 300,
    initialWidth: 640,
    fullView: "fill",
  });
  useEffect(() => setStacked(width < 520 * scale), [width, scale]);
  const [e, setE] = useState(0.5);
  const ratio = widthRatio(e);
  const { nearest, farthest } = apsides(1, e);

  // ---- Layout ----
  const keyRow = u(28);
  const orbit = stacked
    ? { x: 0, y: keyRow, w: width, h: height * 0.54 - keyRow }
    : { x: 0, y: keyRow, w: width * 0.48, h: height - keyRow };
  const plot = stacked
    ? { left: u(46), right: width - u(22), top: height * 0.54 + u(34), bottom: height - u(24) }
    : { left: width * 0.48 + u(48), right: width - u(22), top: u(40), bottom: height - u(26) };
  const plotW = plot.right - plot.left;
  const plotH = plot.bottom - plot.top;
  const graphKeyY = plot.top - u(20);
  const a = Math.max(u(40), Math.min(orbit.w / 2 - u(14), orbit.h / 2 - u(12)));
  const b = a * ratio;
  const cx = orbit.x + orbit.w / 2;
  const cy = orbit.y + orbit.h / 2;
  const sunX = cx + a * e;
  const toX = (value: number) => plot.left + value * plotW;
  const toY = (share: number) => plot.bottom - share * plotH;
  const toE = (px: number) => Math.min(1, Math.max(0, (px - plot.left) / plotW));
  const inPlot = (p: { x: number; y: number }) =>
    p.x >= plot.left && p.x <= plot.right && p.y >= plot.top && p.y <= plot.bottom;

  const { activeKey, pointer } = useSceneHover(canvasRef, (px, py) => {
    const reach = u(9);
    if (inPlot({ x: px, y: py })) {
      const at = toE(px);
      const gaps = [
        { key: "width", gap: Math.abs(py - toY(widthRatio(at))) },
        { key: "offset", gap: Math.abs(py - toY(at)) },
      ].sort((p, q) => p.gap - q.gap);
      if (gaps[0]!.gap <= reach) return gaps[0]!.key;
      return Math.abs(px - toX(e)) <= u(6) ? "eccentricity" : null;
    }
    if (Math.hypot(px - sunX, py - cy) <= reach) return "offset";
    if (Math.abs(py - cy) <= u(7)) {
      if (px > sunX && px <= cx + a) return "nearest";
      if (px >= cx && px <= sunX) return "offset";
      if (px >= cx - a && px < cx) return "farthest";
    }
    // Distance from the curve, close enough for a hit test.
    const level = Math.hypot((px - cx) / a, (py - cy) / b);
    const onOrbit = Math.abs(level - 1) * Math.min(b, Math.hypot(px - cx, py - cy)) <= reach;
    return onOrbit || (Math.abs(px - cx) <= u(6) && py < cy && py > cy - b) ? "width" : null;
  });

  // A static drawing: it repaints whenever the component renders.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
    const plate = { bounds, font: tokens.fontHudSmall, plate: tokens.bg1, scale } as const;
    const widthOn = activeKey === "width";
    const offsetOn = activeKey === "offset";

    const segment = (x0: number, y0: number, x1: number, y1: number, color: string, w: number) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    };
    /** One line of a key; returns where the next one starts. */
    const keyItem = (x: number, y: number, text: string, color: string, dashed: boolean) => {
      ctx.setLineDash(dashed ? [u(3), u(3)] : []);
      segment(x, y, x + u(18), y, color, u(dashed ? 1.25 : 2.5));
      ctx.setLineDash([]);
      const box = drawLabel(ctx, text, x + u(24), y, {
        bounds,
        color,
        font: tokens.fontHud,
        direction: "inherit",
      });
      return box.x + box.width + u(16);
    };

    // ---- The orbit, inside a circle of the same length ----
    ctx.strokeStyle = tokens.textLabel;
    ctx.lineWidth = u(1.25);
    ctx.setLineDash([u(3), u(3)]);
    ctx.beginPath();
    ctx.arc(cx, cy, a, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    segment(cx - a, cy, cx + a, cy, hexToRgba(tokens.axes, 0.6), 1);
    segment(cx, cy, cx, cy - b, hexToRgba(tokens.cyan, widthOn ? 1 : 0.7), u(widthOn ? 2.5 : 1));
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(widthOn || activeKey === "eccentricity" ? 3 : 2);
    ctx.beginPath();
    ctx.ellipse(cx, cy, a, b, 0, 0, Math.PI * 2);
    ctx.stroke();
    if (activeKey === "nearest") segment(sunX, cy, cx + a, cy, tokens.mint, u(3));
    if (activeKey === "farthest") segment(cx - a, cy, sunX, cy, tokens.magenta, u(3));
    segment(cx, cy, sunX, cy, tokens.amber, u(offsetOn ? 4 : 2.5));
    // Centre of the orbit: long thin arms, so that a small shift still shows.
    segment(cx, cy - u(9), cx, cy + u(9), tokens.textBright, u(1));
    segment(cx - u(9), cy, cx, cy, tokens.textBright, u(1));
    ctx.fillStyle = tokens.amber;
    ctx.beginPath();
    ctx.arc(sunX, cy, u(4.5), 0, Math.PI * 2);
    ctx.fill();
    if (offsetOn) drawFocusRing(ctx, sunX, cy, u(9), tokens.amber, scale);
    // Below the orbit's axis; above it is where the measured values go.
    drawLabel(ctx, t("sun"), sunX, cy + u(20), {
      ...plate,
      color: tokens.amber,
      align: "center",
      direction: "inherit",
    });
    const named = {
      width: { text: `b = ${ratio.toFixed(4)} a`, x: cx, color: tokens.cyan },
      offset: { text: `${formatE(e)} a`, x: (cx + sunX) / 2, color: tokens.amber },
      nearest: { text: `${nearest.toFixed(4)} a`, x: (sunX + cx + a) / 2, color: tokens.mint },
      farthest: { text: `${farthest.toFixed(4)} a`, x: (cx - a + sunX) / 2, color: tokens.magenta },
    };
    if (activeKey && Object.hasOwn(named, activeKey)) {
      const label = named[activeKey as keyof typeof named];
      drawLabel(ctx, label.text, label.x, cy - u(20), {
        ...plate,
        color: label.color,
        align: "center",
      });
    }
    const next = keyItem(u(10), u(14), t("orbit"), tokens.cyan, false);
    keyItem(next, u(14), t("circle"), tokens.textLabel, true);

    // ---- The graph ----
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.35);
    ctx.beginPath();
    for (const share of [0.25, 0.5, 0.75, 1]) {
      ctx.moveTo(plot.left, toY(share));
      ctx.lineTo(plot.right, toY(share));
    }
    for (const at of [0.25, 0.5, 0.75, 1]) {
      ctx.moveTo(toX(at), plot.top);
      ctx.lineTo(toX(at), plot.bottom);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(plot.left, plot.top);
    ctx.lineTo(plot.left, plot.bottom);
    ctx.lineTo(plot.right, plot.bottom);
    ctx.stroke();
    for (const share of [0, 0.5, 1]) {
      drawLabel(ctx, `${share * 100}%`, plot.left - u(6), toY(share), { ...small, align: "right" });
    }
    for (const at of [0, 0.5, 1]) {
      drawLabel(ctx, at === 1 ? "e = 1" : String(at), toX(at), plot.bottom + u(13), {
        ...small,
        align: "center",
      });
    }

    const curves = [
      { on: widthOn, dim: offsetOn, color: tokens.cyan, value: widthRatio },
      { on: offsetOn, dim: widthOn, color: tokens.amber, value: (at: number) => at },
    ];
    segment(toX(e), plot.top, toX(e), plot.bottom, tokens.textBright, u(activeKey === "eccentricity" ? 2 : 1));
    for (const curve of curves) {
      ctx.strokeStyle = hexToRgba(curve.color, curve.dim ? 0.35 : 1);
      ctx.lineWidth = u(curve.on ? 3 : 2);
      ctx.beginPath();
      // Equal steps of angle: the width curve drops steeply at the end.
      for (let i = 0; i <= 120; i++) {
        const at = Math.sin((i / 120) * (Math.PI / 2));
        if (i === 0) ctx.moveTo(toX(at), toY(curve.value(at)));
        else ctx.lineTo(toX(at), toY(curve.value(at)));
      }
      ctx.stroke();
      ctx.fillStyle = curve.color;
      ctx.beginPath();
      ctx.arc(toX(e), toY(curve.value(e)), u(4), 0, Math.PI * 2);
      ctx.fill();
    }
    const after = keyItem(plot.left, graphKeyY, t("widthKey"), tokens.cyan, false);
    keyItem(after, graphKeyY, t("offsetKey"), tokens.amber, false);

    // Measurement at the pointer
    const measured = widthOn ? curves[0]! : offsetOn ? curves[1]! : null;
    if (pointer && measured && inPlot(pointer)) {
      const at = toE(pointer.x);
      const y = toY(measured.value(at));
      ctx.setLineDash([u(4), u(3)]);
      segment(plot.left, y, pointer.x, y, tokens.textBright, 1);
      segment(pointer.x, y, pointer.x, plot.bottom, tokens.textBright, 1);
      ctx.setLineDash([]);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = measured.color;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.arc(pointer.x, y, u(4), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawLabel(ctx, percent(measured.value(at), 1), plot.left + u(3), y, {
        ...plate,
        color: measured.color,
      });
      drawLabel(ctx, `e = ${at.toFixed(2)}`, pointer.x, plot.bottom + u(13), {
        ...plate,
        color: tokens.textBright,
        align: "center",
      });
    }
  });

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
              {
                label: t("width"),
                value: percent(ratio, 2),
                color: "var(--color-cyan)",
                guideKey: "width",
              },
              {
                label: t("offset"),
                value: percent(e, 2),
                color: "var(--color-amber)",
                guideKey: "offset",
              },
              { label: t("nearest"), value: `${nearest.toFixed(4)} a`, guideKey: "nearest" },
              { label: t("farthest"), value: `${farthest.toFixed(4)} a`, guideKey: "farthest" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("eccentricity")}
            guideKey="eccentricity"
            value={e}
            min={0}
            max={E_MAX}
            step={0.01}
            onChange={setE}
            display={`e = ${formatE(e)}`}
          />
          <PresetRow guideKey="examples">
            {PRESETS.map((preset) => (
              <Button
                key={preset.key}
                active={e === preset.e}
                aria-pressed={e === preset.e}
                onClick={() => setE(preset.e)}
              >
                {t(preset.key)}
              </Button>
            ))}
          </PresetRow>
        </SceneControlGroup>
      </div>
    </div>
  );
}
