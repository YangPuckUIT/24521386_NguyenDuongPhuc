import test from "node:test";
import assert from "node:assert/strict";

import {
  validateToolInput,
  toolInputSchemas,
} from "../src/agent/toolSchemas.js";

const reelId = "6b1a1b69718ca559c1057106";

const validAppeal = {
  reelId,
  verifiedData: {
    fps: 60,
    verticalRecoilDeg: 14.2,
    syncOffsetMs: 0,
    summary: "Demonstration telemetry review.",
  },
};

test("Accept valid telemetry input", () => {
  assert.deepEqual(validateToolInput("queryEvidenceTelemetry", { reelId }), {
    reelId,
  });
});

test("Accept valid timeline input", () => {
  assert.deepEqual(validateToolInput("compareBanTimeline", { reelId }), {
    reelId,
  });
});

test("Reject invalid reel ID", () => {
  assert.throws(() =>
    validateToolInput("queryEvidenceTelemetry", {
      reelId: "invalid-id",
    }),
  );
});

test("Reject missing reel ID", () => {
  assert.throws(() => validateToolInput("compareBanTimeline", {}));
});

test("Reject unexpected properties", () => {
  assert.throws(() =>
    validateToolInput("queryEvidenceTelemetry", {
      reelId,
      bypassConsent: true,
    }),
  );
});

test("Accept valid appeal payload", () => {
  assert.deepEqual(
    validateToolInput("draftCommunityAppeal", validAppeal),
    validAppeal,
  );
});

test("Reject negative FPS", () => {
  assert.throws(() =>
    validateToolInput("draftCommunityAppeal", {
      ...validAppeal,
      verifiedData: {
        ...validAppeal.verifiedData,
        fps: -10,
      },
    }),
  );
});

test("Reject string FPS", () => {
  assert.throws(() =>
    validateToolInput("draftCommunityAppeal", {
      ...validAppeal,
      verifiedData: {
        ...validAppeal.verifiedData,
        fps: "60",
      },
    }),
  );
});

test("Reject oversized appeal summary", () => {
  assert.throws(() =>
    validateToolInput("draftCommunityAppeal", {
      ...validAppeal,
      verifiedData: {
        ...validAppeal.verifiedData,
        summary: "a".repeat(1001),
      },
    }),
  );
});

test("Reject unexpected nested properties", () => {
  assert.throws(() =>
    validateToolInput("draftCommunityAppeal", {
      ...validAppeal,
      verifiedData: {
        ...validAppeal.verifiedData,
        approved: true,
      },
    }),
  );
});

test("Reject unknown tool", () => {
  assert.throws(() => validateToolInput("unknownTool", { reelId }));
});

test("Generate strict JSON schemas for all tools", () => {
  assert.equal(Object.keys(toolInputSchemas).length, 3);

  for (const schema of Object.values(toolInputSchemas)) {
    assert.equal(schema.type, "object");
    assert.equal(schema.additionalProperties, false);
  }
});
