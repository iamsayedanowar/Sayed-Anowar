import { unstable_cache } from "next/cache";

import type { Activity } from "@/registry/components/contribution-graph";

type GitHubContributionsResponse = {
  contributions: Activity[];
};

const DEFAULT_GITHUB_CONTRIBUTIONS_API_URL =
  "https://github-contributions-api.jogruber.de/v4";

export const getCachedContributions = unstable_cache(
  async (username: string) => {
    const res = await fetch(
      `${DEFAULT_GITHUB_CONTRIBUTIONS_API_URL}/${username}?y=last`,
      {
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!res.ok) {
      throw new Error(`GitHub contributions request failed: ${res.status}`);
    }
    const data = (await res.json()) as GitHubContributionsResponse;
    return data.contributions ?? [];
  },
  ["github-contributions"],
  { revalidate: 86400 }, // Cache for 1 day (86400 seconds)
);
