"use client";

import { ProgressProvider } from "@bprogress/next/app";
import { Provider as JotaiProvider } from "jotai";
import { ThemeProvider, useTheme } from "next-themes";

import ClickSpark from "@/components/ClickSpark";
import { KeyboardShortcuts } from "@/components/keyboard-shortcuts";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";

function ThemeClickSpark({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme();
  const sparkColor = resolvedTheme === "dark" ? "#fafafa" : "#09090b";

  return (
    <ClickSpark
      sparkColor={sparkColor}
      sparkSize={10}
      sparkRadius={16}
      sparkCount={8}
      sparkWidth={2}
      duration={400}
      easing="ease-out"
      shape="line"
      randomness={0.4}
      gravity={0}
      spread={360}
      direction={0}
      glow={0}
      ring={false}
      layer="front"
      className="min-h-dvh overflow-x-clip"
    >
      {children}
    </ClickSpark>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <JotaiProvider>
      <ThemeProvider
        enableSystem
        disableTransitionOnChange
        enableColorScheme
        storageKey="theme"
        defaultTheme="system"
        attribute="class"
      >
        <ProgressProvider
          color="var(--foreground)"
          height="2px"
          delay={500}
          options={{ showSpinner: false }}
        >
          <ThemeClickSpark>
            <TooltipProvider>{children}</TooltipProvider>
          </ThemeClickSpark>

          <KeyboardShortcuts />
        </ProgressProvider>

        <Toaster />
      </ThemeProvider>
    </JotaiProvider>
  );
}
