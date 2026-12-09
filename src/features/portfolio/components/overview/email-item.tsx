"use client";

import { copyText } from "@/utils/copy";
import { useTiks } from "@rexa-developer/tiks/react";
import { MailIcon } from "lucide-react";
import { useHotkeys } from "react-hotkeys-hook";

import { toast } from "@/components/ui/toast";
import { CopyButton } from "@/registry/components/copy-button";

import {
  IntroItem,
  IntroItemContent,
  IntroItemIcon,
  IntroItemLink,
} from "./intro-item";

type EmailItemProps = {
  email: string;
};

export function EmailItem({ email }: EmailItemProps) {
  const { success, error } = useTiks();

  useHotkeys("shift+e", async () => {
    const copied = await copyText(email);
    if (copied) {
      success();
      toast.add({ type: "success", title: "Email copied" });
    } else {
      error();
      toast.add({ type: "error", title: "Failed to copy email" });
    }
  });

  return (
    <IntroItem className="group">
      <IntroItemIcon>
        <MailIcon />
      </IntroItemIcon>

      <IntroItemContent className="flex">
        <IntroItemLink href={`mailto:${email}`}>{email}</IntroItemLink>
      </IntroItemContent>

      <div className="-translate-x-2.5 opacity-0 transition-opacity ease-out group-hover:opacity-100 group-has-focus-visible:opacity-100 pointer-coarse:opacity-100">
        <CopyButton
          className="rounded-md border-none text-muted-foreground [&_svg:not([class*='size-'])]:size-3.5"
          variant="ghost"
          size="icon-xs"
          text={() => email}
        />
      </div>
    </IntroItem>
  );
}
