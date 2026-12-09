import { describe, expect, it } from "vitest";

import {
  findNeighbour,
  getAllDocs,
  getBlogPosts,
  getDocBySlug,
  parseFrontmatter,
} from "@/features/doc/data/documents";
import type { Doc } from "@/features/doc/types/document";

const docs = [{ slug: "a" }, { slug: "b" }, { slug: "c" }] as unknown as Doc[];

describe("findNeighbour", () => {
  it("returns previous and next for a middle item", () => {
    const result = findNeighbour(docs, "b");
    expect(result.previous?.slug).toBe("a");
    expect(result.next?.slug).toBe("c");
  });

  it("returns null previous and a next for the first item", () => {
    const result = findNeighbour(docs, "a");
    expect(result.previous).toBeNull();
    expect(result.next?.slug).toBe("b");
  });

  it("returns a previous and null next for the last item", () => {
    const result = findNeighbour(docs, "c");
    expect(result.previous?.slug).toBe("b");
    expect(result.next).toBeNull();
  });

  it("returns both null for a single-element list", () => {
    const single = [{ slug: "only" }] as unknown as Doc[];
    const result = findNeighbour(single, "only");
    expect(result.previous).toBeNull();
    expect(result.next).toBeNull();
  });

  it("returns both null when the slug is missing", () => {
    const result = findNeighbour(docs, "missing");
    expect(result.previous).toBeNull();
    expect(result.next).toBeNull();
  });
});

describe("document loaders", () => {
  it("loads blog posts with category derived from folder", () => {
    const allDocs = getAllDocs();
    const blogPosts = getBlogPosts();

    expect(blogPosts.length).toBeGreaterThan(0);
    expect(allDocs.length).toBeGreaterThanOrEqual(blogPosts.length);
    for (const post of blogPosts) {
      expect(post.metadata.category).toBe("blog");
      expect(post.metadata.title).toBeTruthy();
      expect(post.metadata.description).toBeTruthy();
      expect(Number.isNaN(new Date(post.metadata.createdAt).getTime())).toBe(
        false,
      );
      expect(Number.isNaN(new Date(post.metadata.updatedAt).getTime())).toBe(
        false,
      );
      expect(getDocBySlug(post.slug)?.slug).toBe(post.slug);
    }
  });

  it("rejects frontmatter with missing fields or invalid dates", () => {
    expect(() =>
      parseFrontmatter(
        `---\ntitle: "Test"\ndescription: "Desc"\ncreatedAt: not-a-date\nupdatedAt: 2026-11-29\n---\nBody`,
        "bad.mdx",
      ),
    ).toThrow(/bad\.mdx.*createdAt/);

    expect(() =>
      parseFrontmatter(
        `---\ntitle: "Test"\ncreatedAt: 2026-11-29\nupdatedAt: 2026-11-29\n---\nBody`,
        "missing-desc.mdx",
      ),
    ).toThrow(/missing-desc\.mdx.*description/);
  });
});
