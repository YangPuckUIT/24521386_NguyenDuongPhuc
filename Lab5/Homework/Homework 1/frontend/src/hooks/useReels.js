import { useContext } from "react";

import { ReelStateContext, ReelDispatchContext } from "../context/ReelContext";

export function useReelState() {
  const context = useContext(ReelStateContext);

  if (context === null) {
    throw new Error("useReelState must be used within ReelProvider");
  }

  return context;
}

export function useReelDispatch() {
  const context = useContext(ReelDispatchContext);

  if (context === null) {
    throw new Error("useReelDispatch must be used within ReelProvider");
  }

  return context;
}

export function useFilteredReels() {
  const { reels, playerFilter, stageFilter } = useReelState();

  return reels.filter((reel) => {
    const matchesPlayer =
      playerFilter === "all" || reel.player === playerFilter;

    const matchesStage = stageFilter === "all" || reel.stage === stageFilter;

    return matchesPlayer && matchesStage;
  });
}
