import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import dashboard from "@/messages/en/dashboard.json";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
  useParams: () => ({ locale: "en" }),
}));
vi.mock("thinking-orbs", () => ({ ThinkingOrb: () => <i data-testid="orb" /> }));
vi.mock("@/components/account/upgrade-modal", () => ({ UpgradeModal: () => null }));

import { ChatScreen } from "@/components/ask/chat-screen";
import { MessageBubble } from "@/components/ask/message-bubble";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function open() {
  render(
    <NextIntlClientProvider locale="en" messages={{ dashboard }}>
      <ChatScreen conversationId={null} variant="landing" />
    </NextIntlClientProvider>,
  );
  return screen.getByRole("textbox") as HTMLTextAreaElement;
}

describe("Ask suggestions", () => {
  it("fill the message box, replace what is there, and send nothing", () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    const box = open();
    fireEvent.change(box, { target: { value: "half a thought" } });

    fireEvent.click(screen.getByText("What is isochronism?"));
    expect(box.value).toBe("What is isochronism?");
    fireEvent.click(screen.getByText("Why do planets move in ellipses?"));
    expect(box.value).toBe("Why do planets move in ellipses?");

    expect(document.activeElement).toBe(box);
    expect(box.selectionStart).toBe(box.value.length);
    expect(fetch).not.toHaveBeenCalled();
  });
});

describe("Ask loading", () => {
  const encoder = new TextEncoder();
  const sse = (name: string, data: unknown) => encoder.encode(`event: ${name}\ndata: ${JSON.stringify(data)}\n\n`);

  it("is one line whose words follow the request, until the first text", async () => {
    let stream!: ReadableStreamDefaultController<Uint8Array>;
    vi.stubGlobal("fetch", vi.fn(async () => new Response(new ReadableStream({ start: (c) => void (stream = c) }))));
    const box = open();
    fireEvent.change(box, { target: { value: "Show me a pendulum" } });
    fireEvent.keyDown(box, { key: "Enter" });

    expect((await screen.findByRole("status")).textContent).toBe("Thinking");
    stream.enqueue(sse("tool-start", { id: "1", name: "searchScenes" }));
    await screen.findByText("Looking for a figure");
    stream.enqueue(sse("tool-end", { id: "1", ok: true }));
    await screen.findByText("Writing the answer");
    expect(screen.getAllByRole("status")).toHaveLength(1);
    expect(screen.queryByText("1 step")).toBeNull();

    stream.enqueue(sse("text", { delta: "It swings." }));
    await screen.findByText("It swings.");
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.getByText("1 step").getAttribute("aria-expanded")).toBe("false");

    stream.enqueue(sse("tool-start", { id: "2", name: "plotFunction" }));
    await screen.findByText("Drawing the plot");
  });
});

describe("MessageBubble", () => {
  it("draws bold, lists and formulas", () => {
    const { container } = render(
      <MessageBubble role="assistant" locale="en" text={"**Mass** is \\(m\\).\n\n- one\n\n\\[E = mc^2\\]"} />,
    );
    expect(container.querySelector("strong")?.textContent).toBe("Mass");
    expect(container.querySelectorAll(".katex")).toHaveLength(2);
    expect(container.querySelectorAll(".katex-display")).toHaveLength(1);
    expect(container.textContent).not.toMatch(/\*\*|\\\(/);
  });
});
