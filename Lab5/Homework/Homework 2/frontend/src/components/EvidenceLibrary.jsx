import { useState } from "react";
import { Library } from "lucide-react";

export default function EvidenceLibrary({
  reels,
  loading,
  error,
  selectedId,
  onSelect,
}) {
  const [player, setPlayer] = useState("all");

  const visibleReels = reels.filter(
    (reel) => player === "all" || reel.player === player,
  );

  return (
    <section className="panel">
      <div className="panel-heading">
        <Library size={20} aria-hidden="true" />
        <h2>Evidence Library</h2>
      </div>

      <label htmlFor="player-filter">Filter by player</label>

      <select
        id="player-filter"
        value={player}
        onChange={(event) => setPlayer(event.target.value)}
      >
        <option value="all">All players</option>
        <option value="Himass">Himass</option>
        <option value="TanVuu">TanVuu</option>
      </select>

      {loading && <p role="status">Loading evidence...</p>}

      {error && <p role="alert">{String(error)}</p>}

      {!loading && !error && visibleReels.length === 0 && (
        <p>No evidence found.</p>
      )}

      <div className="evidence-list">
        {visibleReels.map((reel) => (
          <button
            type="button"
            key={reel._id}
            className={`evidence-card ${
              selectedId === reel._id ? "selected" : ""
            }`}
            aria-pressed={selectedId === reel._id}
            onClick={() => onSelect(reel._id)}
          >
            <strong>{reel.title}</strong>

            <span>
              {reel.player} · {reel.stage}
            </span>

            <small>Status: {reel.verificationStatus}</small>
          </button>
        ))}
      </div>
    </section>
  );
}
