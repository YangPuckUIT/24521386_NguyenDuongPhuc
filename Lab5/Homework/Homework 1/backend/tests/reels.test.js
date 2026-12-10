import { test, before, after } from "node:test";

import assert from "node:assert/strict";
import mongoose from "mongoose";
import request from "supertest";

import app from "../src/app.js";
import { connectDatabase } from "../src/config/database.js";
import { Reel } from "../src/models/Reel.js";

const prefix = `api-test-${new mongoose.Types.ObjectId()}`;

let reelId;

before(async () => {
  await connectDatabase();

  assert.equal(mongoose.connection.name, "lab5_homework1_test");

  const reel = await Reel.create({
    slug: `${prefix}-01`,
    title: "API Test Reel",
    description: "Automated test fixture",
    player: "Himass",
    stage: prefix,
    videoUrl: "/videos/demo-01.mp4",
    telemetry: {
      fps: 60,
      verticalRecoilDeg: 14.2,
      syncOffsetMs: 0,
    },
    verificationStatus: "demo",
  });

  reelId = reel._id.toString();
});

after(async () => {
  try {
    if (mongoose.connection.name === "lab5_homework1_test") {
      await Reel.deleteMany({
        stage: prefix,
      });
    }
  } finally {
    await mongoose.disconnect();
  }
});

test("GET /api/health returns 200", async () => {
  const response = await request(app).get("/api/health");

  assert.equal(response.status, 200);
});

test("GET /api/v2/reels returns pagination", async () => {
  const response = await request(app).get("/api/v2/reels");

  assert.equal(response.status, 200);
  assert.ok(Array.isArray(response.body.data));
  assert.ok(response.body.pagination);
});

test("Player filter returns matching reels", async () => {
  const response = await request(app)
    .get("/api/v2/reels")
    .query({ player: "Himass" });

  assert.equal(response.status, 200);

  assert.ok(response.body.data.every((reel) => reel.player === "Himass"));
});

test("Stage filter returns matching reels", async () => {
  const response = await request(app)
    .get("/api/v2/reels")
    .query({ stage: prefix });

  assert.equal(response.status, 200);
  assert.equal(response.body.data.length, 1);
  assert.equal(response.body.data[0].stage, prefix);
});

test("Pagination respects limit", async () => {
  const response = await request(app)
    .get("/api/v2/reels")
    .query({ page: 1, limit: 1 });

  assert.equal(response.status, 200);
  assert.equal(response.body.data.length, 1);
});

test("Invalid player returns 400", async () => {
  const response = await request(app)
    .get("/api/v2/reels")
    .query({ player: "invalid" });

  assert.equal(response.status, 400);
});

test("Invalid page returns 400", async () => {
  const response = await request(app).get("/api/v2/reels").query({ page: 0 });

  assert.equal(response.status, 400);
});

test("Valid reel ID returns reel details", async () => {
  const response = await request(app).get(`/api/v2/reels/${reelId}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.data._id, reelId);
});

test("Invalid reel ID returns 400", async () => {
  const response = await request(app).get("/api/v2/reels/invalid-id");

  assert.equal(response.status, 400);
});

test("Missing reel returns 404", async () => {
  const missingId = new mongoose.Types.ObjectId();

  const response = await request(app).get(`/api/v2/reels/${missingId}`);

  assert.equal(response.status, 404);
});

test("Telemetry endpoint returns metrics", async () => {
  const response = await request(app).get(`/api/v2/reels/${reelId}/telemetry`);

  assert.equal(response.status, 200);
  assert.equal(response.body.data.telemetry.fps, 60);
});

test("Unknown route returns 404", async () => {
  const response = await request(app).get("/api/unknown");

  assert.equal(response.status, 404);
});
