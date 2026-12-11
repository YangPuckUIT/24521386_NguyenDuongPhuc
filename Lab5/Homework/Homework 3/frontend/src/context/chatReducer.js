export const initialState = {
  activeRoomId: "community-appeal",
  messagesByRoom: {},
  connectionStatus: "connecting",
};

function mergeMessages(existing, incoming) {
  const messageMap = new Map();

  for (const message of [...existing, ...incoming]) {
    messageMap.set(message._id, message);
  }

  return [...messageMap.values()].sort(
    (a, b) =>
      new Date(a.createdAt) - new Date(b.createdAt) ||
      a._id.localeCompare(b._id),
  );
}

export function chatReducer(state, action) {
  switch (action.type) {
    case "SET_ROOM":
      return {
        ...state,
        activeRoomId: action.roomId,
      };

    case "LOAD_MESSAGES": {
      const existing = state.messagesByRoom[action.roomId] || [];

      return {
        ...state,
        messagesByRoom: {
          ...state.messagesByRoom,
          [action.roomId]: mergeMessages(existing, action.messages),
        },
      };
    }

    case "ADD_MESSAGE": {
      const message = action.message;
      const roomId = message.roomId;

      const existing = state.messagesByRoom[roomId] || [];

      return {
        ...state,
        messagesByRoom: {
          ...state.messagesByRoom,
          [roomId]: mergeMessages(existing, [message]),
        },
      };
    }

    case "SET_CONNECTION":
      return {
        ...state,
        connectionStatus: action.status,
      };

    default:
      return state;
  }
}
