import { Clock3 } from "lucide-react";

export default function TimelinePanel({
  timeline,
  loading,
  onCompare,
  disabled,
}) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <Clock3 size={20} aria-hidden="true" />
        <h2>Ban Timeline</h2>
      </div>

      <button type="button" onClick={onCompare} disabled={disabled || loading}>
        {loading ? "Comparing..." : "Compare Timeline"}
      </button>

      {!timeline && (
        <p className="muted">
          Compare handcam evidence with official ban records.
        </p>
      )}

      {timeline && (
        <div className="timeline-result" aria-live="polite">
          <dl>
            <dt>Handcam timestamp</dt>
            <dd>{timeline.handcamRecordedAt || "Unavailable"}</dd>

            <dt>Official ban timestamp</dt>
            <dd>{timeline.officialBanAt || "Unavailable"}</dd>

            <dt>Comparison status</dt>
            <dd>{timeline.status}</dd>

            <dt>Time difference</dt>
            <dd>
              {timeline.timeDifferenceMs == null
                ? "Unavailable"
                : `${timeline.timeDifferenceMs} ms`}
            </dd>
          </dl>

          <p className="warning">{timeline.conclusion}</p>

          <small>Remaining requests: {timeline.remainingRequests}/100</small>
        </div>
      )}
    </section>
  );
}
