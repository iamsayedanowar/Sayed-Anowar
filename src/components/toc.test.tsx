import type { TOCItemType } from "fumadocs-core/toc";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Observer } from "./toc";

const tocItems: TOCItemType[] = [
  { title: "Intro", url: "#intro", depth: 2 },
  { title: "Details", url: "#details", depth: 2 },
  { title: "Summary", url: "#summary", depth: 2 },
];

type ObserverWithCallback = {
  callback: (entries: IntersectionObserverEntry[]) => void;
};

describe("Observer", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("tracks active items and respects single-item mode", () => {
    const observer = new Observer();
    observer.setItems(tocItems);
    observer.setSingle(true);

    const internal = observer as unknown as ObserverWithCallback;
    internal.callback([
      {
        target: { id: "intro" },
        isIntersecting: true,
        rootBounds: null,
      } as unknown as IntersectionObserverEntry,
      {
        target: { id: "details" },
        isIntersecting: true,
        rootBounds: null,
      } as unknown as IntersectionObserverEntry,
    ]);

    expect(observer.items.map((item) => item.active)).toEqual([
      true,
      false,
      false,
    ]);
  });

  it("falls back to the heading closest to rootBounds.top when none intersect", () => {
    vi.stubGlobal("document", {
      getElementById: (id: string) => {
        const tops: Record<string, number> = {
          intro: -400,
          details: 12,
          summary: 500,
        };
        return {
          getBoundingClientRect: () => ({ top: tops[id] }),
        };
      },
    });

    const observer = new Observer();
    observer.setItems(tocItems);

    const internal = observer as unknown as ObserverWithCallback;
    internal.callback([
      {
        target: { id: "intro" },
        isIntersecting: false,
        rootBounds: { top: 0 },
      } as unknown as IntersectionObserverEntry,
    ]);

    expect(
      observer.items.map((item) => [item.id, item.active, item.fallback]),
    ).toEqual([
      ["intro", false, false],
      ["details", true, true],
      ["summary", false, false],
    ]);
  });
});
