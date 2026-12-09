import { describe, expect, it, vi } from "vitest";

import { computeClock } from "./current-local-time-item";

describe("computeClock", () => {
  it("formats half-hour offsets instead of truncating or showing same time", () => {
    const fixedNow = new Date("2026-06-01T12:00:00Z");

    // Viewer in UTC (offset 0), target Asia/Kolkata (UTC+05:30).
    vi.spyOn(fixedNow, "getTimezoneOffset").mockReturnValue(0);
    expect(computeClock("Asia/Kolkata", fixedNow).diff).toBe(
      " // 5h 30m ahead",
    );

    // Viewer in UTC+05:00 (-300), target Asia/Kolkata (UTC+05:30).
    vi.spyOn(fixedNow, "getTimezoneOffset").mockReturnValue(-300);
    expect(computeClock("Asia/Kolkata", fixedNow).diff).toBe(" // 30m ahead");

    // Viewer in UTC+05:30 (-330), target Asia/Kolkata (UTC+05:30).
    vi.spyOn(fixedNow, "getTimezoneOffset").mockReturnValue(-330);
    expect(computeClock("Asia/Kolkata", fixedNow).diff).toBe(" // same time");
  });

  it("computes offsets accurately at a DST spring-forward boundary", () => {
    // 2026-03-08T07:30:00Z is 02:30 EST (during US spring-forward gap).
    const dstNow = new Date("2026-03-08T07:30:00Z");
    vi.spyOn(dstNow, "getTimezoneOffset").mockReturnValue(300);

    const result = computeClock("Asia/Kolkata", dstNow);
    expect(result.diff).toBe(" // 10h 30m ahead");
    expect(result.time).toEqual({ hour: "01", minute: "00", period: "PM" });
  });
});
