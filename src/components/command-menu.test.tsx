import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type * as UiButton from "@/components/ui/button";
import type * as UiCommand from "@/components/ui/command";

const mockPlayClick = vi.fn();
vi.mock("@/hooks/soundcn/use-click-sound", () => ({
  useClickSound: () => [mockPlayClick],
}));

let capturedHotkeysCallback:
  | ((e: { preventDefault: () => void }) => void)
  | null = null;
vi.mock("react-hotkeys-hook", () => ({
  useHotkeys: (
    _keys: string,
    callback: (e: { preventDefault: () => void }) => void,
  ) => {
    capturedHotkeysCallback = callback;
  },
}));

vi.mock("@bprogress/next/app", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock("next-themes", () => ({
  useTheme: () => ({ setTheme: vi.fn() }),
}));

let capturedDialogProps: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
} = {};
vi.mock("@/components/ui/command", async () => {
  const actual = await vi.importActual<typeof UiCommand>(
    "@/components/ui/command",
  );
  return {
    ...actual,
    CommandDialog: (props: {
      open?: boolean;
      onOpenChange?: (open: boolean) => void;
      children: React.ReactNode;
    }) => {
      capturedDialogProps = props;
      return <actual.Command>{props.children}</actual.Command>;
    },
  };
});

let capturedTriggerProps: { onClick?: () => void } = {};
vi.mock("@/components/ui/button", async () => {
  const actual = await vi.importActual<typeof UiButton>(
    "@/components/ui/button",
  );
  return {
    ...actual,
    Button: (props: React.ComponentProps<typeof actual.Button>) => {
      const record = props as Record<string, unknown>;
      if (record["data-slot"] === "command-menu-trigger") {
        capturedTriggerProps = props as { onClick?: () => void };
      }
      return <actual.Button {...props} />;
    },
  };
});

import { CommandMenu } from "./command-menu";

describe("CommandMenu sound behavior", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    capturedHotkeysCallback = null;
    capturedDialogProps = {};
    capturedTriggerProps = {};
  });

  it("plays click sound when opening via trigger button", () => {
    renderToStaticMarkup(<CommandMenu enabledHotkeys />);
    expect(capturedTriggerProps.onClick).toBeDefined();

    capturedTriggerProps.onClick?.();
    expect(mockPlayClick).toHaveBeenCalledTimes(1);

    // Clicking trigger again while open should not play sound again
    capturedTriggerProps.onClick?.();
    expect(mockPlayClick).toHaveBeenCalledTimes(1);
  });

  it("plays click sound when toggling via keyboard shortcut", () => {
    renderToStaticMarkup(<CommandMenu enabledHotkeys />);
    expect(capturedHotkeysCallback).toBeDefined();

    // Open via shortcut
    capturedHotkeysCallback?.({ preventDefault: () => {} });
    expect(mockPlayClick).toHaveBeenCalledTimes(1);

    // Close via shortcut
    capturedHotkeysCallback?.({ preventDefault: () => {} });
    expect(mockPlayClick).toHaveBeenCalledTimes(2);
  });

  it("plays click sound when closing via onOpenChange", () => {
    renderToStaticMarkup(<CommandMenu enabledHotkeys />);
    expect(capturedDialogProps.onOpenChange).toBeDefined();

    // Open first via trigger
    capturedTriggerProps.onClick?.();
    expect(mockPlayClick).toHaveBeenCalledTimes(1);

    mockPlayClick.mockClear();

    // Close via onOpenChange (e.g. Esc or backdrop click)
    capturedDialogProps.onOpenChange?.(false);
    expect(mockPlayClick).toHaveBeenCalledTimes(1);

    // Redundant onOpenChange(false) when already closed should not play sound
    capturedDialogProps.onOpenChange?.(false);
    expect(mockPlayClick).toHaveBeenCalledTimes(1);
  });

  it("renders shortcuts for navigation menu links", () => {
    const html = renderToStaticMarkup(<CommandMenu enabledHotkeys />);
    expect(html).toContain("GH");
    expect(html).toContain("GB");
  });
});
