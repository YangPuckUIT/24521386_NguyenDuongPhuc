import { useEffect, useReducer } from "react";

import { ReelStateContext, ReelDispatchContext } from "./ReelContext";

import { reelReducer, initialState } from "../reducers/reelReducer";

import { fetchReels } from "../services/reelApi";

export function ReelProvider({ children }) {
  const [state, dispatch] = useReducer(reelReducer, initialState);

  useEffect(() => {
    const controller = new AbortController();

    async function loadReels() {
      dispatch({ type: "FETCH_START" });

      try {
        const reels = await fetchReels(controller.signal);

        if (!controller.signal.aborted) {
          dispatch({
            type: "FETCH_SUCCESS",
            payload: reels,
          });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          dispatch({
            type: "FETCH_ERROR",
            payload: error.message,
          });
        }
      }
    }

    loadReels();

    return () => controller.abort();
  }, []);

  return (
    <ReelStateContext.Provider value={state}>
      <ReelDispatchContext.Provider value={dispatch}>
        {children}
      </ReelDispatchContext.Provider>
    </ReelStateContext.Provider>
  );
}
