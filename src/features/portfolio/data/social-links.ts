import type { SocialProfile } from "@/features/portfolio/types/social-links";

/**
 * Keyed registry of social profiles — the single source of truth. Icons are
 * bound separately in `social-link-icons.tsx` (keyed by the same `SocialName`),
 * so adding a profile here forces the icon map to stay in sync at compile time.
 */
export const SOCIAL = {
  x: {
    title: "Twitter",
    handle: "@iamsayedanowar",
    href: "https://x.com/iamsayedanowar",
  },
  github: {
    title: "GitHub",
    handle: "iamsayedanowar",
    href: "https://github.com/iamsayedanowar",
  },
  leetcode: {
    title: "LeetCode",
    handle: "iamsayedanowar",
    href: "https://leetcode.com/u/iamsayedanowar",
  },
  instagram: {
    title: "Instagram",
    handle: "@iamsayedanowar",
    href: "https://instagram.com/iamsayedanowar",
  },
  facebook: {
    title: "Facebook",
    handle: "iamsayedanowar",
    href: "https://facebook.com/iamsayedanowar",
  },
} satisfies Record<string, SocialProfile>;

export type SocialName = keyof typeof SOCIAL;

export type SocialLink = SocialProfile & { name: SocialName };

export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }));
