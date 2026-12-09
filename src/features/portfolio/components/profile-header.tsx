import { USER } from "@/features/portfolio/data/user";

import { ProfileTaglines } from "./profile-taglines";
import { VerifiedIcon } from "./verified-icon";

export function ProfileHeader() {
  return (
    <div className="screen-line-bottom flex border-x border-x-line">
      <div className="shrink-0 border-r border-line">
        <div className="-mx-px my-0 flex outline-none">
          <div className="relative z-10 size-30 rounded-full min-[24rem]:size-32 sm:size-40">
            <img
              className="size-full rounded-[inherit] object-cover select-none"
              src={USER.avatar}
              alt={USER.displayName}
            />
            <div className="pointer-events-none absolute inset-0 rounded-[inherit] inset-ring-1 inset-ring-foreground dark:inset-ring-foreground/20" />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        <div className="flex grow diagonal-stripes" />

        <div className="border-t border-line">
          <div className="flex -translate-x-px items-center gap-2 pl-4">
            <h1 className="-translate-y-px text-[2rem]/none font-medium tracking-tight">
              {USER.displayName}
            </h1>

            <VerifiedIcon
              className="size-4.5 select-none text-blue-500"
              aria-hidden
            />
          </div>

          <ProfileTaglines className="h-12.5 border-t border-line py-1 pl-4 sm:h-9">
            {USER.taglines}
          </ProfileTaglines>
        </div>
      </div>
    </div>
  );
}
