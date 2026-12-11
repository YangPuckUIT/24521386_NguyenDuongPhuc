import { useEffect } from "react";
import Pusher from "pusher-js";

import { auth } from "../lib/firebase";
import { API_URL, getMessages } from "../lib/api";

export function useRoomSubscription(roomId, dispatch) {
  useEffect(() => {
    if (!roomId) return;

    const controller = new AbortController();
    let active = true;

    const channelName = `private-room-${roomId}`;

    dispatch({
      type: "SET_CONNECTION",
      status: "connecting",
    });

    const pusher = new Pusher(import.meta.env.VITE_PUSHER_KEY, {
      cluster: import.meta.env.VITE_PUSHER_CLUSTER,
      forceTLS: true,

      channelAuthorization: {
        endpoint: `${API_URL}/api/v2/chat/pusher/auth`,
        transport: "ajax",

        customHandler: async (params, callback) => {
          try {
            const token = await auth.currentUser.getIdToken();

            const response = await fetch(`${API_URL}/api/v2/chat/pusher/auth`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({
                socket_id: params.socketId,
                channel_name: params.channelName,
              }),
              signal: controller.signal,
            });

            if (!response.ok) {
              throw new Error("Channel authorization failed");
            }

            const data = await response.json();

            if (active) {
              callback(null, data);
            }
          } catch (error) {
            if (active) {
              callback(error, null);
            }
          }
        },
      },
    });

    const channel = pusher.subscribe(channelName);

    async function loadHistory() {
      try {
        const messages = await getMessages(roomId, controller.signal);

        if (active) {
          dispatch({
            type: "LOAD_MESSAGES",
            roomId,
            messages,
          });
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    function handleMessage(message) {
      if (!active || message.roomId !== roomId) {
        return;
      }

      dispatch({
        type: "ADD_MESSAGE",
        message,
      });
    }

    function handleSubscription() {
      if (!active) return;

      dispatch({
        type: "SET_CONNECTION",
        status: "connected",
      });

      loadHistory();
    }

    function handleConnectionChange({ current }) {
      if (!active || current === "connected") {
        return;
      }

      dispatch({
        type: "SET_CONNECTION",
        status: current,
      });
    }

    function handleSubscriptionError() {
      if (!active) return;

      dispatch({
        type: "SET_CONNECTION",
        status: "error",
      });
    }

    channel.bind("new-message", handleMessage);

    channel.bind("pusher:subscription_succeeded", handleSubscription);

    channel.bind("pusher:subscription_error", handleSubscriptionError);

    pusher.connection.bind("state_change", handleConnectionChange);

    loadHistory();

    return () => {
      active = false;

      controller.abort();

      channel.unbind_all();

      pusher.connection.unbind("state_change", handleConnectionChange);

      pusher.unsubscribe(channelName);
      pusher.disconnect();
    };
  }, [roomId, dispatch]);
}
