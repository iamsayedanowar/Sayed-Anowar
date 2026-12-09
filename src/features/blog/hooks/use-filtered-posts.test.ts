import { describe, expect, it } from "vitest";

import type { DocSummary } from "@/features/doc/types/document";

import { searchPosts } from "./use-filtered-posts";

const posts: DocSummary[] = [
  {
    slug: "web-perf",
    metadata: {
      title: "Modern Web Performance",
      description: "Core Web Vitals guide",
      createdAt: "2026-01-01",
      updatedAt: "2026-01-01",
    },
  },
  {
    slug: "privacy",
    metadata: {
      title: "Privacy First Apps",
      description: "Security without tracking",
      createdAt: "2026-01-02",
      updatedAt: "2026-01-02",
    },
  },
];

describe("searchPosts", () => {
  it("matches across case and spaces in title and description", () => {
    expect(searchPosts(posts, "")).toEqual(posts);
    expect(searchPosts(posts, "webperf").map((p) => p.slug)).toEqual([
      "web-perf",
    ]);
    expect(searchPosts(posts, "without tracking").map((p) => p.slug)).toEqual([
      "privacy",
    ]);
  });
});
