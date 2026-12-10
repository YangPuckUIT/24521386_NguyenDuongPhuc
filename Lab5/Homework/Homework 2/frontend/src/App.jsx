import { useWebMCP } from "./hooks/useWebMCP.js";
import "./App.css";

function App() {
  const { supported, registered, error } = useWebMCP();

  return (
    <main>
      <h1>Evidence & Chat Copilot</h1>

      <section aria-live="polite">
        <h2>WebMCP Status</h2>

        <p>Browser support: {supported ? "Available" : "Unavailable"}</p>

        <p>Registered tools: {registered.length}/3</p>

        {error && <p role="alert">{error}</p>}

        {!supported && (
          <p>WebMCP is unavailable. Human interface remains accessible.</p>
        )}

        <ul>
          {registered.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;
