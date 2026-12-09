"use client";

import { useRouter } from "@bprogress/next/app";
import { useHotkeys } from "react-hotkeys-hook";

export function KeyboardShortcuts() {
  const router = useRouter();

  useHotkeys("g>h", () => router.push("/"));
  useHotkeys("g>b", () => router.push("/blog"));

  return null;
}
