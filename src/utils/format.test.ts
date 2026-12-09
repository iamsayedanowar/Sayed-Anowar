import { describe, expect, it } from "vitest";

import { formatCompactNumber } from "@/utils/format";

describe("formatCompactNumber", () => {
  it("formats compact numbers correctly", () => {
    expect(formatCompactNumber(1000)).toBe("1K");
    expect(formatCompactNumber(1500)).toBe("1.5K");
    expect(formatCompactNumber(500)).toBe("500");
  });
});
