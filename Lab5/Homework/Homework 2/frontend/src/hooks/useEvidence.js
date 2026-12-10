import { useEffect, useState } from "react";
import { getReels } from "../services/evidenceApi.js";

export function useEvidence() {
  const [reels, setReels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadEvidence() {
      try {
        const result = await getReels({
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setReels(result.data);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadEvidence();

    return () => controller.abort();
  }, []);

  return { reels, loading, error };
}
