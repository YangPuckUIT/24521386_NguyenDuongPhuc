import { Router } from "express";

import { Message } from "../models/Message.js";
import { ROOMS, ROOM_IDS } from "../config/rooms.js";
import { getPusher } from "../config/pusher.js";
import { verifyFirebaseToken } from "../middleware/verifyFirebaseToken.js";

const router = Router();

router.use(verifyFirebaseToken);

// Get available rooms
router.get("/rooms", (req, res) => {
  res.json(ROOMS);
});

// Get message history
router.get("/rooms/:roomId/messages", async (req, res) => {
  const { roomId } = req.params;

  if (!ROOM_IDS.includes(roomId)) {
    return res.status(404).json({
      error: "Room not found",
    });
  }

  const messages = await Message.find({ roomId })
    .sort({ createdAt: -1, _id: -1 })
    .limit(100)
    .lean();

  res.json(messages.reverse());
});

// Create a message
router.post("/rooms/:roomId/messages", async (req, res) => {
  const { roomId } = req.params;
  const { text } = req.body || {};

  if (!ROOM_IDS.includes(roomId)) {
    return res.status(404).json({
      error: "Room not found",
    });
  }

  if (typeof text !== "string" || !text.trim() || text.trim().length > 1000) {
    return res.status(400).json({
      error: "Message must contain 1-1000 characters",
    });
  }

  const message = await Message.create({
    roomId,
    senderUid: req.user.uid,
    senderName: (req.user.name || req.user.email || "Member").slice(0, 100),
    senderPhoto: req.user.picture || "",
    role: "member",
    text: text.trim(),
  });

  res.status(201).json(message);
});

// Authorize private Pusher channels
router.post("/pusher/auth", (req, res) => {
  const { socket_id, channel_name } = req.body || {};

  const allowedChannels = ROOM_IDS.map((roomId) => `private-room-${roomId}`);

  if (
    typeof socket_id !== "string" ||
    !/^\d+\.\d+$/.test(socket_id) ||
    !allowedChannels.includes(channel_name)
  ) {
    return res.status(403).json({
      error: "Invalid channel authorization",
    });
  }

  const authorization = getPusher().authorizeChannel(socket_id, channel_name);

  res.json(authorization);
});

export default router;
