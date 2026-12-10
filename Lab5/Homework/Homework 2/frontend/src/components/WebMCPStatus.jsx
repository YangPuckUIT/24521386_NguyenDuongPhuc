import { Bot, CheckCircle2, AlertCircle } from "lucide-react";

export default function WebMCPStatus({ status }) {
  const { supported, registered, error } = status;

  const ready = supported && registered.length === 3 && !error;

  return (
    <section className="panel" aria-labelledby="webmcp-title">
      <div className="panel-heading">
        <Bot size={20} aria-hidden="true" />
        <h2 id="webmcp-title">Agent Interface</h2>
      </div>

      <div className="status-line" aria-live="polite">
        {ready ? (
          <CheckCircle2 size={18} aria-hidden="true" />
        ) : (
          <AlertCircle size={18} aria-hidden="true" />
        )}

        <span className={ready ? "success" : "warning"}>
          {ready
            ? "WebMCP connected"
            : supported
              ? "WebMCP not ready"
              : "Human-only fallback"}
        </span>
      </div>

      <p>Registered tools: {registered.length}/3</p>

      {error && <p role="alert">{error}</p>}

      <ul className="tool-list">
        {[
          ["queryEvidenceTelemetry", "Read-only"],
          ["compareBanTimeline", "Read-only"],
          ["draftCommunityAppeal", "Consent required"],
        ].map(([name, permission]) => (
          <li key={name}>
            <code>{name}</code>
            <small>{permission}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}
