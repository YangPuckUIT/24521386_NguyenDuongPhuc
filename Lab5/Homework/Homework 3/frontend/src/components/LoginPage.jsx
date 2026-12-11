import { useState } from "react";

import { MessageSquare, ShieldCheck, Zap } from "lucide-react";

import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();

  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleLogin() {
    setPending(true);
    setError("");

    try {
      await login();
    } catch (error) {
      setError(error.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="brand-icon">
          <MessageSquare size={30} />
        </div>

        <span className="eyebrow">LAB 5 / HOMEWORK 3</span>

        <h1>Community Chat</h1>

        <p className="login-description">
          Join the conversation in a secure, real-time community workspace.
        </p>

        <div className="login-features">
          <span>
            <ShieldCheck size={18} />
            Secure authentication
          </span>

          <span>
            <Zap size={18} />
            Real-time messaging
          </span>
        </div>

        <button
          className="google-button"
          disabled={pending}
          onClick={handleLogin}
        >
          {pending ? "Signing in..." : "Continue with Google"}
        </button>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <small className="login-footer">
          Powered by Firebase, MongoDB and Pusher.
        </small>
      </section>
    </main>
  );
}
