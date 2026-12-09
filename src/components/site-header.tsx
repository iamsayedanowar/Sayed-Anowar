import dynamic from "next/dynamic";
import Link from "next/link";

import { MAIN_NAV, MOBILE_NAV } from "@/config/site";
import { BrandMark } from "@/components/brand-mark";
import { NavDesktop } from "@/components/nav-desktop";
import { ThemeToggle } from "@/components/theme-toggle";
import { Separator } from "@/components/ui/separator";

const CommandMenu = dynamic(() => import("@/components/command-menu"));
const NavMobile = dynamic(() => import("@/components/nav-mobile"));

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 h-(--header-height) max-w-screen overflow-x-clip bg-background px-2 pt-2">
      <div className="screen-line-top screen-line-bottom mx-auto flex h-full items-center gap-2 border-x border-x-line pr-2 pl-4 group-has-data-[slot=layout-wide]/layout:container after:z-1 sm:gap-4 md:max-w-3xl">
        <Link href="/" aria-label="Home">
          <BrandMark className="h-6 shrink-0" />
        </Link>

        <div className="flex-1" />

        <NavDesktop items={MAIN_NAV} />

        <div className="flex items-center gap-1 sm:gap-0">
          <CommandMenu enabledHotkeys />
          <Separator
            orientation="vertical"
            className="mx-2 max-sm:hidden data-vertical:h-5 data-vertical:self-center"
          />
          <ThemeToggle />
          <NavMobile items={MOBILE_NAV} className="sm:hidden" />
        </div>
      </div>
    </header>
  );
}
