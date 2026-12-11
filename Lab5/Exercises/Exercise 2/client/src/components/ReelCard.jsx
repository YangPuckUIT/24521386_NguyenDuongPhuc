import { useEffect, useRef, useState } from "react";

function ReelCard({ reel }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;

    if (!container || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.75 },
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <article className="reel-card" ref={containerRef}>
      <video
        ref={videoRef}
        className="reel-video"
        src={reel.videoUrl}
        poster={reel.poster}
        loop
        muted
        playsInline
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <div className="reel-overlay">
        <div className="reel-info">
          <span className="reel-username">@{reel.username}</span>
          <p className="reel-description">{reel.description}</p>
          <div className="reel-marquee">
            <span>
              {reel.music} · {reel.music} · {reel.music} ·
            </span>
          </div>
        </div>

        <div className="reel-actions">
          <button
            type="button"
            className={`reel-action ${isLiked ? "is-liked" : ""}`}
            onClick={() => setIsLiked((previous) => !previous)}
            aria-label={isLiked ? "Unlike reel" : "Like reel"}
            aria-pressed={isLiked}
          >
            <span aria-hidden="true">{isLiked ? "♥" : "♡"}</span>
            <span>{reel.likes + Number(isLiked)}</span>
          </button>

          <button
            type="button"
            className="reel-action"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
            <span>{isPlaying ? "Pause" : "Play"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default ReelCard;
