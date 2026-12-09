"use client";

import { useCallback, useState } from "react";
import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useWebHaptics } from "web-haptics/react";

import type { NavItem } from "@/types/nav";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import { isNavItemActive } from "@/components/nav";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

function NavMobile({
  items,
  className,
}: {
  items: NavItem<Route>[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  const isDesktop = useMediaQuery("(min-width: 40rem)"); // sm breakpoint

  const pathname = usePathname();
  const { trigger: haptic } = useWebHaptics();

  const handleOpenChange = useCallback(
    (open: boolean) => {
      haptic();
      setOpen(open);
    },
    [haptic],
  );

  if (isDesktop) {
    return null;
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange} modal>
      <PopoverTrigger
        render={
          <Button
            className={cn(
              "group relative flex touch-manipulation flex-col gap-1 border-none active:scale-none aria-expanded:bg-accent",
              className,
            )}
            variant="ghost"
            size="icon-sm"
            aria-label="Toggle Menu"
          >
            <span className="flex h-0.5 w-4 transform rounded-[1px] bg-foreground transition-transform group-data-popup-open:translate-y-0.75 group-data-popup-open:rotate-45" />
            <span className="flex h-0.5 w-4 transform rounded-[1px] bg-foreground transition-transform group-data-popup-open:-translate-y-0.75 group-data-popup-open:-rotate-45" />
          </Button>
        }
      />

      <PopoverContent
        className="w-48 rounded-xl p-1"
        side="bottom"
        align="end"
        sideOffset={8}
        finalFocus={false}
      >
        <div className="flex flex-col">
          {items.map((link) => {
            const isActive = isNavItemActive(link.href, pathname);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className="rounded-lg px-3 py-1.5 text-base aria-[current=page]:bg-accent"
                onClick={() => handleOpenChange(false)}
              >
                {link.title}
              </Link>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default NavMobile;
