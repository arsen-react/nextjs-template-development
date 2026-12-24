// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { refreshToken } from "./refresh-token";

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.runAllTimers();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  fetchMock.mockReset();
});

it("shares one refresh between requests with the same token", async () => {
  fetchMock.mockResolvedValue(Response.json({ token: "new" }));

  const results = await Promise.all([refreshToken("old"), refreshToken("old")]);

  expect(results).toEqual([
    { newToken: "new", rejected: false },
    { newToken: "new", rejected: false },
  ]);
  expect(fetchMock).toHaveBeenCalledOnce();
});

it("reports a token that the API rejects", async () => {
  fetchMock.mockResolvedValue(new Response(null, { status: 401 }));

  expect(await refreshToken("old")).toEqual({ rejected: true });
});

it("keeps the token when the API cannot be reached", async () => {
  fetchMock.mockRejectedValue(new TypeError("fetch failed"));

  expect(await refreshToken("old")).toEqual({ rejected: false });
});
