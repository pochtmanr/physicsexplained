"use client";

import { useRef, type PointerEvent, type ReactNode, type RefObject } from "react";
import { SCENE_CANVAS_CLASS, SceneControlGroup, ScenePanel, SceneStage } from "@/components/physics/_shared";
import { twoParts, type Box } from "@/components/physics/dictionary-motion/picture-and-graph";

/** Shared by the figures for the Gaussian surface, gradient, line integral, divergence and Laplace's equation. */

/** Room for a drawing and its graph; one above the other on a phone. */
export const CALCULUS_SIZE = { ratio: 0.8, maxHeight: 520, minHeight: 430, initialWidth: 640, fullView: "fill" } as const;

/** Drawing and graph, with space under the graph for the name of its axis. */
export function drawingAndGraph(width: number, height: number, scale: number, share = 0.54): { picture: Box; graph: Box } {
  const { picture, graph } = twoParts(width, height, scale, share);
  return { picture, graph: { ...graph, bottom: graph.bottom - 10 * scale } };
}

/** Clips the drawing to its part of the canvas while `paint` runs. */
export function inside(ctx: CanvasRenderingContext2D, box: Box, paint: () => void): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(box.left, box.top, box.right - box.left, box.bottom - box.top);
  ctx.clip();
  paint();
  ctx.restore();
}

export const within = (b: Box, x: number, y: number): boolean => x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;

/** The cards of a figure, with an optional handler for tapping or dragging on the canvas. */
export function CalculusFigure({
  containerRef,
  canvasRef,
  width,
  height,
  aria,
  hint,
  onPoint,
  panel,
  children,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  width: number;
  height: number;
  aria: string;
  hint?: string;
  onPoint?: (x: number, y: number) => void;
  panel: ReactNode;
  children: ReactNode;
}) {
  const dragging = useRef(false);
  const report = (ev: PointerEvent<HTMLCanvasElement>) => {
    const rect = ev.currentTarget.getBoundingClientRect();
    onPoint?.(ev.clientX - rect.left, ev.clientY - rect.top);
  };
  const stop = () => {
    dragging.current = false;
  };
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={aria}
            className={onPoint ? `${SCENE_CANVAS_CLASS} cursor-crosshair` : SCENE_CANVAS_CLASS}
            style={{ width, height, touchAction: onPoint ? "pan-y" : undefined }}
            onPointerDown={(ev) => {
              if (!onPoint) return;
              dragging.current = true;
              ev.currentTarget.setPointerCapture(ev.pointerId);
              report(ev);
            }}
            onPointerMove={(ev) => dragging.current && report(ev)}
            onPointerUp={stop}
            onPointerCancel={stop}
          />
        </SceneStage>
        <ScenePanel>{panel}</ScenePanel>
        <SceneControlGroup>
          {children}
          {hint ? <p className="m-0 text-[length:var(--figure-fs-11,11px)] text-[var(--color-fg-2)]">{hint}</p> : null}
        </SceneControlGroup>
      </div>
    </div>
  );
}
