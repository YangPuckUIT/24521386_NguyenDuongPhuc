import {
  initializeApp,
  applicationDefault,
  cert,
  getApps,
} from "firebase-admin/app";

import { getAuth } from "firebase-admin/auth";

export function initializeFirebase() {
  if (getApps().length > 0) return;

  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;

  initializeApp({
    credential: serviceAccount
      ? cert(JSON.parse(serviceAccount))
      : applicationDefault(),
  });

  console.log("Firebase Admin initialized");
}

export function getFirebaseAuth() {
  return getAuth();
}
