import { useState } from "react";
import { Send } from "lucide-react";

import { sendMessage } from "../lib/api";

import { useChatDispatch } from "../context/ChatContext";

export default function MessageComposer({ roomId }) {
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const dispatch = useChatDispatch();

  async function handleSubmit(event) {
    event.preventDefault();

    const content = text.trim();

    if (!content || sending) return;

    setSending(true);
    setError("");

    try {
      const message = await sendMessage(roomId, content);

      dispatch({
        type: "ADD_MESSAGE",
        message,
      });

      setText("");
    } catch (error) {
      setError(error.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="composer-container">
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      <form className="composer" onSubmit={handleSubmit}>
        <input
          type="text"
          aria-label="Message"
          placeholder="Write a message..."
          maxLength={1000}
          value={text}
          disabled={sending}
          onChange={(event) => setText(event.target.value)}
        />

        <button
          className="send-button"
          type="submit"
          aria-label="Send message"
          disabled={!text.trim() || sending}
        >
          <Send size={19} />
          <span>{sending ? "Sending" : "Send"}</span>
        </button>
      </form>

      <div className="composer-footer">
        <span>Messages are delivered in real time.</span>
        <span>{text.length}/1000</span>
      </div>
    </div>
  );
}
