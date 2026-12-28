import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import { BlogDiscussion } from "@/components/blog/discussion";
import blog from "@/messages/en/blog.json";

function mount() {
  render(<NextIntlClientProvider locale="en" messages={{ blog }} timeZone="UTC">
    <BlogDiscussion post="post" slug="swing" locale="en" />
  </NextIntlClientProvider>);
}
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
it("retries a failed read, offers sign-in for guests and returns them to the article", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValueOnce(new Error()).mockResolvedValueOnce(Response.json({ signedIn: false, comments: [] })));
  mount();
  expect(screen.getByText(blog.comments.loading)).toBeTruthy();
  fireEvent.click(await screen.findByText(blog.comments.retry));
  expect(await screen.findByText("Be the first to comment")).toBeTruthy();
  expect(screen.getByText("Sign in to comment").getAttribute("href")).toBe("/sign-in?next=%2Fblog%2Fswing%23comments");
  expect(screen.queryByRole("textbox")).toBeNull();
});
it("renders plain text, keeps a failed draft, and shows a pending receipt without publishing", async () => {
  const item = { alias: "a1b2c3d4", body: "<b>hello</b>", createdAt: "2026-12-01T10:00:00Z" };
  vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce(Response.json({ signedIn: true, comments: [item] }))
    .mockRejectedValueOnce(new Error()).mockResolvedValueOnce(Response.json({ pending: true }, { status: 202 })));
  mount();
  expect(await screen.findByText(item.body)).toBeTruthy();
  expect(screen.queryByText(blog.comments.empty)).toBeNull();
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  fireEvent.change(field, { target: { value: "private draft" } });
  fireEvent.click(screen.getByText("Post comment"));
  expect(await screen.findByRole("alert")).toBeTruthy();
  expect(field.value).toBe("private draft");
  fireEvent.click(screen.getByText(blog.comments.retry));
  expect(await screen.findByText(blog.comments.pending)).toBeTruthy();
  expect(field.value).toBe("");
  expect(screen.queryByText("private draft")).toBeNull();
});
