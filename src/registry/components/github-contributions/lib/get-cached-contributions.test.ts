import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/cache", () => ({
  unstable_cache: (fn: (...args: unknown[]) => unknown) => fn,
}));

describe("getCachedContributions", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("fetches contributions from the API", async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        contributions: [{ date: "2026-01-01", count: 2, level: 1 }],
      }),
    });
    vi.stubGlobal("fetch", mockFetch);

    const { getCachedContributions } =
      await import("./get-cached-contributions");

    const result = await getCachedContributions("octocat");

    expect(mockFetch).toHaveBeenCalledWith(
      "https://github-contributions-api.jogruber.de/v4/octocat?y=last",
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
    expect(result).toEqual([{ date: "2026-01-01", count: 2, level: 1 }]);
  });

  it("throws when fetch rejects so failures are not cached", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("Network error")),
    );

    const { getCachedContributions } =
      await import("./get-cached-contributions");

    await expect(getCachedContributions("octocat")).rejects.toThrow(
      "Network error",
    );
  });

  it("throws when response is not ok so failures are not cached", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
      }),
    );

    const { getCachedContributions } =
      await import("./get-cached-contributions");

    await expect(getCachedContributions("octocat")).rejects.toThrow("503");
  });
});
