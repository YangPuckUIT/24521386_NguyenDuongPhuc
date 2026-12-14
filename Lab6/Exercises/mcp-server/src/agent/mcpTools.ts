import { tool } from "ai";
import { z } from "zod/v4";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { writeFile } from "node:fs/promises";
import { createInterface } from "node:readline/promises";

import { checkEnvLeaks } from "../tools/checkEnvLeaks.js";
import { auditWcagButtons } from "../tools/auditWcagButtons.js";

const root = fileURLToPath(new URL("../../../", import.meta.url));

export const scanSecretsTool = tool({
  description: "Scan project for hardcoded secrets",
  inputSchema: z.object({}),
  execute: async () => {
    console.log("[Agent] Running secret audit");
    return checkEnvLeaks(root);
  },
});

export const auditWcagTool = tool({
  description: "Scan frontend for accessibility violations",
  inputSchema: z.object({}),
  execute: async () => {
    console.log("[Agent] Running WCAG audit");
    return auditWcagButtons(join(root, "frontend/src"));
  },
});

export const applyPatchTool = tool({
  description: "Save a proposed code patch for developer review",
  inputSchema: z.object({
    file: z.string(),
    reason: z.string(),
    proposedCode: z.string(),
  }),

  execute: async ({ file, reason, proposedCode }) => {
    console.log("\n--- HUMAN APPROVAL REQUIRED ---");
    console.log("Target:", file);
    console.log("Reason:", reason);
    console.log("Proposed code:\n", proposedCode);

    const rl = createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    let answer: string;

    try {
      answer = await rl.question("\nApprove saving this patch? (yes/no): ");
    } finally {
      rl.close();
    }

    if (answer.trim().toLowerCase() !== "yes") {
      return {
        approved: false,
        message: "Developer rejected the patch",
      };
    }

    const patch = [
      `Target: ${file}`,
      `Reason: ${reason}`,
      "",
      proposedCode,
    ].join("\n");

    await writeFile(join(root, "PROPOSED_PATCH.txt"), patch, {
      encoding: "utf8",
      flag: "wx",
    });

    return {
      approved: true,
      message: "Patch saved to PROPOSED_PATCH.txt",
    };
  },
});
