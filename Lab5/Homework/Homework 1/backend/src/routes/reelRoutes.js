import { Router } from "express";

import {
  getReels,
  getReelById,
  getReelTelemetry,
} from "../controllers/reelController.js";

const router = Router();

router.get("/", getReels);
router.get("/:id/telemetry", getReelTelemetry);
router.get("/:id", getReelById);

export default router;
