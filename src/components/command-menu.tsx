"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "@bprogress/next/app";
import {
  AwardIcon,
  BadgeCheckIcon,
  BoxIcon,
  CornerDownLeftIcon,
  GraduationCapIcon,
  HomeIcon,
  LayersIcon,
  MonitorIcon,
  MoonIcon,
  NewspaperIcon,
  SearchIcon,
  SunIcon,
  TextInitialIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useHotkeys } from "react-hotkeys-hook";

import { META_THEME_COLORS } from "@/config/site";
import { useClickSound } from "@/hooks/soundcn/use-click-sound";
import { useMetaColor } from "@/hooks/use-meta-color";
import { useMutationObserver } from "@/hooks/use-mutation-observer";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";
import { SOCIAL_ICONS } from "@/features/portfolio/components/social-link-icons";
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links";

import { BrandMark } from "./brand-mark";
import { Button } from "./ui/button";
import { Kbd, KbdGroup } from "./ui/kbd";

type CommandKind = "command" | "page" | "link";

type CommandLinkItem = {
  title: string;
  href: string;
  kind: CommandKind;
  icon?: React.ReactElement;
  iconImage?: string;
  shortcut?: string;
  keywords?: string[];
  openInNewTab?: boolean;
};

const ENTER_ACTION_LABELS: Record<CommandKind, string> = {
  command: "Run command",
  page: "Go to page",
  link: "Open link",
};

const MENU_LINKS: CommandLinkItem[] = [
  {
    title: "Home",
    href: "/",
    kind: "page",
    icon: <HomeIcon />,
    shortcut: "GH",
  },
  {
    title: "Blog",
    href: "/blog",
    kind: "page",
    icon: <NewspaperIcon />,
    shortcut: "GB",
  },
];

const PORTFOLIO_LINKS: CommandLinkItem[] = [
  {
    title: "Hello",
    href: "/#hello",
    kind: "page",
    icon: <TextInitialIcon />,
  },
  {
    title: "Stack",
    href: "/#stack",
    kind: "page",
    icon: <LayersIcon />,
  },
  {
    title: "Projects",
    href: "/#projects",
    kind: "page",
    icon: <BoxIcon />,
  },
  {
    title: "Education",
    href: "/#education",
    kind: "page",
    icon: <GraduationCapIcon />,
  },
  {
    title: "Certifications",
    href: "/#certifications",
    kind: "page",
    icon: <BadgeCheckIcon />,
  },
  {
    title: "Awards",
    href: "/#awards",
    kind: "page",
    icon: <AwardIcon />,
  },
];

const SOCIAL_LINK_ITEMS: CommandLinkItem[] = SOCIAL_LINKS.map((item) => ({
  title: item.title,
  href: item.href,
  kind: "link",
  icon: SOCIAL_ICONS[item.name],
  openInNewTab: true,
}));

