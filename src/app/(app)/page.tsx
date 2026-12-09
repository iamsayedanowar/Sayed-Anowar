import type { Metadata } from "next";

import { SITE_OPEN_GRAPH } from "@/config/site";
import { cn } from "@/lib/utils";
import { Education } from "@/features/portfolio/components/education";
import { GitHubContributions } from "@/features/portfolio/components/github-contributions";
import { Hello } from "@/features/portfolio/components/hello";
import { Overview } from "@/features/portfolio/components/overview";
import { ProfileCover } from "@/features/portfolio/components/profile-cover";
import { ProfileHeader } from "@/features/portfolio/components/profile-header";
import { Projects } from "@/features/portfolio/components/projects";
import { Awards } from "@/features/portfolio/components/awards";
import { Blog } from "@/features/portfolio/components/blog";
import { Certifications } from "@/features/portfolio/components/certifications";
import { SocialLinks } from "@/features/portfolio/components/social-links";
import { TechStack } from "@/features/portfolio/components/tech-stack";
import { WakaTimeContributions } from "@/features/portfolio/components/wakatime-contributions";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    ...SITE_OPEN_GRAPH,
  },
};

export default function HomePage() {
  return (
    <div className="[--separator-height:--spacing(8)] **:data-[slot=panel]:scroll-mt-[calc(var(--header-height)+var(--separator-height))]">
      <div className="mx-auto md:max-w-3xl">
        <ProfileCover />
        <ProfileHeader />
        <Separator />

        <Overview />
        <SocialLinks />
        <GitHubContributions />
        <WakaTimeContributions />
        <Separator />

        <Hello />
        <Separator />

        <TechStack />
        <Separator />

        <Projects />
        <Separator />

        <Education />
        <Separator />

        <Certifications />
        <Separator />

        <Awards />
        <Separator />

        <Blog />
      </div>
    </div>
  );
}

function Separator({ className, children }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "stripe-divider h-(--separator-height) w-full border-x border-x-line",
        className,
      )}
    >
      {children}
    </div>
  );
}
