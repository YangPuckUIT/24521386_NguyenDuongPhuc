import {
  getTelemetryStatus,
  getFrameRatePercentage,
  formatMetric,
} from "../utils/telemetry";

import "../styles/telemetry.css";

export default function RecoilTelemetryHud({ telemetry, verificationStatus }) {
  if (!telemetry) return null;

  const { fps, verticalRecoilDeg, syncOffsetMs } = telemetry;

  const status = getTelemetryStatus(fps);
  const percentage = getFrameRatePercentage(fps);

  return (
    <aside
      className="telemetry-hud"
      aria-label="Recoil telemetry"
      data-status={status.toLowerCase()}
    >
      <div className="hud-header">
        <span>Recoil telemetry</span>

        <span className="hud-status">
          <span className="status-indicator" aria-hidden="true" />
          {status}
        </span>
      </div>

      <div className="hud-frame-rate">
        <span className="hud-label">Frame rate</span>

        <div className="hud-fps">
          {formatMetric(fps)}
          <span>FPS</span>
        </div>

        <div className="hud-meter" aria-hidden="true">
          <div className="hud-meter-fill" style={{ width: `${percentage}%` }} />
        </div>
      </div>

      <dl className="hud-metrics">
        <div>
          <dt>Vertical recoil</dt>
          <dd>{formatMetric(verticalRecoilDeg)}°</dd>
        </div>

        <div>
          <dt>Sync offset</dt>
          <dd>{formatMetric(syncOffsetMs, 0)} ms</dd>
        </div>
      </dl>

      <div className="hud-footer">
        {verificationStatus === "verified"
          ? "Verified telemetry"
          : "Demo data / Not verified"}
      </div>
    </aside>
  );
}
