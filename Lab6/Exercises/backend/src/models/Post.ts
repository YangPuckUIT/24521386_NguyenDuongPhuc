import { Schema, model } from "mongoose";

const postSchema = new Schema(
  {
    authorUid: {
      type: String,
      required: true,
      trim: true,
    },

    username: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    caption: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },

    mediaUrl: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

postSchema.index({ createdAt: -1 });
postSchema.index({ authorUid: 1, createdAt: -1 });

export const Post = model("Post", postSchema);
