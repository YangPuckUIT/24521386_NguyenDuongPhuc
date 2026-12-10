import { useFilteredReels } from "../hooks/useReels";
import ReelCard from "./ReelCard";

export default function ReelFeed() {
  const reels = useFilteredReels();

  if (reels.length === 0) {
    return (
      <main className="empty-feed">
        <h2>No evidence found</h2>
        <p>Try selecting another player.</p>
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
