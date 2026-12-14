import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import dashboard from "@/messages/en/dashboard.json";

const refresh = vi.fn();
const updateUser = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));
vi.mock("@/lib/supabase-browser", () => ({ createClient: () => ({ auth: { updateUser } }) }));
// Its canvas needs observers that jsdom does not have.
vi.mock("@/components/sections/physics-ask-bg/node-graph", () => ({ NodeGraph: () => null }));

import { ProfileEditor } from "@/components/dashboard/profile-editor";

const onClose = vi.fn();
const onSaved = vi.fn();

function open(ownAvatarUrl: string | null = null) {
  render(
    <NextIntlClientProvider locale="en" messages={{ dashboard }}>
      <ProfileEditor
        title="Welcome back, Ada"
        displayName="Ada Lovelace"
        ownAvatarUrl={ownAvatarUrl}
        initial={{ avatarId: "own", coverId: "light-trails" }}
        onClose={onClose}
        onSaved={onSaved}
      />
    </NextIntlClientProvider>,
  );
}

const radio = (name: string) => screen.getByRole("radio", { name }) as HTMLInputElement;

beforeEach(() => {
  vi.clearAllMocks();
  updateUser.mockResolvedValue({ error: null });
});
afterEach(cleanup);

describe("ProfileEditor", () => {
  it("starts on the current choice", () => {
    open();
    expect(radio("Your initial").checked).toBe(true);
    expect(radio("Light trails").checked).toBe(true);
  });

  it("offers the sign-in photo when there is one", () => {
    open("https://example.com/me.jpg");
    expect(radio("Your photo").checked).toBe(true);
  });

  it("saves both choices", async () => {
    open();
    fireEvent.click(radio("Nikola Tesla"));
    fireEvent.click(radio("Network"));
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(onSaved).toHaveBeenCalledWith({ avatarId: "nikola-tesla", coverId: "network" }));
    expect(updateUser).toHaveBeenCalledWith({
      data: { profile_avatar: "nikola-tesla", profile_cover: "network" },
    });
    expect(refresh).toHaveBeenCalled();
  });

  it("writes nothing on cancel", () => {
    open();
    fireEvent.click(radio("Temple"));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onClose).toHaveBeenCalled();
    expect(updateUser).not.toHaveBeenCalled();
  });

  it("stays open with the choice when saving fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    updateUser.mockResolvedValue({ error: new Error("offline") });
    open();
    fireEvent.click(radio("Temple"));
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByRole("alert")).toBeTruthy();
    expect(radio("Temple").checked).toBe(true);
    expect(onSaved).not.toHaveBeenCalled();
  });
});
