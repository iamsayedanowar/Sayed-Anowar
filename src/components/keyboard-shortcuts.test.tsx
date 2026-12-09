import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockPush = vi.fn();
vi.mock("@bprogress/next/app", () => ({
  useRouter: () => ({ push: mockPush }),
}));

const hotkeyHandlers: Record<string, () => void> = {};
vi.mock("react-hotkeys-hook", () => ({
  useHotkeys: (keys: string, callback: () => void) => {
    hotkeyHandlers[keys] = callback;
  },
}));

import { KeyboardShortcuts } from "./keyboard-shortcuts";

describe("KeyboardShortcuts", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("registers g>h to navigate to home", () => {
    renderToStaticMarkup(<KeyboardShortcuts />);
    expect(hotkeyHandlers["g>h"]).toBeDefined();

    hotkeyHandlers["g>h"]?.();
    expect(mockPush).toHaveBeenCalledWith("/");
  });

  it("registers g>b to navigate to blog", () => {
    renderToStaticMarkup(<KeyboardShortcuts />);
    expect(hotkeyHandlers["g>b"]).toBeDefined();

    hotkeyHandlers["g>b"]?.();
    expect(mockPush).toHaveBeenCalledWith("/blog");
  });
});
