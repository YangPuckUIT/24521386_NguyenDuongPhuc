const VOTER_KEY = "telemetry-voter-id";

export function getVoterId() {
  let voterId = localStorage.getItem(VOTER_KEY);

  if (!voterId) {
    voterId = crypto.randomUUID();

    localStorage.setItem(VOTER_KEY, voterId);
  }

  return voterId;
}
