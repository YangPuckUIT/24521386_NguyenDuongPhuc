import test from "node:test";
import assert from "node:assert/strict";

import { createCompareBanTimelineTool } from "../src/agent/tools/compareBanTimeline.js";

import { createRateLimiter } from "../src/agent/rateLimiter.js";

const reelId = "6b1a1b69718ca559c1057106";

const mockTimeline = Object.freeze({
  reelId,
  player: "Himass",
  verificationStatus: "demo",
  handcamRecordedAt: null,
  officialBanAt: null,
  status: "insufficient_data",
  timeDifferenceMs: null,
});

test("Tool has correct name and read-only configuration", () => {
  const tool = createCompareBanTimelineTool();

  assert.equal(tool.name, "compareBanTimeline");
  assert.equal(tool.readOnlyHint, true);
  assert.equal(tool.annotations.readOnlyHint, true);
});

test("Tool returns structured timeline results", async () => {
  const tool = createCompareBanTimelineTool(async () => mockTimeline);

  const result = await tool.execute({ reelId });

  assert.equal(result.structuredContent.status, "insufficient_data");

  assert.equal(result.structuredContent.remainingRequests, 99);
});

test("Tool preserves missing evidence timestamps", async () => {
  const tool = createCompareBanTimelineTool(async () => mockTimeline);

  const result = await tool.execute({ reelId });

  assert.equal(result.structuredContent.officialBanAt, null);
  assert.equal(result.structuredContent.handcamRecordedAt, null);
  assert.equal(result.structuredContent.timeDifferenceMs, null);
});

test("Tool rejects invalid input before execution", async () => {
  let called = false;

  const tool = createCompareBanTimelineTool(async () => {
    called = true;
    return mockTimeline;
  });

  await assert.rejects(
    () => tool.execute({ reelId: "invalid" }),
    /Invalid tool input/,
  );

  assert.equal(called, false);
});

test("Tool rejects unexpected properties", async () => {
  const tool = createCompareBanTimelineTool(async () => mockTimeline);

  await assert.rejects(
    () =>
      tool.execute({
        reelId,
        fakeTimestamp: true,
      }),
    /Invalid tool input/,
  );
});

test("Rate limiter allows exactly 100 requests", () => {
  const limiter = createRateLimiter();

  for (let i = 0; i < 100; i++) {
    limiter.consume();
  }

  assert.equal(limiter.getRemaining(), 0);
});

test("Rate limiter rejects request 101", () => {
  const limiter = createRateLimiter();

  for (let i = 0; i < 100; i++) {
    limiter.consume();
  }

  assert.throws(() => limiter.consume(), /Rate limit exceeded/);
});

test("Rate limiter restores quota after 60 seconds", () => {
  let currentTime = 0;

  const limiter = createRateLimiter({
    now: () => currentTime,
  });

  for (let i = 0; i < 100; i++) {
    limiter.consume();
  }

  currentTime = 60_000;

  assert.equal(limiter.getRemaining(), 100);

  limiter.consume();

  assert.equal(limiter.getRemaining(), 99);
});

test("Rate-limited tool does not call API again", async () => {
  let calls = 0;

  const limiter = createRateLimiter();

  const tool = createCompareBanTimelineTool(async () => {
    calls++;
    return mockTimeline;
  }, limiter);

  for (let i = 0; i < 100; i++) {
    await tool.execute({ reelId });
  }

  await assert.rejects(() => tool.execute({ reelId }), /Rate limit exceeded/);

  assert.equal(calls, 100);
});

test("Read-only execution does not mutate timeline data", async () => {
  const before = JSON.stringify(mockTimeline);

  const tool = createCompareBanTimelineTool(async () => mockTimeline);

  await tool.execute({ reelId });

  assert.equal(JSON.stringify(mockTimeline), before);
});
