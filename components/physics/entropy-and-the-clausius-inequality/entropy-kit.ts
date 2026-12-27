"use client";

/** The three-row account of entropy shared by the figures of FIG.12: one part, the other part, the total. */
import { drawLabel, hexToRgba, type SceneTokens } from "@/components/physics/_shared";

/** "+7.62", "−3.33", "0". */
export function signed(value: number, digits = 2): string {
  const text = Math.abs(value).toFixed(digits);
  if (Number(text) === 0) return "0";
  return `${value > 0 ? "+" : "−"}${text}`;
}

export const joules = (value: number) => `${Math.abs(value) < 0.5 ? "0" : value.toFixed(0)} J`;

export interface EntropyColumn {
  left: number;
  right: number;
  /** One value per row, J/K; null while the state has no single value. */
  values: readonly (number | null)[];
}

export interface EntropyRows {
  top: number;
  title: string;
  rows: readonly { key: string; label: string; color: string }[];
  columns: readonly EntropyColumn[];
  /** Value at the end of a column, J/K. */
  max: number;
}

const TITLE = 18;
const ROW = 28;
/** Height of the whole block, before scaling. */
export const ROWS_HEIGHT = TITLE + 3 * ROW;

/** Row under a point, or null. */
export function rowAt(y: number, top: number, scale: number, rows: EntropyRows["rows"]): string | null {
  const i = Math.floor((y - top - TITLE * scale) / (ROW * scale));
  return rows[i]?.key ?? null;
}

export function drawEntropyRows(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  spec: EntropyRows,
  activeKey: string | null,
  bounds: { width: number; height: number },
) {
  const u = (n: number) => n * tokens.scale;
  const first = spec.top + u(TITLE);
  const middle = bounds.width / 2;
  const small = { bounds, font: tokens.fontHudSmall } as const;
  drawLabel(ctx, spec.title, middle, spec.top + u(6), {
    ...small, color: tokens.textLabel, align: "center", direction: "inherit",
  });
  for (const column of spec.columns) {
    const zero = (column.left + column.right) / 2;
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(zero, first + u(12));
    ctx.lineTo(zero, first + u(3 * ROW) - u(2));
    ctx.stroke();
  }
  spec.rows.forEach((row, i) => {
    const y = first + i * u(ROW);
    const on = activeKey === row.key;
    drawLabel(ctx, row.label, middle, y + u(6), {
      ...small, color: on ? tokens.textBright : tokens.textDim, align: "center", direction: "inherit",
    });
    spec.columns.forEach((column, c) => {
      const value = column.values[i];
      const half = (column.right - column.left) / 2;
      const zero = column.left + half;
      ctx.fillStyle = hexToRgba(tokens.textLabel, on ? 0.2 : 0.09);
      ctx.fillRect(column.left, y + u(14), half * 2, u(9));
      const outer = c === 0 ? column.left : column.right;
      const align = c === 0 ? "left" : "right";
      if (value === null) {
        drawLabel(ctx, "…", outer, y + u(6), { ...small, color: tokens.textLabel, align, margin: 0 });
        return;
      }
      const length = Math.max(-half, Math.min(half, (value / spec.max) * half));
      ctx.fillStyle = row.color;
      ctx.fillRect(Math.min(zero, zero + length), y + u(14), Math.abs(length), u(9));
      ctx.fillRect(zero - u(1), y + u(12), u(2), u(13));
      drawLabel(ctx, signed(value), outer, y + u(6), { ...small, color: tokens.textBright, align, margin: 0 });
    });
  });
}
