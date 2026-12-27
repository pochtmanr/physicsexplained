import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { PENDING_RATING_KEY, _resetRatings, rate, useRatings } from "@/lib/playgrounds/ratings-client";

const session = vi.hoisted(() => ({ signedIn: false }));
vi.mock("@/lib/auth/session-cookie", () => ({ hasSessionCookie: () => session.signedIn }));

const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });
const LIST = { ratings: { "black-hole": { average: 4.5, count: 6 } }, mine: {} };

beforeEach(() => {
  _resetRatings();
  sessionStorage.clear();
  session.signedIn = false;
});

it("keeps a signed-out rating and saves it after sign-in", async () => {
  expect(await rate("black-hole", 4)).toBe("signed-out");
  expect(sessionStorage.getItem(PENDING_RATING_KEY)).toContain("black-hole");

  session.signedIn = true;
  const fetchMock = vi.fn(async (_url: string, init?: RequestInit) =>
    init?.method === "PUT" ? reply({ rating: { average: 4.4, count: 7 } }) : reply(LIST),
  );
  vi.stubGlobal("fetch", fetchMock);
  const { result } = renderHook(() => useRatings());
  await waitFor(() => expect(result.current.ratings["black-hole"].count).toBe(7));
  expect(result.current.mine).toEqual({ "black-hole": 4 });
  expect(sessionStorage.getItem(PENDING_RATING_KEY)).toBeNull();
});

it("puts the stars back when the server refuses", async () => {
  session.signedIn = true;
  vi.stubGlobal("fetch", vi.fn(async (_url: string, init?: RequestInit) => (init?.method === "PUT" ? reply({}, 500) : reply(LIST))));
  const { result } = renderHook(() => useRatings());
  await waitFor(() => expect(result.current.status).toBe("ready"));
  let outcome: string | undefined;
  await act(async () => {
    outcome = await rate("black-hole", 2);
  });
  expect(outcome).toBe("error");
  expect(result.current.mine).toEqual({});
});

it("turns ratings off when they cannot be read", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => reply({ error: "DB_ERR" }, 500)));
  const { result } = renderHook(() => useRatings());
  await waitFor(() => expect(result.current.status).toBe("off"));
});
