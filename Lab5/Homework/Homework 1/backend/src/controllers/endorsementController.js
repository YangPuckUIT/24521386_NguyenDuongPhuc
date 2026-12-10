import { endorseReel } from "../services/endorsementService.js";
import { generateVoterHash } from "../utils/voterHash.js";

export async function endorse(req, res) {
  const { voterId } = req.body ?? {};

  const uuidPattern =
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

  if (typeof voterId !== "string" || !uuidPattern.test(voterId)) {
    return res.status(400).json({
      error: "Valid voterId is required",
    });
  }

  const voterHash = generateVoterHash(req.ip, voterId.toLowerCase());

  const reel = await endorseReel(req.params.id, voterHash);

  res.status(200).json({
    message: "Endorsement successful",
    data: {
      _id: reel._id,
      endorsements: reel.endorsements,
    },
  });
}
