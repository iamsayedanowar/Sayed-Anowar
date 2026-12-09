"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useHotkeys } from "react-hotkeys-hook";

import { META_THEME_COLORS } from "@/config/site";
import { useClickSound } from "@/hooks/soundcn/use-click-sound";
import { useMetaColor } from "@/hooks/use-meta-color";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { Button } from "./ui/button";
import { Kbd } from "./ui/kbd";

export function ThemeToggle() {
  const { resolvedTheme, systemTheme, setTheme } = useTheme();

  const { setMetaColor } = useMetaColor();

  const [click] = useClickSound();

  const switchTheme = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";

    click();
    setTheme(next === systemTheme ? "system" : next);
    setMetaColor(
      resolvedTheme === "dark"
        ? META_THEME_COLORS.light
        : META_THEME_COLORS.dark,
    );
  };

  useHotkeys("d", () => switchTheme());

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            className="relative touch-manipulation border-none"
            variant="ghost"
            size="icon-sm"
            aria-label="Toggle mode"
            onClick={() => switchTheme()}
          >
            <span
              className="absolute size-12 pointer-fine:hidden"
              aria-hidden
            />
            <SunIcon
              className="size-4 rotate-0 scale-100 motion-safe:transition-transform! motion-safe:duration-300 dark:-rotate-90 dark:scale-0"
              aria-hidden
            />
            <MoonIcon
              className="absolute size-4 rotate-90 scale-0 motion-safe:transition-transform! motion-safe:duration-300 dark:rotate-0 dark:scale-100"
              aria-hidden
            />
          </Button>
        }
      />
      <TooltipContent className="pr-2 pl-3">
        <div className="flex items-center gap-3">
          Toggle mode
          <Kbd>D</Kbd>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}
