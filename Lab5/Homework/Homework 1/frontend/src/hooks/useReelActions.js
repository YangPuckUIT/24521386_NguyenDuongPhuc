import { useRef, useState } from "react";

import { useReelState, useReelDispatch } from "./useReels";

import { endorseReel } from "../services/reelApi";
import { getVoterId } from "../utils/voter";

export function useReelActions(reelId) {
  const { endorsedIds } = useReelState();
  const dispatch = useReelDispatch();

  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  const pendingRef = useRef(false);

  const endorsed = endorsedIds.includes(reelId);

  async function endorse() {
    if (pendingRef.current || endorsed) return;

    pendingRef.current = true;

    setPending(true);
    setMessage("");

    try {
      const data = await endorseReel(reelId, getVoterId());

      dispatch({
        type: "ENDORSE_SUCCESS",
        payload: data,
      });

      setMessage("Signature recorded.");
    } catch (error) {
      if (error.status === 409) {
        dispatch({
          type: "ENDORSE_CONFLICT",
          payload: reelId,
        });

        setMessage("You have already signed.");
      } else {
        setMessage(error.message);
      }
    } finally {
      pendingRef.current = false;
      setPending(false);
    }
  }

  return {
    endorse,
    endorsed,
    pending,
    message,
  };
}
