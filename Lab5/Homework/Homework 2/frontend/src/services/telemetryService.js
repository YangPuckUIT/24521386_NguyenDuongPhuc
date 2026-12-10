import { getReelTelemetry } from "./evidenceApi.js";

export function getFpsStatus(fps) {
  if (fps >= 59.4) return "NOMINAL";
  if (fps >= 55) return "MARGINAL";
  return "DESYNC";
}

export async function fetchTelemetry(reelId, options = {}) {
  const evidence = await getReelTelemetry(reelId, options);

  const { fps, verticalRecoilDeg, syncOffsetMs } = evidence.telemetry;

  return {
    reelId: evidence.reelId,
    player: evidence.player,
    stage: evidence.stage,
    verificationStatus: evidence.verificationStatus,
    fps,
    targetFps: 60,
    fpsDeviation: Number(Math.abs(60 - fps).toFixed(2)),
    fpsStatus: getFpsStatus(fps),
    verticalRecoilDeg,
    syncOffsetMs,
    absoluteSyncOffsetMs: Math.abs(syncOffsetMs),
    measurementNote:
      "FPS status is based on the stored FPS value, not frame-by-frame analysis.",
  };
}
