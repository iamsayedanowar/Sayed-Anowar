import { CodeXmlIcon, FileTextIcon, MapPinIcon, MarsIcon } from "lucide-react";

import { USER } from "@/features/portfolio/data/user";

import { Panel, PanelContent } from "../panel";
import { CurrentLocalTimeItem } from "./current-local-time-item";
import { EmailItem } from "./email-item";
import {
  IntroItem,
  IntroItemContent,
  IntroItemIcon,
  IntroItemLink,
} from "./intro-item";

export function Overview() {
  return (
    <Panel>
      <h2 className="sr-only">Overview</h2>

      <PanelContent className="grid gap-x-4 gap-y-2.5 sm:grid-cols-2">
        <IntroItem>
          <IntroItemIcon>
            <CodeXmlIcon />
          </IntroItemIcon>
          <IntroItemContent aria-label={`Job Title: ${USER.jobTitle}`}>
            {USER.jobTitle}
          </IntroItemContent>
        </IntroItem>

        <IntroItem>
          <IntroItemIcon>
            <MarsIcon />
          </IntroItemIcon>
          <IntroItemContent aria-label={`Pronouns: ${USER.pronouns}`}>
            {USER.pronouns}
          </IntroItemContent>
        </IntroItem>

        <IntroItem>
          <IntroItemIcon>
            <MapPinIcon />
          </IntroItemIcon>
          <IntroItemContent>
            <IntroItemLink
              href={`https://www.google.com/maps/place/Islampur,+West+Bengal+742304/@24.1576535,88.4685305,15z/data=!4m6!3m5!1s0x39fbdfefa1e26a6d:0xad9990e7cb3078c8!8m2!3d24.1538237!4d88.4664146!16s%2Fm%2F0j63221?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D`}
              aria-label={`Location: ${USER.address}`}
            >
              {USER.address}
            </IntroItemLink>
          </IntroItemContent>
        </IntroItem>

        <CurrentLocalTimeItem timeZone={USER.timeZone} />

        <EmailItem email={USER.email} />

        <IntroItem>
          <IntroItemIcon>
            <FileTextIcon />
          </IntroItemIcon>
          <IntroItemContent>
            <IntroItemLink href={USER.resumeUrl}>
              resume.pdf
            </IntroItemLink>
          </IntroItemContent>
        </IntroItem>
      </PanelContent>

      <div className="pointer-events-none absolute inset-y-0 left-1/2 -z-1 w-px -translate-x-2.25 border-r border-dashed border-line max-sm:hidden" />
    </Panel>
  );
}
