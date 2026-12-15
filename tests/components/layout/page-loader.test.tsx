import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { PageLoader } from "@/components/layout/page-loader";

afterEach(cleanup);

describe("PageLoader", () => {
  it("announces itself and draws the orb", () => {
    const { container } = render(<PageLoader label="Loading" srLabel="Loading the page" />);
    expect(screen.getByRole("status").textContent).toContain("Loading the page");
    expect(container.querySelector("canvas")).not.toBeNull();
  });

  it("tints each orb with its own filter", () => {
    const { container } = render(
      <>
        <PageLoader label="Loading" />
        <PageLoader label="Loading" />
      </>,
    );
    const ids = [...container.querySelectorAll("filter")].map((f) => f.id);
    expect(new Set(ids).size).toBe(2);
    const canvases = [...container.querySelectorAll("canvas")];
    canvases.forEach((c, i) => expect(c.style.filter).toContain(`#${ids[i]}`));
  });
});
