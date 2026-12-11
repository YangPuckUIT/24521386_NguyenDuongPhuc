import { useEffect, useState, useRef } from "react";

import { Menu, LogOut } from "lucide-react";

import { useAuth } from "../context/AuthContext";

import { useChatState, useChatDispatch } from "../context/ChatContext";

import { useRoomSubscription } from "../hooks/useRoomSubscription";

import RoomSidebar, { ROOMS } from "./RoomSidebar";
import MessageList from "./MessageList";
import MessageComposer from "./MessageComposer";

export default function ChatWorkspace() {
  const { user, logout } = useAuth();

  const { activeRoomId, connectionStatus } = useChatState();

  const dispatch = useChatDispatch();

  const [drawerOpen, setDrawerOpen] = useState(false);

  const menuRef = useRef(null);

  useRoomSubscription(activeRoomId, dispatch);

  const room = ROOMS.find((item) => item.id === activeRoomId);

  function closeDrawer() {
    setDrawerOpen(false);

    if (drawerOpen) {
      menuRef.current?.focus();
    }
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape" && drawerOpen) {
        setDrawerOpen(false);
        menuRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  return (
    <main className="workspace-container">
      <div className="chat-layout">
        <RoomSidebar open={drawerOpen} onClose={closeDrawer} />

        {drawerOpen && (
          <button
            className="drawer-backdrop"
            aria-label="Close room menu"
            onClick={closeDrawer}
            tabIndex={-1}
          />
        )}

        <section className="chat-panel" aria-label={room.name}>
          <header className="chat-header">
            <button
              ref={menuRef}
              className="icon-button menu-toggle"
              aria-label="Toggle room menu"
              aria-expanded={drawerOpen}
              aria-controls="room-sidebar"
              onClick={() => setDrawerOpen((value) => !value)}
            >
              <Menu size={22} />
            </button>

            <div className="chat-heading">
              <h1>{room.name}</h1>
              <p>{room.description}</p>

              <span
                className={`connection-status ${
                  connectionStatus === "connected" ? "online" : ""
                }`}
                role="status"
              >
                <span className="status-dot" />

                {connectionStatus === "connected"
                  ? "Connected"
                  : connectionStatus}
              </span>
            </div>

            <div className="user-profile">
              <div className="profile-avatar" aria-hidden="true">
                {user.displayName?.charAt(0).toUpperCase() || "U"}
              </div>

              <span className="profile-name">
                {user.displayName || "Member"}
              </span>

              <button
                className="icon-button"
                onClick={logout}
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOut size={20} />
              </button>
            </div>
          </header>

          <MessageList />

          <MessageComposer key={activeRoomId} roomId={activeRoomId} />
        </section>
      </div>
    </main>
  );
}
