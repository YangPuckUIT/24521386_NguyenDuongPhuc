import { getFirebaseAuth } from "../config/firebase.js";

export async function verifyFirebaseToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({
      error: "Missing token",
    });
  }

  const token = authHeader.slice(7).trim();

  if (!token) {
    return res.status(401).json({
      error: "Missing token",
    });
  }

  try {
    req.user = await getFirebaseAuth().verifyIdToken(token);

    next();
  } catch {
    return res.status(401).json({
      error: "Unauthorized",
    });
  }
}
