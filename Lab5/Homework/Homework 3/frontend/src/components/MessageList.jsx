import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useChatState } from "../context/ChatContext";

export default function MessageList() {
  const { user } = useAuth();

  const { activeRoomId, messagesByRoom } = useChatState();

  const messages = messagesByRoom[activeRoomId] || [];

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "auto",
    });
  }, [activeRoomId, messages.length]);

  return (
    <section
      className="message-list"
      role="log"
      aria-label="Chat messages"
      aria-live="polite"
      aria-relevant="additions"
    >
      {messages.length === 0 && (
        <div className="empty-state">
          <MessageCircle size={36} />
          <h3>No messages yet</h3>
          <p>Start the conversation.</p>
        </div>
      )}

      {messages.map((message) => {
        const own = message.senderUid === user.uid;

        return (
          <article
            key={message._id}
            className={`message-row ${own ? "own" : ""}`}
          >
            <div className="message-avatar" aria-hidden="true">
              {message.senderName?.charAt(0).toUpperCase() || "U"}
            </div>

            <div className="message-content">
              <div className="message-meta">
                <strong>{own ? "You" : message.senderName}</strong>

                <time dateTime={message.createdAt}>
                  {new Date(message.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </time>
              </div>

              <div className="message-bubble">{message.text}</div>
            </div>
          </article>
        );
      })}

      <div ref={bottomRef} />
    </section>
  );
}
