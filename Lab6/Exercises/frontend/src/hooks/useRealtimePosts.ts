import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

import { createPusherClient } from "../lib/pusher";
import { mergePostDelta } from "../lib/postDelta";
import { PostSchema } from "../types/post";
import type { Post } from "../types/post";

export function useRealtimePosts(setPosts: Dispatch<SetStateAction<Post[]>>) {
  const [status, setStatus] = useState("connecting");

  useEffect(() => {
    const pusher = createPusherClient();

    if (!pusher) return;

    const channel = pusher.subscribe("evidence-feed");

    function handlePostCreated(payload: unknown) {
      const result = PostSchema.safeParse(payload);

      if (!result.success) {
        console.warn("Invalid realtime post");
        return;
      }

      setPosts((previous) => mergePostDelta(previous, result.data));
    }

    function handleStateChange(states: { current: string }) {
      setStatus(states.current);
    }

    pusher.connection.bind("state_change", handleStateChange);

    channel.bind("post-created", handlePostCreated);

    return () => {
      channel.unbind("post-created", handlePostCreated);

      pusher.connection.unbind("state_change", handleStateChange);

      pusher.unsubscribe("evidence-feed");
      pusher.disconnect();
    };
  }, [setPosts]);

  return status;
}
