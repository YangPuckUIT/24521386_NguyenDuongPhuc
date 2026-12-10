import { useReducer } from "react";

import { ReelStateContext, ReelDispatchContext } from "./ReelContext";

import { reelReducer, initialState } from "../reducers/reelReducer";

import { demoReels } from "../data/demoReels";

export function ReelProvider({ children }) {
  const [state, dispatch] = useReducer(reelReducer, {
    ...initialState,
    reels: demoReels,
  });

  return (
    <ReelStateContext.Provider value={state}>
      <ReelDispatchContext.Provider value={dispatch}>
        {children}
      </ReelDispatchContext.Provider>
    </ReelStateContext.Provider>
  );
}
