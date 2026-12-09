import { describe, expect, it } from "vitest";

import { computeTruncated } from "./middle-truncation";

// Fixed-width mock: 10px per character.
const measureMonospace = (text: string) => text.length * 10;

describe("computeTruncated", () => {
  it("returns original text when it fits within container width", () => {
    expect(
      computeTruncated(
        "hello.ts",
        undefined,
        undefined,
        80,
        "14px monospace",
        "...",
        measureMonospace,
      ),
    ).toBe("hello.ts");
  });

  it("truncates evenly without returning full string at zero width", () => {
    expect(
      computeTruncated(
        "abcdefghijklmnop",
        undefined,
        undefined,
        20,
        "14px monospace",
        "...",
        measureMonospace,
      ),
    ).toBe("...");
  });

  it("handles fixed end=0 without returning full string", () => {
    expect(
      computeTruncated(
        "abcdefghijklmnop",
        0,
        undefined,
        60,
        "14px monospace",
        "...",
        measureMonospace,
      ),
    ).toBe("abc...");
  });

  it("preserves fixed end characters when specified", () => {
    expect(
      computeTruncated(
        "very-long-filename.tsx",
        4,
        undefined,
        120,
        "14px monospace",
        "...",
        measureMonospace,
      ),
    ).toBe("very-....tsx");
  });
});
