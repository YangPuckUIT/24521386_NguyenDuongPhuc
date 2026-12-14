import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { execFileSync } from "node:child_process";

export interface Finding {
  file: string;
  line: number;
  rule: string;
}

const rules = [
  {
    name: "Hardcoded secret",
    pattern:
      /(?:api[_-]?secret|password|private[_-]?key|secret[_-]?key|api[_-]?key|token)\s*[:=]\s*["'][^"']{8,}["']/i,
  },
  {
    name: "Private key",
    pattern: /-----BEGIN (?:RSA |EC )?PRIVATE KEY-----/,
  },
  {
    name: "Hardcoded MongoDB credentials",
    pattern: /mongodb(?:\+srv)?:\/\/[^:\s]+:[^@\s]+@/,
  },
  {
    name: "Legacy Heroku URL",
    pattern: /https?:\/\/[\w-]+\.herokuapp\.com/,
  },
];

export async function checkEnvLeaks(root: string) {
  const findings: Finding[] = [];

  async function scan(dir: string) {
    const entries = await readdir(dir, {
      withFileTypes: true,
    });

    for (const entry of entries) {
      const path = join(dir, entry.name);

      if (entry.isSymbolicLink()) continue;

      if (entry.isDirectory()) {
        if (
          ![
            "node_modules",
            ".git",
            "dist",
            "coverage",
            "test-results",
            "playwright-report",
          ].includes(entry.name)
        ) {
          await scan(path);
        }

        continue;
      }

      const file = relative(root, path);

      if (
        entry.name === ".env" ||
        (entry.name.startsWith(".env.") && entry.name !== ".env.example") ||
        entry.name === "serviceAccountKey.json"
      ) {
        let ignored = false;

        try {
          execFileSync("git", ["check-ignore", "-q", path], {
            cwd: root,
            stdio: "ignore",
          });

          ignored = true;
        } catch {
          ignored = false;
        }

        if (!ignored) {
          findings.push({
            file,
            line: 1,
            rule: "Sensitive file is not ignored by Git",
          });
        }

        continue;
      }

      if (!/\.(ts|tsx|js|jsx|json)$/.test(entry.name)) {
        continue;
      }

      if (entry.name === "package-lock.json") continue;

      const content = await readFile(path, "utf8");

      content.split(/\r?\n/).forEach((line, index) => {
        for (const rule of rules) {
          if (rule.pattern.test(line)) {
            findings.push({
              file,
              line: index + 1,
              rule: rule.name,
            });
          }
        }
      });
    }
  }

  await scan(root);

  return {
    passed: findings.length === 0,
    violationCount: findings.length,
    findings,
  };
}
