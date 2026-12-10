import test from "node:test";
import assert from "node:assert/strict";

import {
  getTelemetryStatus,
  getFrameRatePercentage,
  formatMetric,
} from "../src/utils/telemetry.js";

test("60 FPS is NOMINAL", () => {
  assert.equal(getTelemetryStatus(60), "NOMINAL");
});

test("59.4 FPS is NOMINAL", () => {
  assert.equal(getTelemetryStatus(59.4), "NOMINAL");
});

test("59.3 FPS is MARGINAL", () => {
  assert.equal(getTelemetryStatus(59.3), "MARGINAL");
});

test("55 FPS is MARGINAL", () => {
  assert.equal(getTelemetryStatus(55), "MARGINAL");
});

test("54.9 FPS is DESYNC", () => {
  assert.equal(getTelemetryStatus(54.9), "DESYNC");
});

test("Invalid FPS is UNKNOWN", () => {
  assert.equal(getTelemetryStatus(-1), "UNKNOWN");
  assert.equal(getTelemetryStatus(NaN), "UNKNOWN");
});

test("60 FPS produces 100 percent", () => {
  assert.equal(getFrameRatePercentage(60), 100);
});

test("30 FPS produces 50 percent", () => {
  assert.equal(getFrameRatePercentage(30), 50);
});

test("Frame rate percentage stays within bounds", () => {
  assert.equal(getFrameRatePercentage(120), 100);
  assert.equal(getFrameRatePercentage(-10), 0);
});

test("Metric formatting uses decimal precision", () => {
  assert.equal(formatMetric(14.25, 1), "14.3");
});

test("Invalid metric returns fallback", () => {
  assert.equal(formatMetric(undefined), "—");
});
