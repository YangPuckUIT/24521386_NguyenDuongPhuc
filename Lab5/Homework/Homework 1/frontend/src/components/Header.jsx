import { useReelState, useReelDispatch } from "../hooks/useReels";

export default function Header() {
  const { playerFilter } = useReelState();
  const dispatch = useReelDispatch();

  const players = [
    { value: "all", label: "All evidence" },
    { value: "Himass", label: "Himass" },
    { value: "TanVuu", label: "TanVuu" },
  ];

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
    </header>
  );
}
