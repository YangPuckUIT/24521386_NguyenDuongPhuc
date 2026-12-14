import type { Post } from "../types/post";

export function mergePostDelta(posts: Post[], incoming: Post): Post[] {
  const exists = posts.some((post) => post._id === incoming._id);

  if (exists) {
    return posts.map((post) => (post._id === incoming._id ? incoming : post));
  }

  return [incoming, ...posts];
}
