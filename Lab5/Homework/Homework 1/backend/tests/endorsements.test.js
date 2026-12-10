import { test, before, after } from "node:test";

import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

import mongoose from "mongoose";
import request from "supertest";

import app from "../src/app.js";
import { connectDatabase } from "../src/config/database.js";
import { Reel } from "../src/models/Reel.js";
import { AppealSignature } from "../src/models/AppealSignature.js";

let reelId;

before(async () => {
  await connectDatabase();

  assert.equal(mongoose.connection.name, "lab5_homework1_test");

  await Promise.all([Reel.init(), AppealSignature.init()]);

  const reel = await Reel.create({
    slug: `endorsement-test-${randomUUID()}`,
    title: "Endorsement Test Reel",
    description: "Automated test fixture",
    player: "Himass",
    stage: "Test Stage",
    videoUrl: "/videos/demo-01.mp4",
    endorsements: 0,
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
    if (reelId && mongoose.connection.name === "lab5_homework1_test") {
      await AppealSignature.deleteMany({
        reelId,
      });

      await Reel.findByIdAndDelete(reelId);
    }
  } finally {
    await mongoose.disconnect();
  }
});

test("Valid endorsement increments counter", async () => {
  const before = await Reel.findById(reelId);

  const response = await request(app)
    .patch(`/api/v2/reels/${reelId}/endorse`)
    .send({
      voterId: randomUUID(),
    });

  assert.equal(response.status, 200);

  assert.equal(response.body.data.endorsements, before.endorsements + 1);
});

test("Duplicate endorsement returns 409", async () => {
  const voterId = randomUUID();

  const first = await request(app)
    .patch(`/api/v2/reels/${reelId}/endorse`)
    .send({ voterId });

  assert.equal(first.status, 200);

  const second = await request(app)
    .patch(`/api/v2/reels/${reelId}/endorse`)
    .send({ voterId });

  assert.equal(second.status, 409);

  const reel = await Reel.findById(reelId);

  assert.equal(reel.endorsements, first.body.data.endorsements);
});

test("POST signatures shares duplicate protection", async () => {
  const voterId = randomUUID();

  const first = await request(app)
    .patch(`/api/v2/reels/${reelId}/endorse`)
    .send({ voterId });

  assert.equal(first.status, 200);

  const second = await request(app)
    .post(`/api/v2/reels/${reelId}/signatures`)
    .send({ voterId });

  assert.equal(second.status, 409);
});

test("Invalid voter ID returns 400", async () => {
  const response = await request(app)
    .patch(`/api/v2/reels/${reelId}/endorse`)
    .send({
      voterId: "invalid",
    });

  assert.equal(response.status, 400);
});

test("Missing voter ID returns 400", async () => {
  const response = await request(app)
    .patch(`/api/v2/reels/${reelId}/endorse`)
    .send({});

  assert.equal(response.status, 400);
});

test("Concurrent duplicate requests increment only once", async () => {
  const voterId = randomUUID();

  const before = await Reel.findById(reelId);

  const responses = await Promise.all(
    Array.from({ length: 5 }, () =>
      request(app).patch(`/api/v2/reels/${reelId}/endorse`).send({ voterId }),
    ),
  );

  const success = responses.filter((response) => response.status === 200);

  const conflicts = responses.filter((response) => response.status === 409);

  assert.equal(success.length, 1);
  assert.equal(conflicts.length, 4);

  const after = await Reel.findById(reelId);

  assert.equal(after.endorsements, before.endorsements + 1);
});

test("Concurrent unique voters preserve all increments", async () => {
  const before = await Reel.findById(reelId);

  const responses = await Promise.all(
    Array.from({ length: 5 }, () =>
      request(app).patch(`/api/v2/reels/${reelId}/endorse`).send({
        voterId: randomUUID(),
      }),
    ),
  );

  assert.ok(responses.every((response) => response.status === 200));

  const after = await Reel.findById(reelId);

  assert.equal(after.endorsements, before.endorsements + 5);
});

test("Signature count matches endorsement count", async () => {
  const reel = await Reel.findById(reelId);

  const signatures = await AppealSignature.countDocuments({ reelId });

  assert.equal(reel.endorsements, signatures);
});
