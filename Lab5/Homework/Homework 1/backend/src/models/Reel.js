import mongoose from "mongoose";

const telemetrySchema = new mongoose.Schema(
  {
    fps: {
      type: Number,
      required: true,
      min: 0,
    },
    verticalRecoilDeg: {
      type: Number,
      required: true,
    },
    syncOffsetMs: {
      type: Number,
      required: true,
    },
  },
  { _id: false },
);

const reelSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    player: {
      type: String,
      enum: ["Himass", "TanVuu"],
      required: true,
    },
    stage: {
      type: String,
      required: true,
      trim: true,
    },
    videoUrl: {
      type: String,
      required: true,
    },
    thumbnailUrl: {
      type: String,
      default: "",
    },
    telemetry: {
      type: telemetrySchema,
      required: true,
    },
    endorsements: {
      type: Number,
      default: 0,
      min: 0,
    },
    sourceUrl: {
      type: String,
      default: "",
    },
    verificationStatus: {
      type: String,
      enum: ["demo", "unverified", "verified"],
      default: "demo",
    },
    recordedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

reelSchema.index({ player: 1, stage: 1 });
reelSchema.index({ createdAt: -1, endorsements: -1 });

export const Reel = mongoose.model("Reel", reelSchema);
