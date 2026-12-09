import { describe, expect, it } from "vitest";

import type { UnistTree } from "@/types/unist";

import { rehypeNpmCommand } from "./rehype-npm-command";

function makePreTree(command: string): UnistTree {
  return {
    type: "root",
    children: [
      {
        type: "element",
        tagName: "pre",
        properties: { __rawString__: command },
        children: [],
      },
    ],
  };
}

describe("rehypeNpmCommand", () => {
  it("rewrites all occurrences in multi-line npm run and npx commands", () => {
    const runTree = makePreTree("npm run lint\nnpm run test");
    rehypeNpmCommand()(runTree);
    expect(runTree.children[0].properties?.__pnpm__).toBe(
      "pnpm lint\npnpm test",
    );
    expect(runTree.children[0].properties?.__yarn__).toBe(
      "yarn lint\nyarn test",
    );
    expect(runTree.children[0].properties?.__bun__).toBe("bun lint\nbun test");

    const npxTree = makePreTree("npx shadcn init\nnpx shadcn add button");
    rehypeNpmCommand()(npxTree);
    expect(npxTree.children[0].properties?.__pnpm__).toBe(
      "pnpm dlx shadcn init\npnpm dlx shadcn add button",
    );
    expect(npxTree.children[0].properties?.__bun__).toBe(
      "bunx --bun shadcn init\nbunx --bun shadcn add button",
    );

    const hyphenTree = makePreTree("npx my-npx-tool");
    rehypeNpmCommand()(hyphenTree);
    expect(hyphenTree.children[0].properties?.__pnpm__).toBe(
      "pnpm dlx my-npx-tool",
    );
  });
});
