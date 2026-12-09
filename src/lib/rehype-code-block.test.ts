import { compileMDX } from "next-mdx-remote/rsc";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import type { UnistTree } from "@/types/unist";

import {
  rehypeCodeRawString,
  rehypeHighlightCode,
  rehypeHighlightCodeRawString,
} from "./rehype-code-block";
import { rehypeNpmCommand } from "./rehype-npm-command";

describe("rehypeCodeRawString", () => {
  it("handles empty code elements without throwing", () => {
    const tree: UnistTree = {
      type: "root",
      children: [
        {
          type: "element",
          tagName: "pre",
          children: [{ type: "element", tagName: "code", children: [] }],
        },
      ],
    };

    expect(() => rehypeCodeRawString()(tree)).not.toThrow();
    expect(tree.children[0].__rawString__).toBeUndefined();
  });

  it("preserves rawString and npm commands across the rehype-pretty-code pipeline", async () => {
    const capturedPreProps: Array<Record<string, unknown>> = [];

    const { content } = await compileMDX({
      source: [
        "```ts",
        "const x = 1;",
        "```",
        "",
        "```bash",
        "npm install zod",
        "```",
      ].join("\n"),
      components: {
        pre: (props: Record<string, unknown>) => {
          capturedPreProps.push(props);
          return null;
        },
      },
      options: {
        mdxOptions: {
          rehypePlugins: [
            rehypeCodeRawString,
            rehypeHighlightCode,
            rehypeHighlightCodeRawString,
            rehypeNpmCommand,
          ],
        },
      },
    });

    renderToStaticMarkup(content);

    expect(capturedPreProps).toHaveLength(2);
    expect(capturedPreProps[0].__rawString__).toBe("const x = 1;\n");
    expect(capturedPreProps[1].__rawString__).toBe("npm install zod\n");
    expect(capturedPreProps[1].__pnpm__).toBe("pnpm add zod\n");
  });
});
