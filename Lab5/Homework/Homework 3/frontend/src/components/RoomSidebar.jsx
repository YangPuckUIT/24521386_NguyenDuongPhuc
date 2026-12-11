import { Hash, Shield, Heart, X } from "lucide-react";

import { useChatState, useChatDispatch } from "../context/ChatContext";

export const ROOMS = [
  {
    id: "community-appeal",
    name: "Community Appeal Hub",
    description: "#JusticeForHimassTanVuu",
    icon: Shield,
  },
  {
    id: "hen-ho-khong-yeu",
    name: "Hen Ho Nhung Khong Yeu",
    description: "Khiem & Huong Giang",
    icon: Heart,
  },
];

export default function RoomSidebar({ open, onClose }) {
  const { activeRoomId } = useChatState();
  const dispatch = useChatDispatch();

  function selectRoom(roomId) {
    dispatch({
      type: "SET_ROOM",
      roomId,
    });

    onClose();
  }

  return (
    <aside
      id="room-sidebar"
      className={`room-sidebar ${open ? "is-open" : ""}`}
      aria-label="Chat rooms"
    >
      <div className="sidebar-heading">
        <div>
          <span className="eyebrow">HOMEWORK 03</span>

          <h2>Community Chat</h2>
        </div>

        <button
          className="icon-button drawer-close"
          onClick={onClose}
          aria-label="Close room menu"
        >
          <X size={20} />
        </button>
      </div>

      <div className="section-label">
        <Hash size={15} />
        AVAILABLE ROOMS
      </div>

      <nav aria-label="Available chat rooms">
        {ROOMS.map((room) => {
          const Icon = room.icon;

          return (
            <button
              key={room.id}
              className={`room-button ${
                activeRoomId === room.id ? "active" : ""
              }`}
              aria-current={activeRoomId === room.id ? "true" : undefined}
              onClick={() => selectRoom(room.id)}
            >
              <span className="room-icon">
                <Icon size={19} />
              </span>

              <span className="room-information">
                <strong>{room.name}</strong>
                <small>{room.description}</small>
              </span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <span>LAB 5 · HOMEWORK 3</span>
        <small>Real-time messaging workspace</small>
      </div>
    </aside>
  );
}
