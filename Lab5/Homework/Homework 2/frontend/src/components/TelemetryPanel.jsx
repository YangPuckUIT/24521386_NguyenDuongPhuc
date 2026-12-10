import { Activity } from "lucide-react";

export default function TelemetryPanel({
  telemetry,
  loading,
  onQuery,
  disabled,
}) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <Activity size={20} aria-hidden="true" />
        <h2>Evidence Telemetry</h2>
      </div>

      <button type="button" onClick={onQuery} disabled={disabled || loading}>
        {loading ? "Querying..." : "Query Telemetry"}
      </button>

      {!telemetry && (
        <p className="muted">Select evidence and query its telemetry.</p>
      )}

      {telemetry && (
        <div aria-live="polite">
          <div className="metrics-grid">
            <div className="metric">
              <span>Frame rate</span>
              <strong>{telemetry.fps} FPS</strong>
              <small>{telemetry.fpsStatus}</small>
            </div>

            <div className="metric">
              <span>Vertical recoil</span>
              <strong>{telemetry.verticalRecoilDeg}°</strong>
            </div>

            <div className="metric">
              <span>Sync offset</span>
              <strong>{telemetry.syncOffsetMs} ms</strong>
            </div>
          </div>

          <p>Verification: {telemetry.verificationStatus}</p>

          <small>{telemetry.measurementNote}</small>
        </div>
      )}
    </section>
  );
}
