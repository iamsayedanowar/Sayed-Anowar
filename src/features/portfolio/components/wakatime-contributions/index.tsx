import { Suspense } from "react";

import {
  getWakaTimeAllTime,
  getWakaTimeContributions,
} from "@/features/portfolio/data/wakatime-contributions";

import { Panel } from "../panel";
import {
  WakaTimeContributionFallback,
  WakaTimeContributionGraph,
} from "./graph";

export function WakaTimeContributions() {
  const contributions = getWakaTimeContributions();
  const allTime = getWakaTimeAllTime();

  return (
    <Panel className="screen-line-top-none">
      <h2 className="sr-only">WakaTime coding activity</h2>

      <Suspense fallback={<WakaTimeContributionFallback />}>
        <WakaTimeContributionGraph
          contributions={contributions}
          allTime={allTime}
        />
      </Suspense>
    </Panel>
  );
}
