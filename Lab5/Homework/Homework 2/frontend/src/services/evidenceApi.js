const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api/v2";

async function request(path, { signal } = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    signal,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);

    throw new Error(
      body?.error || body?.message || `API request failed: ${response.status}`,
    );
  }

  return response.json();
}

export async function getReels({
  page = 1,
  limit = 100,
  player,
  stage,
  signal,
} = {}) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (player) params.set("player", player);
  if (stage) params.set("stage", stage);

  return request(`/reels?${params}`, { signal });
}

export async function getReelById(reelId, { signal } = {}) {
  const result = await request(`/reels/${encodeURIComponent(reelId)}`, {
    signal,
  });

  return result.data;
}

export async function getReelTelemetry(reelId, { signal } = {}) {
  const result = await request(
    `/reels/${encodeURIComponent(reelId)}/telemetry`,
    { signal },
  );

  return result.data;
}
