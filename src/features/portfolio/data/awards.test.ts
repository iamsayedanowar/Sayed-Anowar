import { describe, expect, it } from "vitest";

import { AWARDS } from "./awards";

describe("AWARDS", () => {
  it("contains at least one award", () => {
    expect(AWARDS.length).toBeGreaterThan(0);
  });

  it("has unique ids", () => {
    const ids = AWARDS.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has valid and parseable dates", () => {
    const times = AWARDS.map((item) => new Date(item.date).getTime());

    expect(times.some(Number.isNaN)).toBe(false);
  });

  it("has valid required fields for each entry", () => {
    for (const item of AWARDS) {
      expect(item.id).toBeTruthy();
      expect(item.title).toBeTruthy();
      expect(item.prize).toBeTruthy();
      expect(item.date).toBeTruthy();
      expect(item.grade).toBeTruthy();
    }
  });
});
