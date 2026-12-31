/** Layout shared by the figures of wave 7, term set 4. */

interface Rect {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/**
 * A square picture and a graph: side by side where there is room, otherwise
 * the picture above the graph. `u` scales a length with the figure.
 */
export function pictureAndPlot(width: number, height: number, u: (n: number) => number): { picture: Rect; plot: Rect } {
  const beside = width > u(520);
  const side = beside ? Math.min(height - u(40), width * 0.44) : Math.min(width - u(24), height * 0.46);
  const left = beside ? u(12) : (width - side) / 2;
  const top = u(26);
  const picture = { left, right: left + side, top, bottom: top + side };
  const plot = beside
    ? { left: picture.right + u(52), right: width - u(14), top: u(28), bottom: height - u(38) }
    : { left: u(42), right: width - u(14), top: picture.bottom + u(30), bottom: height - u(38) };
  return { picture, plot };
}

export const inRect = (r: Rect, x: number, y: number) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
