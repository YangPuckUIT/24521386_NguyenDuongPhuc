import { useEffect, useRef, useState } from "react";
import RecoilTelemetryHud from "./RecoilTelemetryHud";
import TelemetryTicker from "./TelemetryTicker";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { useReelActions } from "../hooks/useReelActions";

export default function ReelCard({ reel, index }) {
  const { endorse, endorsed, pending, message } = useReelActions(reel._id);
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;

    if (!container || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.75) {
          const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;

          if (!reducedMotion) {
            video.play().catch(() => {
              setPlaying(false);
            });
          }
        } else {
          video.pause();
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

  function togglePlayback() {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {
        setPlaying(false);
      });
    } else {
      video.pause();
    }
  }

  return (
    <article
      ref={containerRef}
      className="reel-card"
      aria-label={`${reel.player}: ${reel.title}`}
    >
      <video
        ref={videoRef}
        className="reel-video"
        src={reel.videoUrl}
        poster={reel.thumbnailUrl || undefined}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setVideoError(true)}
      />

      <div className="reel-shade" aria-hidden="true" />

      <div className="reel-index">
        <span>{String(index + 1).padStart(2, "0")}</span>

        <span>
          {reel.verificationStatus === "verified"
            ? "Verified evidence"
            : "Demo / Unverified"}
        </span>
      </div>

      <RecoilTelemetryHud
        telemetry={reel.telemetry}
        verificationStatus={reel.verificationStatus}
      />

      {videoError && (
        <p className="video-error" role="status">
          Video unavailable.
        </p>
      )}

      <button
        type="button"
        className="playback-control"
        onClick={togglePlayback}
        aria-label="Video playback"
        aria-pressed={playing}
        disabled={videoError}
      >
        {playing ? <Pause size={26} /> : <Play size={26} />}
      </button>

      <div className="reel-bottom">
        <div className="reel-information">
          <p className="reel-stage">{reel.stage}</p>

          <h2>{reel.player}</h2>

          <h3>{reel.title}</h3>

          <p className="reel-description">{reel.description}</p>
        </div>

        <div className="reel-actions">
          <button
            type="button"
            className="media-button"
            aria-label="Mute video"
            aria-pressed={muted}
            onClick={() => setMuted((value) => !value)}
          >
            {muted ? <VolumeX size={22} /> : <Volume2 size={22} />}
          </button>

          <div className="endorsement-panel">
            <div className="endorsement-count">
              <strong>{reel.endorsements.toLocaleString()}</strong>

              <span>Signatures</span>
            </div>

            <button
              type="button"
              className="endorse-button"
              aria-pressed={endorsed}
              disabled={pending || endorsed}
              onClick={endorse}
            >
              {pending ? "Signing..." : endorsed ? "Signed" : "Endorse"}
            </button>

            <p className="endorsement-message" role="status">
              {message}
            </p>
          </div>
        </div>
      </div>
      <TelemetryTicker reel={reel} />
    </article>
  );
}
