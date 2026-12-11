import mongoose from "mongoose";
import { ROOM_IDS } from "../config/rooms.js";

const messageSchema = new mongoose.Schema(
  {
    roomId: {
      type: String,
      required: true,
      enum: ROOM_IDS,
    },

    senderUid: {
      type: String,
      required: true,
    },

    senderName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    senderPhoto: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      enum: ["member", "moderator"],
      default: "member",
    },

    text: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 1000,
    },
  },
  {
    timestamps: true,
  },
);

messageSchema.index({
  roomId: 1,
  createdAt: -1,
});

export const Message = mongoose.model("Message", messageSchema);
