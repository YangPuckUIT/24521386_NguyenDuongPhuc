import Header from "./components/Header";
import ReelFeed from "./components/ReelFeed";

import "./App.css";
import "./styles/responsive.css";

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <ReelFeed />

      <footer className="site-footer">
        <span>Telemetry Evidence Archive</span>
        <span>Scroll to explore ↓</span>
      </footer>
    </div>
  );
}
