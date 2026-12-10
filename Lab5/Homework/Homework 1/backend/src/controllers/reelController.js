import * as reelService from "../services/reelService.js";

export async function getReels(req, res) {
  const result = await reelService.getReels(req.query);

  res.status(200).json(result);
}

export async function getReelById(req, res) {
  const reel = await reelService.getReelById(req.params.id);

  res.status(200).json({
    data: reel,
  });
}

export async function getReelTelemetry(req, res) {
  const telemetry = await reelService.getReelTelemetry(req.params.id);

  res.status(200).json({
    data: telemetry,
  });
}
