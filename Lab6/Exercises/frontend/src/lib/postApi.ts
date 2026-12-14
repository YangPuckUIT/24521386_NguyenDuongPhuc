import { z } from "zod";
import { API_URL, authenticatedFetch } from "./api";
import { PostSchema } from "../types/post";

export async function getPosts() {
  const response = await fetch(`${API_URL}/api/v2/posts`);

  if (!response.ok) {
    throw new Error("Unable to load posts");
  }

  return z.array(PostSchema).parse(await response.json());
}

export async function createPost(caption: string, mediaUrl: string) {
  const response = await authenticatedFetch("/api/v2/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      caption,
      mediaUrl,
    }),
  });

  if (!response.ok) {
    throw new Error("Unable to create post");
  }

  return PostSchema.parse(await response.json());
}
