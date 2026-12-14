import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { mkdtempSync, writeFileSync, rmSync } from "node:fs";

import { tmpdir } from "node:os";
import { join } from "node:path";

import { checkEnvLeaks } from "./checkEnvLeaks.js";
import { auditWcagButtons } from "./auditWcagButtons.js";

let directory: string;

beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), "lab6-audit-"));
});

afterEach(() => {
  rmSync(directory, { recursive: true, force: true });
});

describe("Secret scanner", () => {
  it("passes clean source code", async () => {
    writeFileSync(
      join(directory, "clean.ts"),
      'export const title = "Evidence Feed";',
    );

    const result = await checkEnvLeaks(directory);

    expect(result.passed).toBe(true);
    expect(result.violationCount).toBe(0);
  });

  it("detects a planted fake secret", async () => {
    writeFileSync(
      join(directory, "unsafe.ts"),
      'const apiSecret = "FAKE_SECRET_FOR_TEST_ONLY";',
    );

    const result = await checkEnvLeaks(directory);

    expect(result.passed).toBe(false);
    expect(result.violationCount).toBeGreaterThan(0);
  });
});

describe("Accessibility scanner", () => {
  it("accepts a semantic named button", async () => {
    writeFileSync(
      join(directory, "Clean.tsx"),
      '<button type="button">Publish</button>',
    );

    const result = await auditWcagButtons(directory);

    expect(result.passed).toBe(true);
    expect(result.violationCount).toBe(0);
  });

  it("detects a clickable div", async () => {
    writeFileSync(
      join(directory, "Unsafe.tsx"),
      "<div onClick={handleClick}>Publish</div>",
    );

    const result = await auditWcagButtons(directory);

    expect(result.passed).toBe(false);
    expect(result.violationCount).toBeGreaterThan(0);
  });

  it("detects an unnamed icon button", async () => {
    writeFileSync(
      join(directory, "IconButton.tsx"),
      "<button><svg /></button>",
    );

    const result = await auditWcagButtons(directory);

    expect(result.passed).toBe(false);
    expect(result.violationCount).toBeGreaterThan(0);
  });
});
