import { addDays, formatISO, getDay, subDays } from "date-fns";
import { describe, expect, it } from "vitest";

import { getMonthLabels, groupByWeeks } from "./contribution-graph";

function buildRange(startDate: string, days: number) {
  const start = new Date(`${startDate}T00:00:00Z`);
  return Array.from({ length: days }, (_, i) => ({
    date: formatISO(addDays(start, i), { representation: "date" }),
    count: 0,
    level: 0,
  }));
}

describe("getMonthLabels", () => {
  it("aligns Dec on weekIndex 1 when a partial leading week crosses from Nov", () => {
    const githubLabels = getMonthLabels(
      groupByWeeks(buildRange("2025-11-30", 369)),
    );
    const wakatimeLabels = getMonthLabels(
      groupByWeeks(buildRange("2025-12-05", 365)),
    );

    expect(githubLabels[0]).toEqual({ weekIndex: 1, label: "Dec" });
    expect(wakatimeLabels[0]).toEqual({ weekIndex: 1, label: "Dec" });
    expect(wakatimeLabels).toEqual(githubLabels);
  });

  it("aligns Dec on weekIndex 0 when a partial leading week starts mid-week in Dec", () => {
    const githubLabels = getMonthLabels(
      groupByWeeks(buildRange("2025-12-07", 368)),
    );
    const wakatimeLabels = getMonthLabels(
      groupByWeeks(buildRange("2025-12-10", 365)),
    );

    expect(githubLabels[0]).toEqual({ weekIndex: 0, label: "Dec" });
    expect(wakatimeLabels[0]).toEqual({ weekIndex: 0, label: "Dec" });
    expect(wakatimeLabels).toEqual(githubLabels);
  });

  it("keeps GitHub and WakaTime month labels identical across every day of the year", () => {
    const baseEnd = new Date("2026-01-01T00:00:00Z");

    for (let offset = 0; offset < 365; offset++) {
      const end = addDays(baseEnd, offset);
      const wakatimeStart = subDays(end, 364);
      const sundayOffset = getDay(wakatimeStart);
      const githubStart = subDays(wakatimeStart, sundayOffset);

      const githubLabels = getMonthLabels(
        groupByWeeks(
          buildRange(
            formatISO(githubStart, { representation: "date" }),
            365 + sundayOffset,
          ),
        ),
      );
      const wakatimeLabels = getMonthLabels(
        groupByWeeks(
          buildRange(formatISO(wakatimeStart, { representation: "date" }), 365),
        ),
      );

      expect(wakatimeLabels).toEqual(githubLabels);
    }
  });
});
