import { useState } from "react";

import { getTelemetryStatus, formatMetric } from "../utils/telemetry";

import "../styles/telemetry.css";

export default function TelemetryTicker({ reel }) {
  const [paused, setPaused] = useState(false);

  if (!reel.telemetry) return null;

  const { fps, verticalRecoilDeg, syncOffsetMs } = reel.telemetry;

  const items = [
    `PLAYER: ${reel.player}`,
    `STAGE: ${reel.stage}`,
    `FPS: ${formatMetric(fps)}`,
    `RECOIL: ${formatMetric(verticalRecoilDeg)}°`,
    `SYNC: ${formatMetric(syncOffsetMs, 0)} MS`,
    `STATUS: ${getTelemetryStatus(fps)}`,
    reel.verificationStatus === "verified"
      ? "VERIFIED TELEMETRY"
      : "DEMO TELEMETRY",
  ];

  return (
    <div className="telemetry-ticker">
      <div className="ticker-label">TELEMETRY</div>

      <div className="ticker-window">
        <div className="ticker-track" data-paused={paused}>
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy} aria-hidden={copy === 1}>
              {items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="ticker-toggle"
        aria-label="Pause telemetry ticker"
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? "Resume" : "Pause"}
      </button>
    </div>
  );
}
