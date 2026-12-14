import { beforeEach, describe, expect, it, vi } from "vitest";
import express from "express";
import request from "supertest";

vi.mock("../config/firebase.js", () => ({
  adminAuth: {
    verifyIdToken: vi.fn(),
  },
}));

import { adminAuth } from "../config/firebase.js";
import { requireAuth } from "./requireAuth.js";

const app = express();

app.get("/protected", requireAuth, (req, res) => {
  res.json({ uid: req.user?.uid });
});

describe("Firebase authentication middleware", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("returns 401 when token is missing", async () => {
    const response = await request(app).get("/protected");

    expect(response.status).toBe(401);
  });

  it("returns 401 for an invalid authorization scheme", async () => {
    const response = await request(app)
      .get("/protected")
      .set("Authorization", "Basic invalid");

    expect(response.status).toBe(401);
  });

  it("returns 401 for an invalid token", async () => {
    vi.mocked(adminAuth.verifyIdToken).mockRejectedValueOnce(
      new Error("Invalid token"),
    );

    const response = await request(app)
      .get("/protected")
      .set("Authorization", "Bearer invalid-token");

    expect(response.status).toBe(401);
  });

  it("allows a valid authenticated user", async () => {
    vi.mocked(adminAuth.verifyIdToken).mockResolvedValueOnce({
      uid: "user-001",
      sub: "user-001",
      aud: "test-project",
      iss: "test-issuer",
      iat: 1000,
      exp: 2000,
      auth_time: 1000,
      firebase: {
        identities: {},
        sign_in_provider: "password",
      },
    });

    const response = await request(app)
      .get("/protected")
      .set("Authorization", "Bearer valid-token");

    expect(response.status).toBe(200);
    expect(response.body.uid).toBe("user-001");
  });
});
