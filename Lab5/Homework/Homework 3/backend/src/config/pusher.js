import Pusher from "pusher";

let pusher;

export function initializePusher() {
  pusher = new Pusher({
    appId: process.env.PUSHER_APP_ID,
    key: process.env.PUSHER_KEY,
    secret: process.env.PUSHER_SECRET,
    cluster: process.env.PUSHER_CLUSTER,
    useTLS: true,
  });

  console.log("Pusher initialized");
}

export function getPusher() {
  return pusher;
}
