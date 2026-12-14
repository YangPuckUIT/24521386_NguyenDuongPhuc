import { Router } from "express";
import { Post } from "../models/Post.js";

const router = Router();

router.get("/", async (_req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 }).limit(100).lean();

  res.json(posts);
});

export default router;
