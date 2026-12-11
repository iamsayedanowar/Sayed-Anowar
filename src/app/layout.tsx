import "@/styles/globals.css";

import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { NuqsAdapter } from "nuqs/adapters/next/app";

import { META_THEME_COLORS, SITE_OPEN_GRAPH, X_HANDLE } from "@/config/site";
import { fontVariables } from "@/lib/fonts";
import { Providers } from "@/components/providers";
import { USER } from "@/features/portfolio/data/user";

// Thanks @shadcn-ui, @tailwindcss
const darkModeScript = String.raw`
  try {
    if (localStorage.theme === 'dark' || ((!('theme' in localStorage) || localStorage.theme === 'system') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.querySelector('meta[name="theme-color"]').setAttribute('content', '${META_THEME_COLORS.dark}')
    }
  } catch (_) {}

  try {
    if (/(Mac|iPhone|iPod|iPad)/i.test(navigator.platform)) {
      document.documentElement.classList.add('os-macos')
    }
  } catch (_) {}
`;

export const metadata: Metadata = {
  metadataBase: new URL(USER.website),
  title: {
    template: `%s - ${USER.displayName}`,
    default: `${USER.displayName} - ${USER.jobTitle}`,
  },
  description: USER.bio,
  keywords: USER.keywords,
  authors: [
    {
      name: USER.displayName,
    },
  ],
  creator: USER.displayName,
  verification: {
    google: "dL6mqjgOHm87LisJcjGMkNvqLERuFSGuAESE4SMOKwU",
  },
  openGraph: SITE_OPEN_GRAPH,
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    images: [USER.ogImage],
  },
  icons: {
    icon: [
      {
        url: "/favicon/icon-light.svg",
        type: "image/svg+xml",
        sizes: "any",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon/icon-dark.svg",
        type: "image/svg+xml",
        sizes: "any",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: [
      {
        url: "/favicon/apple-light/apple-touch-icon.png",
        type: "image/png",
        sizes: "180x180",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon/apple-dark/apple-touch-icon.png",
        type: "image/png",
        sizes: "180x180",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: META_THEME_COLORS.light,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <Script
          id="dark-mode-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: darkModeScript }}
        />
        <script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="25b6517e-b1fd-4a9b-ac16-2e87790e3a1f"
        />
      </head>

      <body>
        <Providers>
          <NuqsAdapter>{children}</NuqsAdapter>
        </Providers>
      </body>
    </html>
  );
}
