import { toolInputSchemas, validateToolInput } from "../toolSchemas.js";

import { createRateLimiter } from "../rateLimiter.js";
import { queryBanLog } from "../../services/timelineService.js";

export function createCompareBanTimelineTool(
  timelineProvider = queryBanLog,
  rateLimiter = createRateLimiter(),
) {
  return {
    name: "compareBanTimeline",

    description:
      "Compare official server ban timestamps against handcam evidence timestamps. Report insufficient data when verified records are unavailable.",

    inputSchema: toolInputSchemas.compareBanTimeline,

    readOnlyHint: true,

    annotations: {
      readOnlyHint: true,
    },

    execute: async (input) => {
      const { reelId } = validateToolInput("compareBanTimeline", input);

      rateLimiter.consume();

      const timeline = await timelineProvider(reelId);

      const result = {
        ...timeline,
        remainingRequests: rateLimiter.getRemaining(),
        rateLimit: {
          maxRequests: 100,
          windowSeconds: 60,
        },
      };

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result, null, 2),
          },
        ],
        structuredContent: result,
      };
    },
  };
}

export const compareBanTimelineTool = createCompareBanTimelineTool();
