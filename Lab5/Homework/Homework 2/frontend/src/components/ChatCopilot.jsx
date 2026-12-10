import { useState } from "react";
import { MessageSquare } from "lucide-react";
import { parseChatCommand } from "../agent/security.js";

export default function ChatCopilot({
  onQuery,
  onCompare,
  onDraft,
  disabled,
  messages,
}) {
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (disabled || !message.trim()) return;

    try {
      const result = parseChatCommand(message);

      setMessage("");

      if (!result.allowed) {
        onQuery("unsupported", result.text);
        return;
      }

      switch (result.toolName) {
        case "queryEvidenceTelemetry":
          onQuery();
          break;

        case "compareBanTimeline":
          onCompare();
          break;

        case "draftCommunityAppeal":
          onDraft();
          break;

        default:
          onQuery("unsupported", result.text);
      }
    } catch (error) {
      setMessage("");
      onQuery("unsupported", error.message);
    }
  }

  return (
    <section className="panel">
      <div className="panel-heading">
        <MessageSquare size={20} aria-hidden="true" />
        <h2>Chat Copilot</h2>
      </div>

      <p className="muted">
        Command-based copilot with controlled tool execution.
      </p>

      <div
        className="chat-messages"
        role="log"
        aria-live="polite"
        aria-label="Copilot messages"
      >
        {messages.map((item) => (
          <article key={item.id} className={`message ${item.role}`}>
            <strong>{item.role}</strong>
            <p>{item.text}</p>
          </article>
        ))}
      </div>

      <div className="quick-actions">
        <button type="button" disabled={disabled} onClick={() => onQuery()}>
          Telemetry
        </button>

        <button type="button" disabled={disabled} onClick={onCompare}>
          Timeline
        </button>

        <button type="button" disabled={disabled} onClick={onDraft}>
          Draft Appeal
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="copilot-command">Copilot command</label>

        <div className="chat-input">
          <input
            id="copilot-command"
            value={message}
            maxLength={500}
            placeholder="/telemetry, /timeline, /appeal"
            onChange={(event) => setMessage(event.target.value)}
          />

          <button type="submit" disabled={disabled || !message.trim()}>
            Send
          </button>
        </div>
      </form>
    </section>
  );
}
