import { toolInputSchemas, validateToolInput } from "../toolSchemas.js";

import { fetchTelemetry } from "../../services/telemetryService.js";
import { createRateLimiter } from "../rateLimiter.js";

export function createQueryEvidenceTelemetryTool(
  telemetryProvider = fetchTelemetry,
  rateLimiter = createRateLimiter(),
) {
  return {
    name: "queryEvidenceTelemetry",

    description:
      "Inspect evidence telemetry including FPS status, vertical recoil angle, and synchronization offset.",

    inputSchema: toolInputSchemas.queryEvidenceTelemetry,

    readOnlyHint: true,

    annotations: {
      readOnlyHint: true,
    },

    execute: async (input) => {
      const { reelId } = validateToolInput("queryEvidenceTelemetry", input);

      rateLimiter.consume();

      const telemetry = await telemetryProvider(reelId);

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(telemetry, null, 2),
          },
        ],
        structuredContent: telemetry,
      };
    },
  };
}

export const queryEvidenceTelemetryTool = createQueryEvidenceTelemetryTool();
