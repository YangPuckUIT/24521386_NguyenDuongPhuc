import { useReelState, useReelDispatch } from "../hooks/useReels";

const players = [
  { value: "all", label: "All evidence" },
  { value: "Himass", label: "Himass" },
  { value: "TanVuu", label: "TanVuu" },
];

export default function Header() {
  const { reels, playerFilter, stageFilter } = useReelState();

  const dispatch = useReelDispatch();

  const stages = [...new Set(reels.map((reel) => reel.stage))].sort();

  return (
    <header className="site-header">
      <div className="header-main">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true" />

          <div>
            <h1>Evidence Archive</h1>
            <p>Himass / TanVuu</p>
          </div>
        </div>

        <span className="edition">VOL. 01 / 2026</span>
      </div>

      <div className="filter-bar">
        <nav className="player-navigation" aria-label="Filter by player">
          {players.map((player) => (
            <button
              key={player.value}
              type="button"
              aria-pressed={playerFilter === player.value}
              onClick={() =>
                dispatch({
                  type: "SET_PLAYER_FILTER",
                  payload: player.value,
                })
              }
            >
              {player.label}
            </button>
          ))}
        </nav>

        <div className="stage-filter">
          <label htmlFor="stage-filter">Stage</label>

          <select
            id="stage-filter"
            value={stageFilter}
            onChange={(event) =>
              dispatch({
                type: "SET_STAGE_FILTER",
                payload: event.target.value,
              })
            }
          >
            <option value="all">All stages</option>

            {stages.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
