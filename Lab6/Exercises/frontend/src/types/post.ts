import { z } from "zod";

export const PostSchema = z.object({
  _id: z.string(),
  authorUid: z.string(),
  username: z.string(),
  caption: z.string().min(1).max(1000),
  mediaUrl: z.union([z.string().url(), z.literal("")]),
  createdAt: z.string().datetime(),
});

export type Post = z.infer<typeof PostSchema>;

export interface PostProps {
  post: Post;
}

export interface StoryProps {
  id: string;
  username: string;
  imageUrl: string;
}
