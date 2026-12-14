import { Router } from "express";
import { z } from "zod";
import { randomUUID } from "node:crypto";

import { cloudinary } from "../config/cloudinary.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

const MediaSchema = z.object({
  mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
  size: z
    .number()
    .int()
    .positive()
    .max(5 * 1024 * 1024),
});

router.post("/sign", requireAuth, (req, res) => {
  const result = MediaSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      error: "Invalid media type or size",
    });
    return;
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const folder = "lab6-exercises";
  const public_id = randomUUID();

  const params = {
    timestamp,
    folder,
    public_id,
    overwrite: false,
  };

  const signature = cloudinary.utils.api_sign_request(
    params,
    process.env.CLOUDINARY_API_SECRET!,
  );

  res.json({
    ...params,
    signature,
    apiKey: process.env.CLOUDINARY_API_KEY,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
  });
});

export default router;
