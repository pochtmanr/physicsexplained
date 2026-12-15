import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TopicHeader } from "@/components/layout/topic-header";

// The bookmark needs the router and messages; it has its own tests.
vi.mock("@/components/saved/save-button", () => ({ SaveButton: () => null }));
// So does the Present menu.
vi.mock("@/components/export/export-menu", () => ({ ExportMenu: () => null }));

afterEach(cleanup);

describe("TopicHeader", () => {
  it("keeps the plain card when there is no picture", () => {
    const { container } = render(<TopicHeader eyebrow="§ 01" title="The pendulum" subtitle="Swing" />);
    const header = container.querySelector("header")!;
    expect(header.className).toContain("md:px-8 md:py-14");
    expect(screen.getByRole("heading").className).toBe(
      "max-w-[24ch] uppercase leading-[1.06] tracking-tight text-[var(--color-fg-0)] break-words text-4xl md:text-6xl xl:text-7xl",
    );
  });

  it("puts the picture in the same card, after the title in reading order", () => {
    const { container } = render(
      <TopicHeader eyebrow="§" title="Galileo Galilei" media={<img alt="Portrait" src="/x.webp" />} />,
    );
    const header = container.querySelector("header")!;
    const image = screen.getByAltText("Portrait");
    expect(header.contains(image)).toBe(true);
    expect(
      screen.getByRole("heading").compareDocumentPosition(image) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("steps long names down a size beside a picture", () => {
    render(<TopicHeader eyebrow="§" title="Gabrielle Émilie Le Tonnelier de Breteuil" media={<i />} />);
    expect(screen.getByRole("heading").className).toContain("xl:text-5xl");
  });
});
