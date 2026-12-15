export { SpacetimeDiagramCanvas } from "./SpacetimeDiagramCanvas";
export type { SpacetimeDiagramProps } from "./SpacetimeDiagramCanvas";
export { ManifoldCanvas } from "./ManifoldCanvas";
export type {
  ManifoldCanvasProps,
  ManifoldEmbedding,
  ManifoldChartPoint,
  TangentArrow,
  ParallelTransportPath,
} from "./ManifoldCanvas";
export * from "./scene-tokens";
export { useScenePlayback, LOOP_HOLD_SECONDS } from "./use-scene-playback";
export type {
  PlaybackStatus,
  ScenePlayback,
  SceneSimulation,
  UseScenePlaybackOptions,
} from "./use-scene-playback";
export { SceneControls } from "./scene-controls";
export type { SceneControlsProps } from "./scene-controls";
export { SceneSlider, SceneControlGroup } from "./scene-slider";
export type { SceneSliderProps } from "./scene-slider";
export { SceneReadout } from "./scene-readout";
export type { SceneReadoutItem } from "./scene-readout";
export { SceneRange, rangeFraction } from "./scene-range";
export type { SceneRangeProps } from "./scene-range";
export { SceneStage, ScenePanel } from "./scene-stage";
export { FigureLinkProvider, useFigureLink, useFigureLinkTarget } from "./figure-link";
export type { FigureLink, FigureLinkActive, FigureLinkSource } from "./figure-link";
export { useSceneHover } from "./use-scene-hover";
export type { SceneHover, ScenePointer } from "./use-scene-hover";
export { drawChargeGlyph } from "./draw-charge";
export { drawContour, mixHex } from "./draw-contour";
