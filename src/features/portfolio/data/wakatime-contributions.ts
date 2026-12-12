import "server-only";

import { unstable_cache } from "next/cache";

import { WAKATIME_USER_ID } from "@/config/site";
import type { Activity } from "@/registry/components/contribution-graph";

type WakaTimeDay = {
  date: string;
  total: number;
};

type WakaTimePublicDaysResponse = {
  data?: {
    days?: WakaTimeDay[];
    status?: string;
  };
};

export type WakaTimeAllTime = {
  text: string;
  startDate: string;
};

type WakaTimeAllTimeResponse = {
  data?: {
    text?: string;
    total_seconds?: number;
    range?: {
      start_date?: string;
    };
  };
};

// WakaTime's public profile endpoint buckets daily seconds into 6 tiers for privacy.
function getWakaTimeLevel(totalSeconds: number): number {
  if (totalSeconds <= 0) return 0;
  if (totalSeconds <= 10800) return 1;
  if (totalSeconds <= 28800) return 2;
  if (totalSeconds <= 36000) return 3;
  if (totalSeconds <= 43200) return 4;
  return 5;
}

export const getCachedWakaTimeContributions = unstable_cache(
  async (userId: string): Promise<Activity[]> => {
    const res = await fetch(
      `https://wakatime.com/api/v1/users/${userId}/insights/days/public`,
      {
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!res.ok) {
      throw new Error(`WakaTime insights request failed: ${res.status}`);
    }

    const payload = (await res.json()) as WakaTimePublicDaysResponse;
    const days = payload.data?.days;

    // Throw on pending or empty responses so unstable_cache does not cache them.
    if (payload.data?.status !== "ok" || !Array.isArray(days) || !days.length) {
      throw new Error("WakaTime insights data is not ready");
    }

    return days.map(({ date, total }) => ({
      date,
      count: total,
      level: getWakaTimeLevel(total),
    }));
  },
  ["wakatime-contributions"],
  { revalidate: 14400 },
);

export async function getWakaTimeContributions(): Promise<Activity[]> {
  try {
    return await getCachedWakaTimeContributions(WAKATIME_USER_ID);
  } catch {
    return [];
  }
}

export const getCachedWakaTimeAllTime = unstable_cache(
  async (): Promise<WakaTimeAllTime> => {
    const apiKey = process.env.WAKATIME_TOKEN;
    if (!apiKey) {
      throw new Error("WakaTime API key is not configured");
    }

    const url = new URL(
      "https://wakatime.com/api/v1/users/current/all_time_since_today",
    );
    url.searchParams.set("api_key", apiKey);

    const res = await fetch(url.toString(), {
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      throw new Error(`WakaTime all-time request failed: ${res.status}`);
    }

    const payload = (await res.json()) as WakaTimeAllTimeResponse;
    const text = payload.data?.text;
    const startDate = payload.data?.range?.start_date;

    // Throw on missing fields so unstable_cache does not cache incomplete responses.
    if (!text || !startDate) {
      throw new Error("WakaTime all-time data is not ready");
    }

    return { text, startDate };
  },
  ["wakatime-all-time"],
  { revalidate: 14400 },
);

export async function getWakaTimeAllTime(): Promise<WakaTimeAllTime | null> {
  try {
    return await getCachedWakaTimeAllTime();
  } catch {
    return null;
  }
}