export function CommandMenu({
  enabledHotkeys = false,
}: {
  enabledHotkeys?: boolean;
}) {
  const router = useRouter();

  const { setTheme } = useTheme();
  const { setMetaColor } = useMetaColor();

  const [open, setOpen] = useState(false);
  const openRef = useRef(open);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const [selectedCommandKind, setSelectedCommandKind] =
    useState<CommandKind | null>(null);

  const [click] = useClickSound();

  const handleOpenChange = useCallback(
    (nextOpen: boolean) => {
      if (openRef.current !== nextOpen) {
        openRef.current = nextOpen;
        click();
        setOpen(nextOpen);
      }
    },
    [click],
  );

  const toggleOpen = useCallback(() => {
    handleOpenChange(!openRef.current);
  }, [handleOpenChange]);

  useHotkeys(
    "mod+k, slash",
    (e) => {
      e.preventDefault();
      toggleOpen();
    },
    { enabled: enabledHotkeys },
    [toggleOpen],
  );

  const handleOpenLink = useCallback(
    (href: string, openInNewTab = false) => {
      handleOpenChange(false);

      if (openInNewTab) {
        window.open(href, "_blank", "noopener");
      } else {
        router.push(href);
      }
    },
    [handleOpenChange, router],
  );

  const createThemeHandler = useCallback(
    (theme: "light" | "dark" | "system") => () => {
      handleOpenChange(false);
      setTheme(theme);
      const isDark =
        theme === "dark" ||
        (theme === "system" &&
          window.matchMedia("(prefers-color-scheme: dark)").matches);
      setMetaColor(isDark ? META_THEME_COLORS.dark : META_THEME_COLORS.light);
    },
    [handleOpenChange, setTheme, setMetaColor],
  );

  const handleLinkHighlight = useCallback((link: CommandLinkItem) => {
    setSelectedCommandKind(link.kind);
  }, []);

  const handleCommandHighlight = useCallback(() => {
    setSelectedCommandKind("command");
  }, []);

  return (
    <>
      <Button
        data-slot="command-menu-trigger"
        className="gap-1.5 border-none px-1.5 text-muted-foreground will-change-[scale] select-none"
        variant="ghost"
        size="sm"
        onClick={() => handleOpenChange(true)}
      >
        <SearchIcon />

        <span className="font-sans text-sm/4 font-medium sm:sr-only">
          Search…
        </span>

        {/* Tablets rarely have a keyboard, and the header has no room for the
        hint until md. */}
        <KbdGroup className="hidden gap-0.75 md:in-[.os-macos_&]:flex">
          <Kbd className="w-5 min-w-auto">⌘</Kbd>
          <Kbd className="w-5 min-w-auto">K</Kbd>
        </KbdGroup>

        <KbdGroup className="hidden gap-0.75 md:not-[.os-macos_&]:flex">
          <Kbd>Ctrl</Kbd>
          <Kbd className="w-5 min-w-auto">K</Kbd>
        </KbdGroup>
      </Button>

      <CommandDialog open={open} onOpenChange={handleOpenChange}>
        <CommandInput placeholder="Type a command or search…" />

        <div className="rounded-xl bg-background ring-1 ring-border">
          <CommandList className="min-h-80 scroll-fade">
            <CommandEmpty>No results found.</CommandEmpty>

            <CommandLinkGroup
              heading="Menu"
              links={MENU_LINKS}
              onLinkHighlight={handleLinkHighlight}
              onLinkSelect={handleOpenLink}
            />

            <CommandLinkGroup
              heading="Portfolio"
              links={PORTFOLIO_LINKS}
              onLinkHighlight={handleLinkHighlight}
              onLinkSelect={handleOpenLink}
            />

            <CommandLinkGroup
              heading="Social Links"
              links={SOCIAL_LINK_ITEMS}
              onLinkHighlight={handleLinkHighlight}
              onLinkSelect={handleOpenLink}
            />

            <CommandGroup heading="Theme">
              <CommandMenuItem
                keywords={["theme"]}
                onHighlight={handleCommandHighlight}
                onSelect={createThemeHandler("light")}
              >
                <SunIcon />
                Light
              </CommandMenuItem>
              <CommandMenuItem
                keywords={["theme"]}
                onHighlight={handleCommandHighlight}
                onSelect={createThemeHandler("dark")}
              >
                <MoonIcon />
                Dark
              </CommandMenuItem>
              <CommandMenuItem
                keywords={["theme"]}
                onHighlight={handleCommandHighlight}
                onSelect={createThemeHandler("system")}
              >
                <MonitorIcon />
                System
              </CommandMenuItem>
            </CommandGroup>
          </CommandList>
        </div>

        <div className="flex h-10" />

        <div className="absolute inset-x-0 bottom-0 flex h-10 items-center justify-between gap-2 rounded-b-2xl px-4 text-xs font-medium">
          <BrandMark className="size-6 text-muted-foreground" />

          <div className="flex items-center gap-2 max-sm:hidden">
            <span>{ENTER_ACTION_LABELS[selectedCommandKind ?? "page"]}</span>
            <Kbd>
              <CornerDownLeftIcon />
            </Kbd>
          </div>
        </div>
      </CommandDialog>
    </>
  );
}

export default CommandMenu;

const SELECTED_OBSERVER_OPTIONS: MutationObserverInit = {
  attributes: true,
  attributeFilter: ["aria-selected"],
};

function CommandMenuItem({
  children,
  onHighlight,
  ...props
}: React.ComponentProps<typeof CommandItem> & {
  onHighlight?: () => void;
  "data-selected"?: string;
  "aria-selected"?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  useMutationObserver(
    ref,
    (mutations) => {
      for (const mutation of mutations) {
        if (
          mutation.attributeName === "aria-selected" &&
          ref.current?.getAttribute("aria-selected") === "true"
        ) {
          onHighlight?.();
        }
      }
    },
    SELECTED_OBSERVER_OPTIONS,
  );

  return (
    <CommandItem ref={ref} {...props}>
      {children}
    </CommandItem>
  );
}

function CommandLinkGroup({
  heading,
  links,
  fallbackIcon,
  onLinkHighlight,
  onLinkSelect,
}: {
  heading: string;
  links: CommandLinkItem[];
  fallbackIcon?: React.ReactElement;
  onLinkHighlight: (link: CommandLinkItem) => void;
  onLinkSelect: (href: string, openInNewTab?: boolean) => void;
}) {
  return (
    <CommandGroup heading={heading}>
      {links.map((link) => {
        const icon = link?.icon ?? fallbackIcon ?? <React.Fragment />;

        return (
          <CommandMenuItem
            key={link.href}
            keywords={link.keywords}
            onHighlight={() => onLinkHighlight(link)}
            onSelect={() => onLinkSelect(link.href, link.openInNewTab)}
          >
            {link?.iconImage ? (
              <img
                className="size-4 rounded-sm"
                src={link.iconImage}
                alt={link.title}
              />
            ) : (
              icon
            )}

            <p className="line-clamp-1">{link.title}</p>

            {link.shortcut && (
              <CommandShortcut className="font-mono tracking-[0.2em] max-sm:hidden">
                {link.shortcut}
              </CommandShortcut>
            )}
          </CommandMenuItem>
        );
      })}
    </CommandGroup>
  );
}
