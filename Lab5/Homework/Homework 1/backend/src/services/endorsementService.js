import mongoose from "mongoose";
import { Reel } from "../models/Reel.js";
import { AppealSignature } from "../models/AppealSignature.js";

function createError(message, status) {
  const error = new Error(message);
  error.status = status;
  error.statusCode = status;
  return error;
}

export async function endorseReel(reelId, voterHash) {
  if (!mongoose.isObjectIdOrHexString(reelId)) {
    throw createError("Invalid reel ID", 400);
  }

  const session = await mongoose.startSession();

  let updatedReel;

  try {
    await session.withTransaction(async () => {
      const exists = await Reel.exists({
        _id: reelId,
      }).session(session);

      if (!exists) {
        throw createError("Reel not found", 404);
      }

      await AppealSignature.create(
        [
          {
            reelId,
            voterHash,
          },
        ],
        { session },
      );

      updatedReel = await Reel.findByIdAndUpdate(
        reelId,
        {
          $inc: {
            endorsements: 1,
          },
        },
        {
          new: true,
          runValidators: true,
          session,
        },
      );

      if (!updatedReel) {
        throw createError("Reel not found", 404);
      }
    });

    return updatedReel;
  } catch (error) {
    if (error.code === 11000) {
      throw createError("You have already endorsed this reel", 409);
    }

    throw error;
  } finally {
    await session.endSession();
  }
}
