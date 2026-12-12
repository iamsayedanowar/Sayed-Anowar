"use client";

import { use } from "react";
import { format, parseISO } from "date-fns";
import { LoaderIcon } from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { WAKATIME_PROFILE_URL } from "@/config/site";
import type { WakaTimeAllTime } from "@/features/portfolio/data/wakatime-contributions";
import { cn } from "@/lib/utils";
import type { Activity } from "@/registry/components/contribution-graph";
import {
  ContributionGraph,
  ContributionGraphBlock,
  ContributionGraphCalendar,
  ContributionGraphFooter,
  ContributionGraphLegend,
} from "@/registry/components/contribution-graph";

const WAKATIME_LEVEL_LABELS = [
  "Under 1 hr",
  "1-3 hrs",
  "4-8 hrs",
  "9-10 hrs",
  "11-12 hrs",
  "13+ hrs",
] as const;

const WAKATIME_THEME = cn(
  'data-[level="0"]:fill-[#ebedf0] dark:data-[level="0"]:fill-[#161b22]',
  'data-[level="1"]:fill-[#b4c7d9] dark:data-[level="1"]:fill-[#36526c]',
  'data-[level="2"]:fill-[#8baac5] dark:data-[level="2"]:fill-[#527da4]',
  'data-[level="3"]:fill-[#527da4] dark:data-[level="3"]:fill-[#8baac5]',
  'data-[level="4"]:fill-[#36526c] dark:data-[level="4"]:fill-[#b4c7d9]',
  'data-[level="5"]:fill-[#1f3347] dark:data-[level="5"]:fill-[#ebedf0]',
);

export function WakaTimeContributionGraph({
  contributions,
  allTime,
}: {
  contributions: Promise<Activity[]>;
  allTime: Promise<WakaTimeAllTime | null>;
}) {
  const data = use(contributions);
  const totalSummary = use(allTime);

  if (data.length === 0) {
    return null;
  }

  return (
    <figure>
      <ContributionGraph
        className="mx-auto gap-4 py-4"
        data={data}
        blockSize={12}
        blockMargin={2}
        blockRadius={0}
        maxLevel={5}
        theme={WAKATIME_THEME}
        aria-label="WakaTime Coding Activity Graph"
      >
        <ContributionGraphCalendar
          className="px-4 **:data-[slot=month-labels]:text-muted-foreground md:[&>svg]:h-auto md:[&>svg]:w-full"
          title="WakaTime Coding Activity"
          aria-hidden
        >
          {({ activity, dayIndex, weekIndex }) => (
            <Tooltip>
              <TooltipTrigger
                render={
                  <g>
                    <ContributionGraphBlock
                      activity={activity}
                      dayIndex={dayIndex}
                      weekIndex={weekIndex}
                    />
                  </g>
                }
              />
              <TooltipContent className="font-sans">
                <p>
                  {WAKATIME_LEVEL_LABELS[activity.level] ?? "Under 1 hr"} on{" "}
                  {format(parseISO(activity.date), "d MMM yyyy")}
                </p>
              </TooltipContent>
            </Tooltip>
          )}
        </ContributionGraphCalendar>

        <ContributionGraphFooter className="px-4 text-sm">
          <figcaption className="text-pretty text-muted-foreground tabular-nums">
            {totalSummary ? (
              <>
                Total: {totalSummary.text} coded since{" "}
                {format(parseISO(totalSummary.startDate), "MMM d, yyyy")}.
              </>
            ) : (
              <>
                Coding activity, {format(parseISO(data[0].date), "d MMM yyyy")}{" "}
                - {format(parseISO(data[data.length - 1].date), "d MMM yyyy")}.
              </>
            )}{" "}
            Source:{" "}
            <a
              href={WAKATIME_PROFILE_URL}
              className="link-underline"
              target="_blank"
              rel="noopener"
            >
              WakaTime
            </a>
            .
          </figcaption>

          <ContributionGraphLegend aria-hidden />
        </ContributionGraphFooter>
      </ContributionGraph>
    </figure>
  );
}

export function WakaTimeContributionFallback() {
  return (
    <div className="flex h-45 w-full items-center justify-center">
      <LoaderIcon className="animate-spin text-muted-foreground" />
    </div>
  );
}
