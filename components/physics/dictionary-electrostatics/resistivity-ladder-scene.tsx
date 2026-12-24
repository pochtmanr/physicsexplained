"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SceneControlGroup, ScenePanel, SceneReadout, SceneSlider, drawFocusRing, drawLabel, hexToRgba, syncCanvas,
  useSceneHover, useSceneSize, useSceneTokens,
} from "@/components/physics/_shared";
import { SceneFrame } from "@/components/physics/dictionary-motion/friction-drag-kit";
import { formatPow } from "@/lib/physics/format-pow";
import {
  MATERIALS, electronsPerSecond, rodResistance, typicalResistivity, type ConductionGroup,
} from "@/lib/physics/material-conduction";

/** Powers of ten at the ends of the axis, Ω·m. */
const FROM = -9;
const TO = 19;
/** The rod of the readouts: 1 m long, 1 mm² across, on a 1.5 V cell. */
const LENGTH = 1;
const AREA = 1e-6;
const VOLTAGE = 1.5;
const TICKS = [[1e-8, "10⁻⁸"], [1e-4, "10⁻⁴"], [1, "1"], [1e4, "10⁴"], [1e8, "10⁸"], [1e12, "10¹²"], [1e16, "10¹⁶"]] as const;
const GROUPS: readonly ConductionGroup[] = ["conductor", "semiconductor", "insulator"];

/** Resistivities of thirteen materials on one logarithmic scale, and what a 1.5 V cell drives through a rod of each. Static. */
export function ResistivityLadderScene() {
  const t = useTranslations("scenes.resistivityLadder");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.68, maxHeight: 440, minHeight: 390, initialWidth: 640, fullView: "fill",
  });
  const [index, setIndex] = useState(1);
  const material = MATERIALS[index];
  const rho = typicalResistivity(material);
  const resistance = rodResistance(rho, LENGTH, AREA);

  const scale = tokens.scale;
  const u = (n: number) => n * scale;
  const left = u(118);
  const right = width - u(22);
  const top = u(16);
  const bottom = height - u(44);
  const row = (bottom - top) / MATERIALS.length;
  const px = (value: number) => left + ((Math.log10(value) - FROM) / (TO - FROM)) * (right - left);
  const py = (i: number) => top + row * (i + 0.5);

  const { activeKey } = useSceneHover(canvasRef, (x, y) => {
    if (y < top || y > bottom) return null;
    const i = Math.min(MATERIALS.length - 1, Math.floor((y - top) / row));
    return i === index ? "material" : MATERIALS[i].group;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, font: tokens.fontHudSmall, color: tokens.textLabel } as const;
    const color = { conductor: tokens.cyan, semiconductor: tokens.amber, insulator: tokens.magenta };

    // A band behind each group of rows
    for (const g of GROUPS) {
      const first = MATERIALS.findIndex((m) => m.group === g);
      const count = MATERIALS.filter((m) => m.group === g).length;
      ctx.fillStyle = hexToRgba(color[g], activeKey === g ? 0.18 : 0.07);
      ctx.fillRect(left, top + first * row, right - left, count * row);
    }
    ctx.lineWidth = 1;
    ctx.strokeStyle = hexToRgba(tokens.axes, 0.3);
    ctx.beginPath();
    for (const [value] of TICKS) {
      ctx.moveTo(px(value), top);
      ctx.lineTo(px(value), bottom + u(4));
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.axes;
    ctx.beginPath();
    ctx.moveTo(left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();
    for (const [value, text] of TICKS) drawLabel(ctx, text, px(value), bottom + u(13), { ...small, align: "center" });
    drawLabel(ctx, t("axis"), (left + right) / 2, bottom + u(30), { ...small, align: "center", direction: "inherit" });

    MATERIALS.forEach((m, i) => {
      const chosen = i === index;
      const y = py(i);
      drawLabel(ctx, t(`materials.${m.id}`), left - u(8), y, {
        ...small, align: "right", direction: "inherit", color: chosen ? tokens.textBright : tokens.textLabel,
      });
      if (m.low !== m.high) {
        ctx.strokeStyle = hexToRgba(color[m.group], 0.6);
        ctx.lineWidth = u(4);
        ctx.beginPath();
        ctx.moveTo(px(m.low), y);
        ctx.lineTo(px(m.high), y);
        ctx.stroke();
      }
      ctx.fillStyle = color[m.group];
      ctx.beginPath();
      ctx.arc(px(typicalResistivity(m)), y, u(chosen ? 5.5 : 4), 0, Math.PI * 2);
      ctx.fill();
      if (chosen) drawFocusRing(ctx, px(typicalResistivity(m)), y, u(activeKey === "material" ? 11 : 9), tokens.textBright, scale);
    });
  });

  const rate = electronsPerSecond(VOLTAGE, resistance);
  return (
    <SceneFrame {...{ containerRef, canvasRef, width, height }} aria={t("aria")}>
      <ScenePanel>
        <SceneReadout
          items={[
            { label: t("resistivity"), value: `${formatPow(rho, 3)} Ω·m`, guideKey: "resistivity" },
            { label: t("resistance"), value: `${formatPow(resistance, 3)} Ω`, guideKey: "resistance" },
            { label: t("current"), value: `${formatPow(VOLTAGE / resistance, 3)} A`, guideKey: "current" },
            { label: t("electrons"), value: formatPow(rate, 2), guideKey: "electrons" },
          ]}
        />
      </ScenePanel>
      <SceneControlGroup>
        <SceneSlider label={t("material")} guideKey="material" value={index} min={0} max={MATERIALS.length - 1}
          onChange={setIndex} display={t(`materials.${material.id}`)} />
      </SceneControlGroup>
    </SceneFrame>
  );
}
