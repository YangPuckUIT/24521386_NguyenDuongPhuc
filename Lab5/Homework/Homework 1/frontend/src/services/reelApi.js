const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v2";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, options);

  const result = await response.json();

  if (!response.ok) {
    const error = new Error(result.error || "Request failed");

    error.status = response.status;

    throw error;
  }

  return result;
}

export async function fetchReels(signal) {
  const reels = [];
  let page = 1;
  let totalPages;

  do {
    const result = await request(`/reels?page=${page}&limit=100`, { signal });

    reels.push(...result.data);
    totalPages = result.pagination.totalPages;

    page += 1;
  } while (page <= totalPages);

  return reels;
}

export async function endorseReel(reelId, voterId) {
  const result = await request(`/reels/${encodeURIComponent(reelId)}/endorse`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ voterId }),
  });

  return result.data;
}
