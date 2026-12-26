import { describe, it, expect, vi } from "vitest";
import { render, waitFor } from "@testing-library/react";

vi.mock("@/i18n/navigation", () => ({
  Link: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

// The copy button's labels: the key stands in for the text.
vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));

import { EquationGrid } from "@/components/equations/equation-grid";

const items = [{ slug: "newtons-second-law", name: "Newton's second law", blurb: "", latex: "F = ma" }];

describe("equation list, in the browser", () => {
  it("keeps the formula markup the server sent, untouched", () => {
    const host = document.createElement("div");
    host.innerHTML =
      '<div id="equation-formula-newtons-second-law"><span class="katex" data-from="server">F = ma</span></div>';
    document.body.appendChild(host);
    const view = render(<EquationGrid items={items} />);
    expect(view.container.querySelector("[data-from=server]")).not.toBeNull();
    view.unmount();
    host.remove();
  });

  it("draws the formula itself when there is no server markup", async () => {
    const view = render(<EquationGrid items={items} />);
    await waitFor(() => expect(view.container.querySelector(".katex")).not.toBeNull());
    expect(view.container.querySelector("a")?.getAttribute("href")).toBe("/equations/newtons-second-law");
  });
});
