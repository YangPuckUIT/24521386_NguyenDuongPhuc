import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

interface Finding {
  file: string;
  line: number;
  rule: string;
}

export async function auditWcagButtons(root: string) {
  const findings: Finding[] = [];

  async function scan(dir: string) {
    const entries = await readdir(dir, {
      withFileTypes: true,
    });

    for (const entry of entries) {
      const path = join(dir, entry.name);

      if (entry.isSymbolicLink()) continue;

      if (entry.isDirectory()) {
        await scan(path);
        continue;
      }

      if (!/\.(tsx|jsx)$/.test(entry.name)) continue;

      const content = await readFile(path, "utf8");

      const report = (index: number, rule: string) => {
        findings.push({
          file: relative(root, path),
          line: content.slice(0, index).split("\n").length,
          rule,
        });
      };

      const clickableElements = /<(div|span)\b[^>]*\bonClick\s*=/gs;

      for (const match of content.matchAll(clickableElements)) {
        report(
          match.index,
          "Use semantic button instead of clickable div/span",
        );
      }

      const buttons = /<button\b([^>]*)>([\s\S]*?)<\/button>/g;

      for (const match of content.matchAll(buttons)) {
        const attributes = match[1];
        const body = match[2];

        const hasAriaLabel = /\baria-label(?:ledby)?\s*=/.test(attributes);

        const visibleText = body.replace(/<[^>]*>/g, "").trim();

        if (!hasAriaLabel && !visibleText) {
          report(match.index, "Button may be missing an accessible name");
        }
      }
    }
  }

  await scan(root);

  return {
    passed: findings.length === 0,
    violationCount: findings.length,
    findings,
  };
}
