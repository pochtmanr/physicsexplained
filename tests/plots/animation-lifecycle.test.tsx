import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render } from "@testing-library/react";
import { useRef } from "react";
import { useAnimationFrame, type FrameCallback } from "@/lib/animation/use-animation-frame";

function Harness({ onFrame, paused = false }: { onFrame: FrameCallback; paused?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useAnimationFrame({ elementRef: ref, onFrame, paused });
  return <div ref={ref} />;
}
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe("animation resource lifecycle", () => {
  it("cancels immediately when offscreen, paused or hidden, then resumes without a time jump", () => {
    vi.useFakeTimers({ toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance"] });
    let notify: IntersectionObserverCallback = () => {};
    const disconnect = vi.fn();
    vi.stubGlobal("IntersectionObserver", class { constructor(cb: IntersectionObserverCallback) { notify = cb; } observe() {} disconnect = disconnect; });
    let hidden = false;
    vi.spyOn(document, "hidden", "get").mockImplementation(() => hidden);
    const draw = vi.fn();
    const view = render(<Harness onFrame={draw} />);
    const visible = (isIntersecting: boolean) => act(() => notify([{ isIntersecting } as IntersectionObserverEntry], {} as IntersectionObserver));
    visible(true);
    act(() => vi.advanceTimersByTime(48));
    expect(draw).toHaveBeenCalled();
    visible(false);
    expect(vi.getTimerCount()).toBe(0);
    const previous = draw.mock.calls.at(-1)![0] as number;
    act(() => vi.advanceTimersByTime(60_000));
    visible(true);
    act(() => vi.advanceTimersByTime(16));
    expect(draw.mock.calls.at(-1)![0]).toBe(previous);
    expect(draw.mock.calls.at(-1)![1]).toBe(0);
    view.rerender(<Harness onFrame={draw} paused />);
    expect(vi.getTimerCount()).toBe(0);
    view.rerender(<Harness onFrame={draw} />);
    hidden = true;
    act(() => document.dispatchEvent(new Event("visibilitychange")));
    expect(vi.getTimerCount()).toBe(0);
    hidden = false;
    act(() => document.dispatchEvent(new Event("visibilitychange")));
    expect(vi.getTimerCount()).toBe(1);
    view.unmount();
    expect(vi.getTimerCount()).toBe(0);
    expect(disconnect).toHaveBeenCalledOnce();
  });
});
