import { Router } from "express";
import { z } from "zod";
import { randomUUID } from "node:crypto";

import { cloudinary } from "../config/cloudinary.js";
import { requireAuth } from "../middleware/requireAuth.js";

import { createHash } from "node:crypto";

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

  const owner = createHash("sha256").update(req.user!.uid).digest("hex");

  const public_id = `${owner}-${randomUUID()}`;

  const params = {
    timestamp,
    folder,
    public_id,
    overwrite: false,
    allowed_formats: "jpg,jpeg,png,webp",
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
