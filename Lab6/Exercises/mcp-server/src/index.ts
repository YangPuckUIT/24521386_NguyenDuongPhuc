import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";

import { z } from "zod/v4";
import { fileURLToPath } from "node:url";

import { checkEnvLeaks } from "./tools/checkEnvLeaks.js";
import { auditWcagButtons } from "./tools/auditWcagButtons.js";

const root = fileURLToPath(new URL("../../", import.meta.url));

const server = new McpServer({
  name: "lab6-audit-server",
  version: "2.0.0",
});

const OutputSchema = z.object({
  passed: z.boolean(),
  violationCount: z.number(),
  findings: z.array(
    z.object({
      file: z.string(),
      line: z.number(),
      rule: z.string(),
    }),
  ),
});

type AuditResult = z.infer<typeof OutputSchema>;

function formatResult(result: AuditResult) {
  return {
    isError: !result.passed,
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(result, null, 2),
      },
    ],
    structuredContent: result,
  };
}

function formatError(error: unknown) {
  console.error("Audit failed:", error);

  return {
    isError: true,
    content: [
      {
        type: "text" as const,
        text: "Unable to complete audit",
      },
    ],
  };
}

server.registerTool(
  "check_env_leaks",
  {
    description: "Detect hardcoded secrets and unsafe env files",
    inputSchema: z.object({}),
    outputSchema: OutputSchema,
    annotations: {
      readOnlyHint: true,
    },
  },
  async () => {
    try {
      console.error("Running secret audit");

      return formatResult(await checkEnvLeaks(root));
    } catch (error) {
      return formatError(error);
    }
  },
);

server.registerTool(
  "audit_wcag_buttons",
  {
    description: "Detect inaccessible frontend buttons",
    inputSchema: z.object({}),
    outputSchema: OutputSchema,
    annotations: {
      readOnlyHint: true,
    },
  },
  async () => {
    try {
      console.error("Running accessibility audit");

      return formatResult(await auditWcagButtons(`${root}/frontend/src`));
    } catch (error) {
      return formatError(error);
    }
  },
);

const transport = new StdioServerTransport();

await server.connect(transport);

console.error("Lab 6 MCP Audit Server started");
