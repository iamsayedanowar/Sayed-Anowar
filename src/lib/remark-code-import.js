import fs from "node:fs";
import path from "node:path";
import { visit } from "unist-util-visit";

function stripIndent(str) {
  const match = str.match(/^[ \t]*(?=\S)/gm);
  if (!match) return str;
  const indent = Math.min(...match.map((el) => el.length));
  const regex = new RegExp("^[ \\t]{" + indent + "}", "gm");
  return indent > 0 ? str.replace(regex, "") : str;
}

function extractLines(
  content,
  fromLine,
  hasDash,
  toLine,
  preserveTrailingNewline = false,
) {
  const lines = content.split(/\r?\n/);
  const start = fromLine || 1;

  let end;
  if (fromLine !== undefined && !hasDash) {
    end = start;
  } else if (toLine) {
    end = toLine;
  } else if (lines[lines.length - 1] === "" && !preserveTrailingNewline) {
    end = lines.length - 1;
  } else {
    end = lines.length;
  }

  return lines.slice(start - 1, end).join("\n");
}

export function remarkCodeImport(options = {}) {
  const rootDir = options.rootDir || path.join(process.cwd(), "src");

  if (!path.isAbsolute(rootDir)) {
    throw new Error(`"rootDir" has to be an absolute path`);
  }

  const resolvedRoot = path.resolve(/*turbopackIgnore: true*/ rootDir);

  return function transformer(tree) {
    const codes = [];

    visit(tree, "code", (node, index, parent) => {
      codes.push([node, index, parent]);
    });

    for (const [node] of codes) {
      const fileMeta = (node.meta || "")
        .split(" ")
        .find((_meta) => _meta.startsWith("file="));

      if (!fileMeta) {
        continue;
      }

      const res =
        /^file=(?<path>.+?)(?:#L(?<from>\d+)(?<dash>-)?(?:L(?<to>\d+))?)?$/.exec(
          fileMeta,
        );
      if (!res || !res.groups || !res.groups.path) {
        throw new Error(`Unable to parse file path ${fileMeta}`);
      }
      const filePath = res.groups.path;
      const fromLine = res.groups.from ? Number(res.groups.from) : undefined;
      const hasDash = Boolean(res.groups.dash);
      const toLine = res.groups.to ? Number(res.groups.to) : undefined;

      const normalizedFilePath = filePath
        .replace(/^@\//, "")
        .replace(/^~\//, "");
      const fileAbsPath = path.resolve(resolvedRoot, normalizedFilePath);
      const relativePath = path.relative(resolvedRoot, fileAbsPath);
      if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
        throw new Error(`File path ${filePath} escapes rootDir`);
      }

      if (!fs.existsSync(/*turbopackIgnore: true*/ fileAbsPath)) {
        throw new Error(`File ${fileAbsPath} does not exist`);
      }

      const fileContent = fs.readFileSync(
        /*turbopackIgnore: true*/ fileAbsPath,
        "utf8",
      );
      node.value = extractLines(fileContent, fromLine, hasDash, toLine);
      node.value = stripIndent(node.value);
    }
  };
}
