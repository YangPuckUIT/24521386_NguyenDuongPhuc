import { z } from "zod";

const reelIdSchema = z.string().regex(/^[a-fA-F0-9]{24}$/, "Invalid reel ID");

export const queryEvidenceTelemetrySchema = z
  .object({
    reelId: reelIdSchema,
  })
  .strict();

export const compareBanTimelineSchema = z
  .object({
    reelId: reelIdSchema,
  })
  .strict();

export const verifiedDataSchema = z
  .object({
    fps: z.number().finite().min(0).max(1000),
    verticalRecoilDeg: z.number().finite().min(-360).max(360),
    syncOffsetMs: z.number().finite(),
    summary: z.string().trim().min(1).max(1000),
  })
  .strict();

export const draftCommunityAppealSchema = z
  .object({
    reelId: reelIdSchema,
    verifiedData: verifiedDataSchema,
  })
  .strict();

export const toolSchemas = Object.freeze({
  queryEvidenceTelemetry: queryEvidenceTelemetrySchema,
  compareBanTimeline: compareBanTimelineSchema,
  draftCommunityAppeal: draftCommunityAppealSchema,
});

export const toolInputSchemas = Object.freeze(
  Object.fromEntries(
    Object.entries(toolSchemas).map(([name, schema]) => [
      name,
      z.toJSONSchema(schema),
    ]),
  ),
);

export function validateToolInput(toolName, input) {
  if (!Object.hasOwn(toolSchemas, toolName)) {
    throw new Error(`Unknown tool: ${toolName}`);
  }

  const result = toolSchemas[toolName].safeParse(input);

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => {
        const path = issue.path.join(".") || "input";
        return `${path}: ${issue.message}`;
      })
      .join("; ");

    throw new Error(`Invalid tool input: ${details}`);
  }

  return result.data;
}
