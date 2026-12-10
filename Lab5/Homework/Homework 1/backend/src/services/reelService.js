import mongoose from "mongoose";
import { Reel } from "../models/Reel.js";

function createError(message, status) {
  const error = new Error(message);
  error.status = status;
  error.statusCode = status;
  return error;
}

export async function getReels(query = {}) {
  const { player, stage, page = "1", limit = "10" } = query;

  const pageNumber = Number(page);
  const limitNumber = Number(limit);

  if (
    !Number.isSafeInteger(pageNumber) ||
    pageNumber < 1 ||
    !Number.isSafeInteger(limitNumber) ||
    limitNumber < 1 ||
    limitNumber > 100
  ) {
    throw createError("Invalid pagination parameters", 400);
  }

  const filter = {};

  if (player !== undefined) {
    if (!["Himass", "TanVuu"].includes(player)) {
      throw createError("Invalid player", 400);
    }

    filter.player = player;
  }

  if (stage !== undefined) {
    if (typeof stage !== "string" || !stage.trim()) {
      throw createError("Invalid stage", 400);
    }

    filter.stage = stage.trim();
  }

  const skip = (pageNumber - 1) * limitNumber;

  if (!Number.isSafeInteger(skip)) {
    throw createError("Invalid page number", 400);
  }

  const [reels, total] = await Promise.all([
    Reel.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limitNumber)
      .lean(),

    Reel.countDocuments(filter),
  ]);

  return {
    data: reels,
    pagination: {
      page: pageNumber,
      limit: limitNumber,
      total,
      totalPages: Math.ceil(total / limitNumber),
    },
  };
}

export async function getReelById(id) {
  if (!mongoose.isObjectIdOrHexString(id)) {
    throw createError("Invalid reel ID", 400);
  }

  const reel = await Reel.findById(id).lean();

  if (!reel) {
    throw createError("Reel not found", 404);
  }

  return reel;
}

export async function getReelTelemetry(id) {
  const reel = await getReelById(id);

  return {
    reelId: reel._id,
    player: reel.player,
    stage: reel.stage,
    telemetry: reel.telemetry,
    verificationStatus: reel.verificationStatus,
  };
}
