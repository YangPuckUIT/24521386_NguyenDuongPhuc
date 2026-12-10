import test from "node:test";
import assert from "node:assert/strict";

import { createQueryEvidenceTelemetryTool } from "../src/agent/tools/queryEvidenceTelemetry.js";

const reelId = "6b1a1b69718ca559c1057106";

const mockTelemetry = Object.freeze({
  reelId,
  player: "Himass",
  stage: "Demo Stage B",
  verificationStatus: "demo",
  fps: 53.2,
  fpsStatus: "DESYNC",
  verticalRecoilDeg: 16.4,
  syncOffsetMs: 45,
});

test("Tool has correct name and read-only configuration", () => {
  const tool = createQueryEvidenceTelemetryTool();

  assert.equal(tool.name, "queryEvidenceTelemetry");
  assert.equal(tool.readOnlyHint, true);
  assert.equal(tool.annotations.readOnlyHint, true);
  assert.equal(tool.inputSchema.type, "object");
});

test("Tool returns structured telemetry", async () => {
  const tool = createQueryEvidenceTelemetryTool(async () => mockTelemetry);

  const result = await tool.execute({ reelId });

  assert.deepEqual(result.structuredContent, mockTelemetry);
  assert.equal(result.content[0].type, "text");
  assert.deepEqual(JSON.parse(result.content[0].text), mockTelemetry);
});

test("Tool passes the correct reel ID to provider", async () => {
  const tool = createQueryEvidenceTelemetryTool(async (id) => {
    assert.equal(id, reelId);
    return mockTelemetry;
  });

  await tool.execute({ reelId });
});

test("Invalid input is rejected before API execution", async () => {
  let called = false;

  const tool = createQueryEvidenceTelemetryTool(async () => {
    called = true;
    return mockTelemetry;
  });

  await assert.rejects(
    () => tool.execute({ reelId: "invalid" }),
    /Invalid tool input/,
  );

  assert.equal(called, false);
});

test("Tool rejects unexpected properties", async () => {
  const tool = createQueryEvidenceTelemetryTool(async () => mockTelemetry);

  await assert.rejects(
    () =>
      tool.execute({
        reelId,
        mutate: true,
      }),
    /Invalid tool input/,
  );
});

test("Tool handles missing evidence records", async () => {
  const tool = createQueryEvidenceTelemetryTool(async () => {
    throw new Error("Reel not found");
  });

  await assert.rejects(() => tool.execute({ reelId }), /Reel not found/);
});

test("Read-only execution does not modify telemetry", async () => {
  const before = JSON.stringify(mockTelemetry);

  const tool = createQueryEvidenceTelemetryTool(async () => mockTelemetry);

  await tool.execute({ reelId });

  assert.equal(JSON.stringify(mockTelemetry), before);
});
