import { auth } from "./firebase";

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

export async function apiRequest(path, options = {}) {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please sign in first");
  }

  const token = await user.getIdToken();

  const response = await fetch(`${API_URL}/api/v2/chat${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}

export function getRooms(signal) {
  return apiRequest("/rooms", { signal });
}

export function getMessages(roomId, signal) {
  return apiRequest(`/rooms/${roomId}/messages`, { signal });
}

export function sendMessage(roomId, text) {
  return apiRequest(`/rooms/${roomId}/messages`, {
    method: "POST",
    body: JSON.stringify({ text }),
  });
}
