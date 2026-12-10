export const initialState = {
  reels: [],
  playerFilter: "all",
  stageFilter: "all",
  loading: false,
  error: null,
  endorsedIds: [],
};

export function reelReducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "FETCH_SUCCESS":
      return {
        ...state,
        reels: action.payload,
        loading: false,
        error: null,
      };

    case "FETCH_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case "SET_PLAYER_FILTER":
      return {
        ...state,
        playerFilter: action.payload,
      };

    case "SET_STAGE_FILTER":
      return {
        ...state,
        stageFilter: action.payload,
      };

    case "RESET_FILTERS":
      return {
        ...state,
        playerFilter: "all",
        stageFilter: "all",
      };

    case "ENDORSE_SUCCESS": {
      const { _id, endorsements } = action.payload;

      return {
        ...state,
        reels: state.reels.map((reel) =>
          reel._id === _id ? { ...reel, endorsements } : reel,
        ),
        endorsedIds: state.endorsedIds.includes(_id)
          ? state.endorsedIds
          : [...state.endorsedIds, _id],
      };
    }

    case "ENDORSE_CONFLICT":
      return {
        ...state,
        endorsedIds: state.endorsedIds.includes(action.payload)
          ? state.endorsedIds
          : [...state.endorsedIds, action.payload],
      };

    default:
      return state;
  }
}
