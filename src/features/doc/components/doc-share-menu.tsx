"use client";

import { useSyncExternalStore } from "react";
import { copyText } from "@/utils/copy";
import { EllipsisIcon, LinkIcon, ShareIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast";

const emptySubscribe = () => () => {};

export function DocShareMenu({ title, url }: { title: string; url: string }) {
  const canShare = useSyncExternalStore(
    emptySubscribe,
    () => typeof navigator !== "undefined" && "share" in navigator,
    () => false,
  );

  const absoluteUrl = url.startsWith("http")
    ? url
    : typeof window !== "undefined"
      ? new URL(url, window.location.origin).toString()
      : url;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            className="size-7 border-none active:scale-none"
            variant="secondary"
            size="icon-sm"
            aria-label="Share"
          />
        }
      >
        <ShareIcon />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="w-fit"
        align="start"
        alignOffset={-6}
        collisionPadding={16}
        finalFocus={false}
      >
        <DropdownMenuItem
          onClick={async () => {
            const copied = await copyText(absoluteUrl);
            toast.add(
              copied
                ? { type: "success", title: "Link copied" }
                : { type: "error", title: "Failed to copy link" },
            );
          }}
        >
          <LinkIcon />
          Copy link
        </DropdownMenuItem>

        {canShare && (
          <DropdownMenuItem
            closeOnClick={false}
            onClick={() => {
              navigator.share({ title, url: absoluteUrl }).catch(() => {});
            }}
          >
            <EllipsisIcon />
            Other app
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
