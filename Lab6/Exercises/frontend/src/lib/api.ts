import { auth } from "./firebase";

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function authenticatedFetch(
  path: string,
  options: RequestInit = {},
) {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Authentication required");
  }

  const token = await user.getIdToken();
  const headers = new Headers(options.headers);

  headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  return response;
}
