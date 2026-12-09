import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const mockGetCachedContributions = vi.fn();
vi.mock(
  "@/registry/components/github-contributions/lib/get-cached-contributions",
  () => ({
    getCachedContributions: (...args: unknown[]) =>
      mockGetCachedContributions(...args),
  }),
);

import { getGitHubContributions } from "./github-contributions";

describe("getGitHubContributions", () => {
  it("returns an empty array when the cached fetch rejects", async () => {
    mockGetCachedContributions.mockRejectedValueOnce(new Error("API timeout"));
    await expect(getGitHubContributions()).resolves.toEqual([]);
  });
});
