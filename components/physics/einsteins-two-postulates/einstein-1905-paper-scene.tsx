"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneStage,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { PAPER, PAPER_SECTIONS, PASSAGES, sectionAt, type PassageId } from "@/lib/physics/relativity/einstein-1905-map";
import { ChoiceRow } from "./choice-row";

/**
 * FIG.04a — a map of "Zur Elektrodynamik bewegter Körper" (1905): its 31 pages as a strip divided into sections, and seven
 * passages pinned to the pages they stand on. The chosen passage is printed under the map in the translation of Perrett and
 * Jeffery (1923), with one sentence on what it does. Text only, no imitation of the printed page.
 */
export function Einstein1905PaperScene() {
  const t = useTranslations("scenes.einstein1905Paper");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.3, maxHeight: 210, minHeight: 190, initialWidth: 640 });
  const [id, setId] = useState<PassageId>("magnet");
  const chosen = PASSAGES.find((p) => p.id === id)!;

  const u = (n: number) => n * tokens.scale;
  const pad = u(14);
  const w = width - 2 * pad;
  const toX = (page: number) => pad + ((page - PAPER.first) / (PAPER.end - PAPER.first)) * w;
  const pinY = u(24);
  const pinR = u(10);
  const pinX = (i: number) => pad + ((i + 0.5) / PASSAGES.length) * w;
  const barH = u(30);
  const barY = height - u(66) - barH;

  const pinAt = (px: number, py: number) => PASSAGES.findIndex((_, i) => Math.hypot(px - pinX(i), py - pinY) < pinR + u(8));
  const hover = useSceneHover(canvasRef, (px, py) => {
    if (pinAt(px, py) >= 0) return "passage";
    return px >= pad && px <= pad + w && py >= barY - u(4) && py <= barY + barH + u(4) ? "section" : null;
  });
  const key = hover.activeKey;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const current = sectionAt(chosen.at);

    // The pages, divided into sections
    PAPER_SECTIONS.forEach(({ section, start }, i) => {
      const x = toX(start);
      const end = toX(PAPER_SECTIONS[i + 1]?.start ?? PAPER.end);
      const color = section === 0 ? tokens.textDim : section <= 5 ? tokens.cyan : tokens.magenta;
      const on = section === current;
      ctx.fillStyle = hexToRgba(color, on ? 0.45 : 0.14);
      ctx.fillRect(x, barY, end - x, barH);
      ctx.strokeStyle = on && key === "section" ? tokens.textBright : tokens.axes;
      ctx.lineWidth = on && key === "section" ? u(2) : 1;
      ctx.strokeRect(x, barY, end - x, barH);
      if (section > 0) {
        drawLabel(ctx, String(section), (x + end) / 2, barY + barH / 2, {
          bounds, color: on ? tokens.textBright : tokens.textLabel, align: "center", font: tokens.fontHudSmall,
        });
      }
    });

    for (const page of [891, 900, 910, 921]) {
      const x = toX(page);
      ctx.strokeStyle = tokens.axes;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, barY + barH);
      ctx.lineTo(x, barY + barH + u(5));
      ctx.stroke();
      drawLabel(ctx, String(page), x, barY + barH + u(14), { bounds, color: tokens.textLabel, align: "center", font: tokens.fontHudSmall });
    }

    // The two parts
    const parts = [
      { from: PAPER_SECTIONS[1].start, to: PAPER_SECTIONS[6].start, text: t("partOne"), color: tokens.cyan },
      { from: PAPER_SECTIONS[6].start, to: PAPER.end, text: t("partTwo"), color: tokens.magenta },
    ];
    for (const part of parts) {
      const y = barY + barH + u(30);
      ctx.strokeStyle = part.color;
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.moveTo(toX(part.from) + u(2), y);
      ctx.lineTo(toX(part.to) - u(2), y);
      ctx.stroke();
      drawLabel(ctx, part.text, (toX(part.from) + toX(part.to)) / 2, y + u(14), {
        bounds, color: part.color, align: "center", font: tokens.fontHudSmall, direction: "inherit",
      });
    }

    // Passages: numbered pins, each tied to its place; the chosen one is drawn last.
    const order = PASSAGES.map((p, i) => ({ ...p, i })).sort((a, b) => Number(a.id === id) - Number(b.id === id));
    for (const p of order) {
      const on = p.id === id;
      const color = on ? tokens.textBright : tokens.axes;
      const x = pinX(p.i);
      ctx.strokeStyle = color;
      ctx.lineWidth = on ? u(1.75) : 1;
      ctx.beginPath();
      ctx.moveTo(x, pinY + pinR);
      ctx.lineTo(toX(p.at), barY);
      if (on) ctx.lineTo(toX(p.at), barY + barH);
      ctx.stroke();
      ctx.fillStyle = on ? tokens.textBright : tokens.bg;
      ctx.beginPath();
      ctx.arc(x, pinY, pinR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = on || key === "passage" ? tokens.textBright : tokens.axes;
      ctx.lineWidth = u(key === "passage" ? 2 : 1.25);
      ctx.stroke();
      drawLabel(ctx, String(p.i + 1), x, pinY, { bounds, color: on ? tokens.bg : tokens.textLabel, align: "center", font: tokens.fontHudSmall });
    }
  });

  const section = sectionAt(chosen.at);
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
            onClick={(e) => {
              const box = e.currentTarget.getBoundingClientRect();
              const i = pinAt(e.clientX - box.left, e.clientY - box.top);
              if (i >= 0) setId(PASSAGES[i].id);
            }}
          />
        </SceneStage>
        <ScenePanel>
          <figure className="mt-2 px-2 text-sm" aria-live="polite">
            <blockquote className="text-[var(--color-fg-1)]">{t(`passage.${id}.quote`)}</blockquote>
            <figcaption className="mt-2 text-[var(--color-fg-2)]">{t(`passage.${id}.note`)}</figcaption>
          </figure>
          <SceneReadout
            items={[
              { label: t("page"), value: chosen.pages, guideKey: "passage" },
              { label: t("section"), value: section === 0 ? t("introduction") : `§ ${section}`, guideKey: "section" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <ChoiceRow
            guideKey="passage"
            label={t("choose")}
            value={id}
            onChange={setId}
            options={PASSAGES.map((p, i) => ({ id: p.id, label: `${i + 1}. ${t(`passage.${p.id}.title`)}` }))}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
