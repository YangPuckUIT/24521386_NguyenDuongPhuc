import { Router } from "express";
import { z } from "zod";

import { Post } from "../models/Post.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { pusher } from "../config/pusher.js";

import { verifyMedia } from "../config/mediaSecurity.js";

const router = Router();

const CreatePostSchema = z.object({
  caption: z.string().trim().min(1).max(1000),
  mediaUrl: z
    .string()
    .url()
    .refine((value) => {
      const url = new URL(value);

      return (
        url.protocol === "https:" &&
        url.hostname === "res.cloudinary.com" &&
        url.pathname.startsWith(
          `/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload/`,
        )
      );
    }),
});

router.get("/", async (_req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 }).limit(100).lean();

  res.json(posts);
});

router.post("/", requireAuth, async (req, res) => {
  const result = CreatePostSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      error: "Invalid post data",
    });
    return;
  }

  const user = req.user!;

  const validMedia = await verifyMedia(result.data.mediaUrl, user.uid);

  if (!validMedia) {
    res.status(400).json({
      error: "Invalid or unauthorized media",
    });
    return;
  }

  const post = await Post.create({
    authorUid: user.uid,
    username: user.name || user.email || "Member",
    caption: result.data.caption,
    mediaUrl: result.data.mediaUrl,
  });

  const payload = post.toJSON();

  try {
    await pusher.trigger("evidence-feed", "post-created", payload);
  } catch (error) {
    console.error("Pusher event failed:", error);
  }

  res.status(201).json(payload);
});

export default router;
