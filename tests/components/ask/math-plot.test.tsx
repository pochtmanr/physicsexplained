import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { MathPlot } from "@/components/ask/math-plot";

const mocks = vi.hoisted(() => ({
  create: vi.fn(), freeBoard: vi.fn(), setBoundingBox: vi.fn(), initBoard: vi.fn(),
}));
vi.mock("jsxgraph", () => ({ default: { JSXGraph: { initBoard: mocks.initBoard, freeBoard: mocks.freeBoard } } }));
vi.mock("@/components/layout/scene-card", () => ({ SceneCard: ({ children }: { children: ReactNode }) => <section>{children}</section> }));
vi.mock("@/lib/hooks/use-theme-colors", () => ({ useThemeColors: () => ({ cyan: "teal", fg2: "grey", fgLabel: "black", magenta: "purple", fg1: "black" }) }));
vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

const args = { kind: "function" as const, expr: "sqrt(x)", variable: "x" as const, domain: [-1, 1] as [number, number] };
afterEach(() => { cleanup(); vi.clearAllMocks(); });

function board() {
  const instance = { create: mocks.create, setBoundingBox: mocks.setBoundingBox };
  mocks.initBoard.mockReturnValue(instance);
  return instance;
}

describe("tutor plot lifecycle", () => {
  it("keeps tiny physical values visible instead of flattening them into a unit-sized range", async () => {
    board();
    render(<MathPlot args={{ ...args, expr: "1e-12*x" }} />);
    await screen.findByText("reset");
    const bounds = mocks.initBoard.mock.calls[0][1].boundingbox as number[];
    expect(bounds[1]).toBeGreaterThan(1e-12);
    expect(bounds[1]).toBeLessThan(1e-9);
    expect(bounds[3]).toBeLessThan(-1e-12);
  });

  it("shows a controlled empty-domain error before initializing a board", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<MathPlot args={{ ...args, expr: "sqrt(-abs(x)-1)" }} />);
    expect(await screen.findByRole("alert")).toHaveTextContent("error");
    expect(mocks.initBoard).not.toHaveBeenCalled();
    log.mockRestore();
  });
  it("frees the board on parameter change and unmount", async () => {
    const instance = board();
    const mounted = render(<MathPlot args={args} />);
    await screen.findByText("reset");
    const expression = mocks.create.mock.calls[0][1][0] as (x: number) => number;
    expect(expression(-1)).toBeNaN();
    expect(expression(1)).toBe(1);
    mounted.rerender(<MathPlot args={{ ...args, expr: "x^2" }} />);
    await waitFor(() => expect(mocks.initBoard).toHaveBeenCalledTimes(2));
    expect(mocks.freeBoard).toHaveBeenCalledWith(instance);
    mounted.unmount();
    expect(mocks.freeBoard).toHaveBeenCalledTimes(2);
  });

  it("cleans up a partially created board when drawing fails", async () => {
    const instance = board();
    mocks.create.mockImplementationOnce(() => { throw new Error("draw failed"); });
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<MathPlot args={args} />);
    expect(await screen.findByRole("alert")).toHaveTextContent("error");
    expect(mocks.freeBoard).toHaveBeenCalledWith(instance);
    log.mockRestore();
  });

  it("shows a controlled error for malformed arguments without initializing a board", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<MathPlot args={{ kind: "function" }} />);
    expect(await screen.findByRole("alert")).toHaveTextContent("error");
    expect(mocks.initBoard).not.toHaveBeenCalled();
    log.mockRestore();
  });

  it("preserves equal scales for a parametric circle", async () => {
    board();
    render(<MathPlot args={{ kind: "parametric", x: "cos(t)", y: "sin(t)", variable: "t", domain: [0, 2 * Math.PI] }} />);
    await screen.findByText("reset");
    expect(mocks.initBoard.mock.calls[0][1].keepAspectRatio).toBe(true);
    expect(mocks.initBoard.mock.calls[0][1].zoom.wheel).toBe(false);
  });
});
