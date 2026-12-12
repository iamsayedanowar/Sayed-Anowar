import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({
  unstable_cache: (fn: (...args: unknown[]) => unknown) => fn,
}));

describe("wakatime-contributions", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.resetModules();
  });

  it("maps WakaTime bucketed seconds to levels 0-5", async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        data: {
          status: "ok",
          days: [
            { date: "2026-11-29", total: 0 },
            { date: "2026-11-30", total: 10800 },
            { date: "2026-12-01", total: 28800 },
            { date: "2026-12-02", total: 36000 },
            { date: "2026-12-03", total: 43200 },
            { date: "2026-12-04", total: 43201 },
          ],
        },
      }),
    });
    vi.stubGlobal("fetch", mockFetch);

    const { getWakaTimeContributions } =
      await import("./wakatime-contributions");
    const result = await getWakaTimeContributions();

    expect(result).toEqual([
      { date: "2026-11-29", count: 0, level: 0 },
      { date: "2026-11-30", count: 10800, level: 1 },
      { date: "2026-12-01", count: 28800, level: 2 },
      { date: "2026-12-02", count: 36000, level: 3 },
      { date: "2026-12-03", count: 43200, level: 4 },
      { date: "2026-12-04", count: 43201, level: 5 },
    ]);
  });

  it("throws from cached fetcher when status is pending_update", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          data: { status: "pending_update", days: [] },
        }),
      }),
    );

    const { getCachedWakaTimeContributions } =
      await import("./wakatime-contributions");

    await expect(getCachedWakaTimeContributions("test-id")).rejects.toThrow(
      "not ready",
    );
  });

  it("returns an empty array when the cached fetch fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("API timeout")));

    const { getWakaTimeContributions } =
      await import("./wakatime-contributions");

    await expect(getWakaTimeContributions()).resolves.toEqual([]);
  });

  it("fetches WakaTime all-time summary using WAKATIME_TOKEN", async () => {
    vi.stubEnv("WAKATIME_TOKEN", "waka_tok_test");
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        data: {
          text: "20 hrs 36 mins",
          total_seconds: 74161.658337,
          range: {
            start_date: "2026-12-03",
          },
        },
      }),
    });
    vi.stubGlobal("fetch", mockFetch);

    const { getWakaTimeAllTime } = await import("./wakatime-contributions");
    const result = await getWakaTimeAllTime();

    expect(mockFetch).toHaveBeenCalledWith(
      "https://wakatime.com/api/v1/users/current/all_time_since_today?api_key=waka_tok_test",
      expect.objectContaining({
        signal: expect.any(AbortSignal),
      }),
    );
    expect(result).toEqual({
      text: "20 hrs 36 mins",
      startDate: "2026-12-03",
    });

    vi.unstubAllEnvs();
  });

  it("returns null for all-time summary when API key is missing or fetch fails", async () => {
    vi.stubEnv("WAKATIME_TOKEN", "");

    const { getWakaTimeAllTime } = await import("./wakatime-contributions");
    await expect(getWakaTimeAllTime()).resolves.toBeNull();

    vi.stubEnv("WAKATIME_TOKEN", "waka_tok_test");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("API timeout")));

    await expect(getWakaTimeAllTime()).resolves.toBeNull();

    vi.unstubAllEnvs();
  });

  it("throws from cached all-time fetcher when response is incomplete", async () => {
    vi.stubEnv("WAKATIME_TOKEN", "waka_tok_test");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          data: { text: "", range: {} },
        }),
      }),
    );

    const { getCachedWakaTimeAllTime } =
      await import("./wakatime-contributions");

    await expect(getCachedWakaTimeAllTime()).rejects.toThrow("not ready");

    vi.unstubAllEnvs();
  });
});
