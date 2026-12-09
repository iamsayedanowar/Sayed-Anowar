import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { getBuildInfo } from "./build-info";

describe("build-info", () => {
  const originalVercelEnv = process.env.VERCEL_ENV;
  const originalCommitSha = process.env.VERCEL_GIT_COMMIT_SHA;

  beforeEach(() => {
    delete process.env.VERCEL_ENV;
    delete process.env.VERCEL_GIT_COMMIT_SHA;
  });

  afterEach(() => {
    process.env.VERCEL_ENV = originalVercelEnv;
    process.env.VERCEL_GIT_COMMIT_SHA = originalCommitSha;
  });

  it("defaults to development when VERCEL_ENV is not set", () => {
    const buildInfo = getBuildInfo();
    expect(buildInfo.environment).toBe("development");
    expect(buildInfo.commitUrl).toBeNull();
  });

  it("builds a repository commit URL in production", () => {
    process.env.VERCEL_ENV = "production";
    process.env.VERCEL_GIT_COMMIT_SHA = "abcdef1234567";

    const buildInfo = getBuildInfo();
    expect(buildInfo.environment).toBe("production");
    expect(buildInfo.commitShortSha).toBe("abcdef1");
    expect(buildInfo.commitUrl).toBe(
      "https://github.com/iamsayedanowar/Sayed-Anowar/commit/abcdef1234567",
    );
  });
});
