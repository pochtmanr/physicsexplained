"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode, type RefObject } from "react";
import { Button } from "@/components/ui/button";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneStage,
  syncCanvas,
  useSceneSize,
  useSceneTokens,
  type SceneTokens,
} from "@/components/physics/_shared";
import { LinkedRow, type PlotPen } from "@/components/physics/term-plot-kit";

/** Shared by the figures for electric field, field line, dipole, charge density and flux. */

export interface TermFigure {
  containerRef: RefObject<HTMLDivElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  tokens: SceneTokens;
  width: number;
  height: number;
  /** Pixels at the size of the full view. */
  u: (n: number) => number;
}

export function useTermFigure(size: { ratio: number; maxHeight: number; minHeight: number }): TermFigure {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ...size, initialWidth: 640, fullView: "fill" });
  return { containerRef, canvasRef, tokens, width, height, u: (n) => n * tokens.scale };
}

/** Clears the canvas and hands over a pen, or null while there is no canvas. */
export function openCanvas({ canvasRef, tokens, width, height }: TermFigure): PlotPen | null {
  const canvas = canvasRef.current;
  const ctx = canvas ? syncCanvas(canvas, width, height) : null;
  return ctx ? { ctx, tokens, bounds: { width, height } } : null;
}

/** Repaints a static figure after every render. */
export function useDrawing(figure: TermFigure, draw: (pen: PlotPen) => void) {
  useEffect(() => {
    const pen = openCanvas(figure);
    if (pen) draw(pen);
  });
}

/** The cards of a figure. With `onPoint`, tapping or dragging on the drawing reports the place. */
export function TermFigureCards({
  figure,
  aria,
  panel,
  onPoint,
  children,
}: {
  figure: TermFigure;
  aria: string;
  panel: ReactNode;
  onPoint?: (x: number, y: number) => void;
  children: ReactNode;
}) {
  const dragging = useRef(false);
  const report = (ev: PointerEvent<HTMLCanvasElement>) => {
    const box = ev.currentTarget.getBoundingClientRect();
    onPoint?.(ev.clientX - box.left, ev.clientY - box.top);
  };
  const handlers = onPoint
    ? {
        onPointerDown: (ev: PointerEvent<HTMLCanvasElement>) => {
          dragging.current = true;
          ev.currentTarget.setPointerCapture(ev.pointerId);
          report(ev);
        },
        onPointerMove: (ev: PointerEvent<HTMLCanvasElement>) => {
          if (dragging.current) report(ev);
        },
        onPointerUp: () => {
          dragging.current = false;
        },
        onPointerCancel: () => {
          dragging.current = false;
        },
      }
    : {};
  return (
    <div ref={figure.containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width: figure.width }}>
        <SceneStage>
          <canvas
            ref={figure.canvasRef}
            role="img"
            aria-label={aria}
            className={onPoint ? `${SCENE_CANVAS_CLASS} cursor-crosshair` : SCENE_CANVAS_CLASS}
            style={{ width: figure.width, height: figure.height, ...(onPoint ? { touchAction: "pan-y" } : {}) }}
            {...handlers}
          />
        </SceneStage>
        <ScenePanel>{panel}</ScenePanel>
        <SceneControlGroup>{children}</SceneControlGroup>
      </div>
    </div>
  );
}

/** A row of buttons, one of them chosen. */
export function Choices<T extends string | number>({
  guideKey,
  label,
  options,
  value,
  onChange,
}: {
  guideKey: string;
  label?: string;
  options: readonly { value: T; label: string }[];
  value: T | null;
  onChange: (value: T) => void;
}) {
  return (
    <LinkedRow guideKey={guideKey} label={label}>
      {options.map((o) => (
        <Button key={o.value} active={o.value === value} aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </Button>
      ))}
    </LinkedRow>
  );
}

/** A small line of help under the controls. */
export function Hint({ children }: { children: ReactNode }) {
  return <p className="m-0 text-[length:var(--figure-fs-11,11px)] text-[var(--color-fg-2)]">{children}</p>;
}

/** Strokes a polyline given in canvas px. */
export function strokePath(ctx: CanvasRenderingContext2D, points: readonly { x: number; y: number }[]) {
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();
}

export const toRad = (deg: number): number => (deg * Math.PI) / 180;
