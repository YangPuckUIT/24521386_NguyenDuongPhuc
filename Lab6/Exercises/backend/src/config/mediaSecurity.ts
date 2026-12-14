import { createHash } from "node:crypto";
import { cloudinary } from "./cloudinary.js";

export async function verifyMedia(
  mediaUrl: string,
  uid: string,
): Promise<boolean> {
  const url = new URL(mediaUrl);

  const owner = createHash("sha256").update(uid).digest("hex");

  const match = url.pathname.match(
    /^\/[^/]+\/image\/upload\/v\d+\/(lab6-exercises\/[a-f0-9-]+)\.(jpg|jpeg|png|webp)$/,
  );

  if (!match) return false;

  const publicId = match[1];

  if (!publicId.startsWith(`lab6-exercises/${owner}-`)) {
    return false;
  }

  try {
    const asset = await cloudinary.api.resource(publicId, {
      resource_type: "image",
      type: "upload",
    });

    return (
      asset.resource_type === "image" &&
      ["jpg", "jpeg", "png", "webp"].includes(asset.format) &&
      asset.bytes > 0 &&
      asset.bytes <= 5 * 1024 * 1024 &&
      asset.secure_url === mediaUrl
    );
  } catch {
    return false;
  }
}
