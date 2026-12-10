export function createRateLimiter({
  maxRequests = 100,
  windowMs = 60_000,
  now = Date.now,
} = {}) {
  let timestamps = [];

  function consume() {
    const currentTime = now();

    timestamps = timestamps.filter(
      (timestamp) => currentTime - timestamp < windowMs,
    );

    if (timestamps.length >= maxRequests) {
      throw new Error("Rate limit exceeded. Please try again later.");
    }

    timestamps.push(currentTime);
  }

  function getRemaining() {
    const currentTime = now();

    timestamps = timestamps.filter(
      (timestamp) => currentTime - timestamp < windowMs,
    );

    return Math.max(0, maxRequests - timestamps.length);
  }

  return {
    consume,
    getRemaining,
  };
}
