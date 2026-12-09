import type { Metadata, Route } from "next";

import type { NavItem } from "@/types/nav";
import { SOCIAL } from "@/features/portfolio/data/social-links";
import { USER } from "@/features/portfolio/data/user";

// Metadata merges shallowly, so a page's openGraph must spread this to keep it.
export const SITE_OPEN_GRAPH = {
  siteName: USER.displayName,
  url: process.env.NEXT_PUBLIC_APP_URL || USER.website,
  type: "profile",
  locale: "en_IN",
  firstName: USER.firstName,
  lastName: USER.lastName,
  username: USER.username,
  gender: USER.gender,
  images: [
    {
      url: USER.ogImage,
      width: 1200,
      height: 630,
      alt: USER.displayName,
    },
  ],
} satisfies Metadata["openGraph"];

export const LICENSE = {
  name: "MIT License",
  url: "https://github.com/iamsayedanowar/Sayed-Anowar/blob/main/LICENSE",
};

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
};

export const MAIN_NAV: NavItem<Route>[] = [
  {
    title: "Blog",
    href: "/blog",
  },
];

export const MOBILE_NAV: NavItem<Route>[] = [
  {
    title: "Home",
    href: "/",
  },
  ...MAIN_NAV,
];

export const X_HANDLE = SOCIAL.x.handle;
export const GITHUB_USERNAME = SOCIAL.github.handle;
export const WAKATIME_USER_ID = "340c0214-0a13-49bc-b6de-df2eaf3f478e";
export const WAKATIME_PROFILE_URL = `https://wakatime.com/@${WAKATIME_USER_ID}`;
export const SOURCE_CODE_GITHUB_URL =
  "https://github.com/iamsayedanowar/Sayed-Anowar";
