import type { McpUiHostContext } from "@modelcontextprotocol/ext-apps";

/** Host dimensions are CSS pixels. Flexible views grow; constrained views scroll locally. */
export function applyHostLayout(root: HTMLElement, context: Partial<McpUiHostContext>): void {
  const dimensions = context.containerDimensions;
  const px = (value: unknown) => typeof value === "number" && Number.isFinite(value) && value >= 0 ? `${value}px` : "";
  if (dimensions !== undefined) {
    root.style.width = px("width" in dimensions ? dimensions.width : undefined);
    root.style.maxWidth = px("maxWidth" in dimensions ? dimensions.maxWidth : undefined) || "100%";
    root.style.height = px("height" in dimensions ? dimensions.height : undefined);
    root.style.maxHeight = px("maxHeight" in dimensions ? dimensions.maxHeight : undefined);
  }
  if (context.safeAreaInsets) {
    for (const edge of ["top", "right", "bottom", "left"] as const) {
      root.style.setProperty(`--safe-${edge}`, px(context.safeAreaInsets[edge]) || "0px");
    }
  }
}
