"use client";

import { useTheme } from "next-themes";

import { DotGridSpotlight } from "@/registry/components/dot-grid-spotlight";
import { cn } from "@/lib/utils";

const DOT_COLOR = {
  light: {
    default: "rgba(0, 0, 0, 0.08)",
    active: "rgba(0, 0, 0, 0.16)",
  },
  dark: {
    default: "rgba(255, 255, 255, 0.06)",
    active: "rgba(255, 255, 255, 0.12)",
  },
} as const;

export function ProfileCover() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme
    ? resolvedTheme === "dark"
    : typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark");
  const theme = isDark ? "dark" : "light";

  return (
    <div
      className={cn(
        "screen-line-bottom relative aspect-2/1 w-full border-x border-x-line select-none sm:aspect-3/1",
      )}
    >
      <div
        className={cn(
          "absolute inset-0 overflow-hidden",
          "bg-[radial-gradient(rgba(0,0,0,0.08)_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)]",
          "bg-size-[10px_10px] bg-center",
        )}
      >
        <DotGridSpotlight
          spotlightOnly
          dotColor={DOT_COLOR[theme]?.default}
          activeDotColor={DOT_COLOR[theme]?.active}
        />
      </div>
    </div>
  );
}
