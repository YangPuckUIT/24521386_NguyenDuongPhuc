import { describe, expect, it } from "vitest";
import { mergePostDelta } from "./postDelta";
import type { Post } from "../types/post";

const post: Post = {
  _id: "post-001",
  authorUid: "user-001",
  username: "Test User",
  caption: "Test evidence",
  mediaUrl: "",
  createdAt: "2026-12-14T10:00:00.000Z",
};

describe("mergePostDelta", () => {
  it("adds a new post to an empty feed", () => {
    expect(mergePostDelta([], post)).toEqual([post]);
  });

  it("prevents duplicate posts", () => {
    expect(mergePostDelta([post], post)).toHaveLength(1);
  });

  it("updates an existing post", () => {
    const updated = { ...post, caption: "Updated evidence" };

    expect(mergePostDelta([post], updated)).toEqual([updated]);
  });

  it("prepends a new post", () => {
    const incoming = { ...post, _id: "post-002" };

    expect(mergePostDelta([post], incoming)).toEqual([incoming, post]);
  });

  it("does not mutate the original feed", () => {
    const original = [post];
    const incoming = { ...post, _id: "post-002" };

    mergePostDelta(original, incoming);

    expect(original).toEqual([post]);
  });
});
