import {
  useFilteredReels,
  useReelState,
  useReelDispatch,
} from "../hooks/useReels";

import ReelCard from "./ReelCard";

export default function ReelFeed() {
  const reels = useFilteredReels();
  const { loading, error } = useReelState();
  const dispatch = useReelDispatch();

  if (loading) {
    return (
      <main className="empty-feed" role="status">
        <div>
          <h2>Loading archive</h2>
          <p>Retrieving evidence from the server.</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="empty-feed">
        <div role="alert">
          <h2>Archive unavailable</h2>
          <p>{error}</p>

          <button
            type="button"
            className="feed-button"
            onClick={() => window.location.reload()}
          >
            Retry connection
          </button>
        </div>
      </main>
    );
  }

  if (!reels.length) {
    return (
      <main className="empty-feed">
        <div>
          <h2>No evidence found</h2>
          <p>Try changing your filters.</p>

          <button
            type="button"
            className="feed-button"
            onClick={() => dispatch({ type: "RESET_FILTERS" })}
          >
            Reset filters
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="reel-feed" aria-label="Evidence video feed" tabIndex={0}>
      {reels.map((reel, index) => (
        <ReelCard key={reel._id} reel={reel} index={index} />
      ))}
    </main>
  );
}
