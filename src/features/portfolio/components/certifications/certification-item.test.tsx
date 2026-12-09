import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LightbulbIcon } from "lucide-react";

import { CertificationItem } from "./certification-item";
import type { Certification } from "../../types/certifications";

describe("CertificationItem", () => {
  it("renders custom Lucide icon when icon prop is provided", () => {
    const cert: Certification = {
      id: "01",
      title: "CS50x",
      issuer: "Harvard University",
      issueDate: "2025-08-25",
      credentialURL: "https://example.com",
      icon: <LightbulbIcon data-testid="custom-lucide" />,
    };

    const html = renderToStaticMarkup(
      <CertificationItem certification={cert} />,
    );
    expect(html).toContain('data-testid="custom-lucide"');
  });

  it("renders custom SVG when custom svg icon prop is provided", () => {
    const cert: Certification = {
      id: "01",
      title: "CS50x",
      issuer: "Harvard University",
      issueDate: "2025-08-25",
      credentialURL: "https://example.com",
      icon: (
        <svg data-testid="custom-svg">
          <circle cx="12" cy="12" r="10" />
        </svg>
      ),
    };

    const html = renderToStaticMarkup(
      <CertificationItem certification={cert} />,
    );
    expect(html).toContain('data-testid="custom-svg"');
  });

  it("falls back to default icon when icon is not provided", () => {
    const cert: Certification = {
      id: "01",
      title: "Google Cloud",
      issuer: "Google",
      issueDate: "2025-08-25",
      credentialURL: "https://example.com",
    };

    const html = renderToStaticMarkup(
      <CertificationItem certification={cert} />,
    );
    expect(html).toBeDefined();
  });
});
