import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

import { remarkCodeImport } from "./remark-code-import";

describe("remarkCodeImport", () => {
  const tempDirs: string[] = [];

  function makeTempRoot() {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "remark-code-import-"));
    tempDirs.push(dir);
    return dir;
  }

  afterEach(() => {
    for (const dir of tempDirs.splice(0)) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it("extracts full file, single line, and line range with LF or CRLF", () => {
    const root = makeTempRoot();
    fs.writeFileSync(
      path.join(root, "sample.ts"),
      "line 1\r\n  line 2\r\n  line 3\r\nline 4\r\n",
    );

    const tree = {
      type: "root",
      children: [
        { type: "code", meta: "file=sample.ts", value: "" },
        { type: "code", meta: "file=sample.ts#L2", value: "" },
        { type: "code", meta: "file=sample.ts#L2-L3", value: "" },
      ],
    };

    remarkCodeImport({ rootDir: root })(tree);

    expect(tree.children[0].value).toBe("line 1\n  line 2\n  line 3\nline 4");
    expect(tree.children[1].value).toBe("line 2");
    expect(tree.children[2].value).toBe("line 2\nline 3");
  });

  it("rejects paths escaping rootDir", () => {
    const root = makeTempRoot();
    const tree = {
      type: "root",
      children: [{ type: "code", meta: "file=../secret.txt", value: "" }],
    };

    expect(() => remarkCodeImport({ rootDir: root })(tree)).toThrow(
      /escapes rootDir/,
    );
  });

  it("rejects unsupported bracket line range syntax", () => {
    const root = makeTempRoot();
    fs.writeFileSync(path.join(root, "sample.ts"), "line 1\nline 2\n");
    const tree = {
      type: "root",
      children: [{ type: "code", meta: "file=sample.ts[1-2]", value: "" }],
    };

    expect(() => remarkCodeImport({ rootDir: root })(tree)).toThrow(
      /does not exist/,
    );
  });
});
