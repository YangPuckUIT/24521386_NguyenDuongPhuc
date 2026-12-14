import { describe, expect, it } from "vitest";
import { LoginSchema, RegisterSchema } from "./auth";
import { PostSchema } from "./post";

describe("Authentication validation", () => {
  it("accepts valid login credentials", () => {
    expect(
      LoginSchema.safeParse({
        email: "student@example.com",
        password: "example123",
      }).success,
    ).toBe(true);
  });

  it("rejects an invalid email", () => {
    expect(
      LoginSchema.safeParse({
        email: "invalid-email",
        password: "example123",
      }).success,
    ).toBe(false);
  });

  it("rejects a short password", () => {
    expect(
      LoginSchema.safeParse({
        email: "student@example.com",
        password: "123",
      }).success,
    ).toBe(false);
  });

  it("rejects an empty username", () => {
    expect(
      RegisterSchema.safeParse({
        username: "",
        email: "student@example.com",
        password: "example123",
      }).success,
    ).toBe(false);
  });
});

describe("Post validation", () => {
  const validPost = {
    _id: "post-001",
    authorUid: "user-001",
    username: "Test User",
    caption: "Evidence description",
    mediaUrl: "",
    createdAt: "2026-12-14T10:00:00.000Z",
  };

  it("accepts a valid post", () => {
    expect(PostSchema.safeParse(validPost).success).toBe(true);
  });

  it("rejects an empty caption", () => {
    expect(
      PostSchema.safeParse({
        ...validPost,
        caption: "",
      }).success,
    ).toBe(false);
  });

  it("rejects an oversized caption", () => {
    expect(
      PostSchema.safeParse({
        ...validPost,
        caption: "a".repeat(1001),
      }).success,
    ).toBe(false);
  });

  it("rejects an invalid media URL", () => {
    expect(
      PostSchema.safeParse({
        ...validPost,
        mediaUrl: "invalid-url",
      }).success,
    ).toBe(false);
  });

  it("rejects an invalid timestamp", () => {
    expect(
      PostSchema.safeParse({
        ...validPost,
        createdAt: "invalid-date",
      }).success,
    ).toBe(false);
  });
});
