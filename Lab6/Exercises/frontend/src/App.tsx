import AuthDialog from "./components/AuthDialog";
import { useAuth } from "./hooks/useAuth";
import "./App.css";

export default function App() {
  const { user, loading, logout } = useAuth();

  return (
    <main className="app">
      <header className="header">
        <h1>Social Evidence Feed</h1>

        {loading ? (
          <p>Loading...</p>
        ) : user ? (
          <div className="auth-actions">
            <span>{user.displayName || user.email}</span>
            <button type="button" onClick={() => void logout()}>
              Sign out
            </button>
          </div>
        ) : (
          <AuthDialog />
        )}
      </header>

      <section>
        <h2>#JusticeForHimassTanVuu</h2>
        <p>Community evidence and verification platform.</p>
      </section>
    </main>
  );
}
