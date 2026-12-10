import { createHash } from "node:crypto";

export function generateVoterHash(ip, voterId) {
  return createHash("sha256")
    .update(JSON.stringify([ip, voterId]))
    .digest("hex");
}
