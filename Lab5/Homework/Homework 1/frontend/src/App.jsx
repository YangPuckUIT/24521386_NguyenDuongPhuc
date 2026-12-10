import { useReelState, useReelDispatch } from "./hooks/useReels";

function App() {
  const { playerFilter } = useReelState();
  const dispatch = useReelDispatch();

  return (
    <main>
      <h1>Telemetry Reels</h1>

      <p>Selected player: {playerFilter}</p>

      {["all", "Himass", "TanVuu"].map((player) => (
        <button
          key={player}
          type="button"
          aria-pressed={playerFilter === player}
          onClick={() =>
            dispatch({
              type: "SET_PLAYER_FILTER",
              payload: player,
            })
          }
        >
          {player}
        </button>
      ))}

      <button type="button" onClick={() => dispatch({ type: "RESET_FILTERS" })}>
        Reset
      </button>
    </main>
  );
}

export default App;
