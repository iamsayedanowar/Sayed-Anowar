import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { mdxCodeBlockComponents } from "./mdx-code-block";

describe("CodeBlockCaption", () => {
  it("renders Lucide File icon in CodeBlockCaption for file titles", () => {
    const Figcaption = mdxCodeBlockComponents.figcaption;

    const html = renderToStaticMarkup(
      <Figcaption data-rehype-pretty-code-title="" data-language="ts">
        lib/analytics.ts
      </Figcaption>,
    );

    expect(html).toContain("lucide-file");
    expect(html).toContain("lib/analytics.ts");
    expect(html).not.toContain("TS");
  });

  it("omits the File icon when no title or language is present", () => {
    const Figcaption = mdxCodeBlockComponents.figcaption;

    const html = renderToStaticMarkup(<Figcaption>Plain caption</Figcaption>);

    expect(html).not.toContain("lucide-file");
    expect(html).toContain("Plain caption");
  });
});
