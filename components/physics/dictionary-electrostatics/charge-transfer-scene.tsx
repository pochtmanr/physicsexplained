"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  SceneControls, SceneReadout, SceneSlider, drawLabel, hexToRgba, niceTicks, syncCanvas,
  useSceneHover, useScenePlayback, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { FigureShell } from "@/components/physics/dictionary-motion/figure-shell";
import { LinkedRow, dot, drawFrame, drawProbe, fixed, line, makePlot, minus } from "@/components/physics/term-plot-kit";
import { SHARE_AT, TRANSFER_RUN, chargesIn, rubbedCharges, sharedCharges } from "@/lib/physics/charge-and-balance";
import { formatPow } from "@/lib/physics/format-pow";

const NANO = 1e-9;
type Way = "rub" | "touch";

/** Charge moves between two bodies, by rubbing or by touching; the graph shows each charge and their sum. */
export function ChargeTransferScene() {
  const t = useTranslations("scenes.chargeTransfer");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.72, maxHeight: 450, minHeight: 390, initialWidth: 640, fullView: "fill",
  });
  const [way, setWay] = useState<Way>("rub");
  const [rubbed, setRubbed] = useState(8);
  const [q1, setQ1] = useState(12);
  const [q2, setQ2] = useState(-4);
  const rub = way === "rub";

  /** Both charges at time s, in nC. */
  const at = (s: number) => (rub ? rubbedCharges(rubbed, s) : sharedCharges(q1, q2, s));
  const start = at(0);
  const end = at(TRANSFER_RUN);
  const sum = start[0] + start[1];
  const moved = Math.abs(end[0] - start[0]);

  const u = (n: number) => n * tokens.scale;
  const pictureH = height * 0.42;
  const yMax = Math.max(2, 1.2 * Math.max(...[...start, ...end, sum].map(Math.abs)));
  const plot = makePlot(
    { left: u(44), right: width - u(16), top: pictureH + u(34), bottom: height - u(40) },
    [0, TRANSFER_RUN], [-yMax, yMax],
  );
  const cy = pictureH * 0.56;
  const bodyW = Math.min(width * 0.3, u(210) + (width - u(210)) * 0.1);
  const bodyH = Math.min(pictureH * 0.5, bodyW * 0.55);
  /** Distance of each body's middle from the middle of the picture. */
  const offset = (s: number) => {
    const near = bodyW / 2 + u(1);
    const far = Math.min(width / 2 - bodyW / 2 - u(10), bodyW * 0.95);
    // Rubbed bodies start together; the balls come together and part again.
    const open = rub ? Math.max(0, s - SHARE_AT) / 1.5 : Math.abs(s - SHARE_AT) / 1.5;
    return near + (far - near) * Math.min(1, open);
  };

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (plot.inside(x, y)) {
      const [a, b] = at(plot.xAt(x));
      const near = ([["total", sum], ["first", a], ["second", b]] as const)
        .map(([key, v]) => [key, Math.abs(y - plot.y(v))] as const)
        .sort((m, n) => m[1] - n[1])[0];
      return near[1] < u(14) ? near[0] : null;
    }
    if (Math.abs(y - cy) > bodyH) return null;
    return x < width / 2 ? "first" : "second";
  });

  const playback = useScenePlayback({
    elementRef: containerRef,
    duration: TRANSFER_RUN,
    draw: (now) => {
      const canvas = canvasRef.current;
      const ctx = canvas && syncCanvas(canvas, width, height);
      if (!ctx) return;
      const bounds = { width, height };
      const pen = { ctx, tokens, bounds };
      const [a, b] = at(now);
      const names = rub ? [t("glass"), t("silk")] : [t("ballOne"), t("ballTwo")];
      const d = offset(now);

      ([[-1, a, "first"], [1, b, "second"]] as const).forEach(([side, q, key], i) => {
        const cx = width / 2 + side * d;
        const color = q > 0.05 ? tokens.red : q < -0.05 ? tokens.blue : tokens.textMute;
        const w = rub ? bodyW : bodyH;
        ctx.fillStyle = hexToRgba(color, 0.14);
        ctx.strokeStyle = color;
        ctx.lineWidth = u(activeKey === key ? 3 : 1.5);
        ctx.beginPath();
        // The balls are drawn next to each other, so shift them to touch.
        const bx = rub ? cx : width / 2 + side * (d - (bodyW - bodyH) / 2);
        if (rub) ctx.roundRect(bx - w / 2, cy - bodyH / 2, w, bodyH, u(i === 0 ? 6 : 18));
        else ctx.arc(bx, cy, bodyH / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // One sign for each nanocoulomb.
        const n = Math.round(Math.abs(q));
        const arm = u(3.2);
        const reach = rub ? w * 0.42 : bodyH * 0.34;
        const cols = Math.max(1, Math.ceil(Math.sqrt(n * (rub ? w / bodyH : 1))));
        const rows = Math.max(1, Math.ceil(n / cols));
        ctx.lineWidth = u(1.6);
        for (let k = 0; k < n; k++) {
          const row = Math.floor(k / cols);
          const inRow = Math.min(cols, n - row * cols);
          const x = bx + (inRow === 1 ? 0 : ((k % cols) / (inRow - 1) - 0.5) * 2 * reach * (inRow / cols));
          const y = cy + (rows === 1 ? 0 : (row / (rows - 1) - 0.5) * 2 * bodyH * 0.32);
          line(ctx, x - arm, y, x + arm, y);
          if (q > 0) line(ctx, x, y - arm, x, y + arm);
        }
        drawLabel(ctx, names[i], bx, cy - bodyH / 2 - u(12), {
          bounds, color: tokens.textDim, font: tokens.fontHudLarge, align: "center", direction: "inherit",
        });
        drawLabel(ctx, `${fixed(q, 1)} nC`, bx, cy + bodyH / 2 + u(13), {
          bounds, color, font: tokens.fontHud, align: "center",
        });
      });

      drawFrame(pen, plot, {
        xTicks: [0, 2, 4, 6, 8],
        yTicks: niceTicks(-yMax, yMax, 5).ticks,
        xText: minus,
        yText: (v) => minus(Number(v.toFixed(1))),
        xTitle: t("timeAxis"),
        yTitle: t("chargeAxis"),
        direction: "inherit",
      });
      // Lines as far as the run has come. The sum runs all the way.
      const stretch = (index: 0 | 1, color: string, key: string) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = u(activeKey === key ? 3.5 : 2);
        ctx.beginPath();
        ctx.moveTo(plot.x(0), plot.y(start[index]));
        const first = Math.min(now, SHARE_AT);
        ctx.lineTo(plot.x(first), plot.y(rub ? at(first)[index] : start[index]));
        if (now >= SHARE_AT) {
          ctx.lineTo(plot.x(SHARE_AT), plot.y(end[index]));
          ctx.lineTo(plot.x(now), plot.y(end[index]));
        }
        ctx.stroke();
        dot(ctx, plot.x(now), plot.y(at(now)[index]), u(4.5), color);
      };
      stretch(0, tokens.red, "first");
      stretch(1, tokens.blue, "second");
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(activeKey === "total" ? 3.5 : 2);
      ctx.setLineDash([u(7), u(4)]);
      line(ctx, plot.left, plot.y(sum), plot.right, plot.y(sum));
      ctx.setLineDash([]);
      drawLabel(ctx, t("sum"), plot.right - u(4), plot.y(sum) - u(10), {
        bounds, color: tokens.mint, font: tokens.fontHudSmall, align: "right", plate: tokens.bg1, scale: tokens.scale, direction: "inherit",
      });
      if (pointer && plot.inside(pointer.x, pointer.y)) {
        const s = plot.xAt(pointer.x);
        const which = activeKey === "second" ? 1 : 0;
        const value = activeKey === "total" ? sum : at(s)[which];
        const color = activeKey === "total" ? tokens.mint : which ? tokens.blue : tokens.red;
        drawProbe(pen, plot, s, value, color, `${s.toFixed(1)} s`, fixed(value, 1));
      }
    },
  });

  const [a, b] = at(Math.min(playback.time, TRANSFER_RUN));
  const again = () => {
    if (playback.status === "ended") playback.replay();
  };
  const choose = (next: Way) => {
    setWay(next);
    playback.replay();
  };
  return (
    <FigureShell
      {...{ containerRef, canvasRef, width, height }}
      aria={t("aria")}
      panel={
        <>
          <SceneControls playback={playback} scrub scrubKey="scrub" />
          <SceneReadout
            items={[
              { label: rub ? t("glass") : t("ballOne"), value: `${fixed(a, 1)} nC`, color: "var(--color-red)", guideKey: "first" },
              { label: rub ? t("silk") : t("ballTwo"), value: `${fixed(b, 1)} nC`, color: "var(--color-blue)", guideKey: "second" },
              { label: t("sum"), value: `${fixed(a + b, 1)} nC`, color: "var(--color-mint)", guideKey: "total" },
              { label: t("moved"), value: formatPow(chargesIn(moved * NANO)), guideKey: "moved" },
            ]}
          />
        </>
      }
    >
      <LinkedRow guideKey="way">
        <Button active={rub} aria-pressed={rub} onClick={() => choose("rub")}>{t("rub")}</Button>
        <Button active={!rub} aria-pressed={!rub} onClick={() => choose("touch")}>{t("touch")}</Button>
      </LinkedRow>
      {rub ? (
        <SceneSlider label={t("rubbed")} guideKey="amount" value={rubbed} min={1} max={20} step={1}
          onChange={setRubbed} onCommit={again} display={`${rubbed} nC`} />
      ) : (
        <>
          <SceneSlider label={t("startOne")} guideKey="amount" value={q1} min={-20} max={20} step={1}
            onChange={setQ1} onCommit={again} display={`${minus(q1)} nC`} />
          <SceneSlider label={t("startTwo")} guideKey="amount" value={q2} min={-20} max={20} step={1}
            onChange={setQ2} onCommit={again} display={`${minus(q2)} nC`} />
        </>
      )}
    </FigureShell>
  );
}
