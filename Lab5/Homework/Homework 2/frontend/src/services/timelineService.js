import { getReelById } from "./evidenceApi.js";

const officialBanLogs = [];

export async function queryBanLog(reelId, options = {}) {
  const reel = await getReelById(reelId, options);

  const banLog = officialBanLogs.find((entry) => entry.player === reel.player);

  const result = {
    reelId: reel._id,
    player: reel.player,
    stage: reel.stage,
    verificationStatus: reel.verificationStatus,
    handcamRecordedAt: reel.recordedAt || null,
    handcamSourceUrl: reel.sourceUrl || null,
    officialBanAt: banLog?.bannedAt || null,
    officialBanSourceUrl: banLog?.sourceUrl || null,
  };

  const handcamTime = Date.parse(result.handcamRecordedAt);
  const banTime = Date.parse(result.officialBanAt);

  if (
    !Number.isFinite(handcamTime) ||
    !Number.isFinite(banTime) ||
    !result.officialBanSourceUrl ||
    !result.handcamSourceUrl ||
    reel.verificationStatus !== "verified"
  ) {
    return {
      ...result,
      status: "insufficient_data",
      timeDifferenceMs: null,
      conclusion:
        "Verified handcam timestamps or official ban records are unavailable.",
    };
  }

  const difference = handcamTime - banTime;

  return {
    ...result,
    status: "compared",
    timeDifferenceMs: difference,
    timeDifferenceSeconds: difference / 1000,
    conclusion:
      difference < 0
        ? "Handcam was recorded before the ban."
        : difference > 0
          ? "Handcam was recorded after the ban."
          : "Handcam and ban timestamps match.",
  };
}
