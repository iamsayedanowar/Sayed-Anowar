import { describe, expect, it } from "vitest";

import { CERTIFICATIONS } from "./certifications";

describe("CERTIFICATIONS", () => {
  it("contains at least one certification", () => {
    expect(CERTIFICATIONS.length).toBeGreaterThan(0);
  });

  it("has unique ids", () => {
    const ids = CERTIFICATIONS.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has unique credential URLs", () => {
    const urls = CERTIFICATIONS.map((item) => item.credentialURL);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("has valid and parseable issue dates", () => {
    const times = CERTIFICATIONS.map((item) =>
      new Date(item.issueDate).getTime(),
    );

    expect(times.some(Number.isNaN)).toBe(false);
  });

  it("has valid required fields for each entry", () => {
    for (const item of CERTIFICATIONS) {
      expect(item.id).toBeTruthy();
      expect(item.title).toBeTruthy();
      expect(item.issuer).toBeTruthy();
      expect(item.issueDate).toBeTruthy();
      expect(item.credentialURL).toBeTruthy();
    }
  });
});
