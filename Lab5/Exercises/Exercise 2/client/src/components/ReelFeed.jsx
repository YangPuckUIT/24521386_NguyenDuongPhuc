import ReelCard from "./ReelCard";

const reels = [
  {
    id: 1,
    username: "nature.daily",
    description: "A peaceful view of nature.",
    music: "Original sound - Nature",
    likes: 1240,
    videoUrl:
      "https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_25fps.mp4",
  },
  {
    id: 2,
    username: "travel.world",
    description: "Discover beautiful places around the world.",
    music: "Original sound - Travel",
    likes: 856,
    videoUrl:
      "https://videos.pexels.com/video-files/856857/856857-hd_1920_1080_30fps.mp4",
  },
  {
    id: 3,
    username: "daily.moments",
    description: "Take a moment to enjoy the little things.",
    music: "Original sound - Daily",
    likes: 2150,
    videoUrl:
      "https://videos.pexels.com/video-files/854421/854421-hd_1920_1080_25fps.mp4",
  },
];

function ReelFeed() {
  return (
    <main className="reel-feed">
      {reels.map((reel) => (
        <ReelCard key={reel.id} reel={reel} />
      ))}
    </main>
  );
}

export default ReelFeed;
