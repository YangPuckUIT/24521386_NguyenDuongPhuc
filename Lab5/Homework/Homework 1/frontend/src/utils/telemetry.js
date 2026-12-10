export function getTelemetryStatus(fps) {
  if (!Number.isFinite(fps) || fps < 0) {
    return "UNKNOWN";
  }

  if (fps >= 59.4) {
    return "NOMINAL";
  }

  if (fps >= 55) {
    return "MARGINAL";
  }

  return "DESYNC";
}

export function getFrameRatePercentage(fps) {
  if (!Number.isFinite(fps)) return 0;

  return Math.min(100, Math.max(0, (fps / 60) * 100));
}

export function formatMetric(value, digits = 1) {
  return Number.isFinite(value) ? value.toFixed(digits) : "—";
}
