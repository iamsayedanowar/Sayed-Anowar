import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { TextSwap } from "./text-swap";

describe("TextSwap", () => {
  it("renders nothing when children are empty", () => {
    expect(renderToStaticMarkup(<TextSwap>{[]}</TextSwap>)).toBe("");
  });

  it("renders the first item when children are provided", () => {
    const html = renderToStaticMarkup(
      <TextSwap>{["First tagline", "Second tagline"]}</TextSwap>,
    );
    expect(html).toContain("First tagline");
  });
});
