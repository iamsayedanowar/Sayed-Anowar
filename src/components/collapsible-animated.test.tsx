import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import {
  Collapsible,
  CollapsibleChevronsUpDownIcon,
} from "./collapsible-animated";
import { ChevronsUpDownIcon } from "@/registry/components/chevrons-up-down-icon";

describe("CollapsibleChevronsUpDownIcon & ChevronsUpDownIcon", () => {
  it("renders unexpanded icon paths when open is false or defaultOpen is false", () => {
    const html = renderToStaticMarkup(
      <Collapsible defaultOpen={false}>
        <CollapsibleChevronsUpDownIcon />
      </Collapsible>,
    );

    // Normal / Unexpanded: Upper points up (^), Lower points down (v)
    expect(html).toContain('d="M7 9L12 4L17 9"');
    expect(html).toContain('d="M7 15L12 20L17 15"');
  });

  it("renders expanded icon paths when defaultOpen is true", () => {
    const html = renderToStaticMarkup(
      <Collapsible defaultOpen={true}>
        <CollapsibleChevronsUpDownIcon />
      </Collapsible>,
    );

    // Animate / Expanded: Upper points down (v), Lower points up (^)
    expect(html).toContain('d="M7 4L12 9L17 4"');
    expect(html).toContain('d="M7 20L12 15L17 20"');
  });

  it("renders expanded icon paths on standalone ChevronsUpDownIcon when open is true", () => {
    const html = renderToStaticMarkup(<ChevronsUpDownIcon open={true} />);

    expect(html).toContain('d="M7 4L12 9L17 4"');
    expect(html).toContain('d="M7 20L12 15L17 20"');
  });

  it("renders unexpanded icon paths on standalone ChevronsUpDownIcon when open is false", () => {
    const html = renderToStaticMarkup(<ChevronsUpDownIcon open={false} />);

    expect(html).toContain('d="M7 9L12 4L17 9"');
    expect(html).toContain('d="M7 15L12 20L17 15"');
  });
});
