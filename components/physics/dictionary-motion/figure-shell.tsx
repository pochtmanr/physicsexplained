"use client";

import type { ReactNode, RefObject } from "react";
import { SCENE_CANVAS_CLASS, SceneControlGroup, ScenePanel, SceneStage } from "@/components/physics/_shared";

/** The cards every figure of this folder has: drawing, numbers, parameters. */
export function FigureShell({
  containerRef,
  canvasRef,
  width,
  height,
  aria,
  panel,
  children,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  width: number;
  height: number;
  aria: string;
  /** Playback bar and readouts. */
  panel: ReactNode;
  /** Sliders and buttons. */
  children: ReactNode;
}) {
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={aria}
            className={SCENE_CANVAS_CLASS}
            style={{ width, height }}
          />
        </SceneStage>
        <ScenePanel>{panel}</ScenePanel>
        <SceneControlGroup>{children}</SceneControlGroup>
      </div>
    </div>
  );
}
