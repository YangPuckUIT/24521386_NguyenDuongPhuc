import { Message } from "../models/Message.js";
import { ROOM_IDS } from "../config/rooms.js";
import { getPusher } from "../config/pusher.js";

let stream = null;
let retryTimer = null;
let stopped = false;

export function startChangeStream() {
  if (stream || stopped) return;

  const currentStream = Message.watch([
    {
      $match: {
        operationType: "insert",
        "fullDocument.roomId": {
          $in: ROOM_IDS,
        },
      },
    },
  ]);

  stream = currentStream;

  console.log("MongoDB Change Stream started");

  currentStream.on("change", async (change) => {
    const doc = change.fullDocument;

    if (!doc) return;

    try {
      await getPusher().trigger(`private-room-${doc.roomId}`, "new-message", {
        _id: doc._id.toString(),
        roomId: doc.roomId,
        senderUid: doc.senderUid,
        senderName: doc.senderName,
        senderPhoto: doc.senderPhoto,
        role: doc.role,
        text: doc.text,
        createdAt: doc.createdAt,
      });

      console.log(`Message broadcast to ${doc.roomId}`);
    } catch (error) {
      console.error("Pusher broadcast failed:", error.message);
    }
  });

  const recover = async (error) => {
    if (stream !== currentStream) return;

    stream = null;

    if (error) {
      console.error("Change Stream error:", error.message);
    }

    try {
      await currentStream.close();
    } catch {
      // Stream may already be closed.
    }

    if (!stopped && !retryTimer) {
      retryTimer = setTimeout(() => {
        retryTimer = null;
        startChangeStream();
      }, 3000);
    }
  };

  currentStream.on("error", recover);
  currentStream.on("close", () => recover());
}

export async function stopChangeStream() {
  stopped = true;

  if (retryTimer) {
    clearTimeout(retryTimer);
    retryTimer = null;
  }

  if (stream) {
    const currentStream = stream;
    stream = null;
    await currentStream.close();
  }
}
