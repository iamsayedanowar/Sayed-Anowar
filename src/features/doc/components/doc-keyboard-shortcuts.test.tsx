import type { Route } from "next";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockPush = vi.fn();
vi.mock("@bprogress/next/app", () => ({
  useRouter: () => ({ push: mockPush }),
}));

const hotkeyHandlers: Record<
  string,
  (event: { defaultPrevented: boolean }) => void
> = {};
vi.mock("react-hotkeys-hook", () => ({
  useHotkeys: (
    keys: string,
    callback: (event: { defaultPrevented: boolean }) => void,
  ) => {
    hotkeyHandlers[keys] = callback;
  },
}));

import { DocKeyboardShortcuts } from "./doc-keyboard-shortcuts";

describe("DocKeyboardShortcuts", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("navigates to previous and next posts on ArrowLeft and ArrowRight", () => {
    renderToStaticMarkup(
      <DocKeyboardShortcuts
        previous={"/blog/prev-post" as Route}
        next={"/blog/next-post" as Route}
      />,
    );

    hotkeyHandlers.ArrowLeft?.({ defaultPrevented: false });
    expect(mockPush).toHaveBeenCalledWith("/blog/prev-post");

    hotkeyHandlers.ArrowRight?.({ defaultPrevented: false });
    expect(mockPush).toHaveBeenCalledWith("/blog/next-post");
  });

  it("ignores already-prevented events and null targets", () => {
    renderToStaticMarkup(<DocKeyboardShortcuts previous={null} next={null} />);

    hotkeyHandlers.ArrowLeft?.({ defaultPrevented: true });
    hotkeyHandlers.ArrowRight?.({ defaultPrevented: false });
    expect(mockPush).not.toHaveBeenCalled();
  });
});
