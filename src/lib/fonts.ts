import { Google_Sans_Flex, JetBrains_Mono } from "next/font/google";
import { GeistSerif } from "geist/font/serif";

import { cn } from "@/lib/utils";

const fontSans = Google_Sans_Flex({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  fallback: ["sans-serif"],
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  fallback: ["monospace"],
});

const fontSerif = GeistSerif;

export const fontVariables = cn(
  fontSans.variable,
  fontMono.variable,
  fontSerif.variable,
  "[--font-serif:var(--font-geist-serif)]",
);
