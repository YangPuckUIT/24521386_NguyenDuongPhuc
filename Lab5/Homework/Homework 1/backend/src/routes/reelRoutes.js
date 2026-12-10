import { Router } from "express";

import {
  getReels,
  getReelById,
  getReelTelemetry,
} from "../controllers/reelController.js";

import { endorse } from "../controllers/endorsementController.js";

const router = Router();

router.get("/", getReels);
router.get("/:id/telemetry", getReelTelemetry);
router.get("/:id", getReelById);

router.patch("/:id/endorse", endorse);
router.post("/:id/signatures", endorse);

export default router;
