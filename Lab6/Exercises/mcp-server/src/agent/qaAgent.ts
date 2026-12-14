import "dotenv/config";

import { ToolLoopAgent, stepCountIs } from "ai";
import { google } from "@ai-sdk/google";

import { scanSecretsTool, auditWcagTool, applyPatchTool } from "./mcpTools.js";

if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
  throw new Error("Missing Gemini API key");
}

const qaAgent = new ToolLoopAgent({
  model: google(process.env.GEMINI_MODEL || "gemini-3.5-flash-lite"),

  instructions: `
    You are a web development QA agent.

    Rules:
    - Run both security and accessibility audits.
    - Never expose credentials.
    - Report actual findings only.
    - Propose patches only when necessary.
    - Never retry a rejected patch.
    - Do not claim full WCAG compliance.
    - Keep the final report concise.
  `,

  tools: {
    scanSecrets: scanSecretsTool,
    auditWcag: auditWcagTool,
    applyPatch: applyPatchTool,
  },

  stopWhen: stepCountIs(15),
  maxRetries: 3,
});

const prompt =
  process.argv.slice(2).join(" ") ||
  "Audit the project for security and accessibility issues.";

try {
  console.log("Lab 6 QA Agent started\n");

  const result = await qaAgent.generate({
    prompt,
  });

  console.log("\n--- QA REPORT ---");
  console.log(result.text);
  console.log("\nTotal steps:", result.steps.length);
} catch (error) {
  console.error("Agent execution failed:", error);
  process.exitCode = 1;
}
