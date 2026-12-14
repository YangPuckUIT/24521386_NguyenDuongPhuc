import { useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

import { auth } from "../lib/firebase";
import { LoginSchema, RegisterSchema } from "../types/auth";

export default function AuthDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const emailId = useId();
  const passwordId = useId();
  const usernameId = useId();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  function openDialog() {
    setError("");
    dialogRef.current?.showModal();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const data = new FormData(event.currentTarget);

    const credentials = {
      email: String(data.get("email") ?? ""),
      password: String(data.get("password") ?? ""),
      username: String(data.get("username") ?? ""),
    };

    const result =
      mode === "login"
        ? LoginSchema.safeParse(credentials)
        : RegisterSchema.safeParse(credentials);

    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Invalid input");
      return;
    }

    setPending(true);

    try {
      if (mode === "login") {
        await signInWithEmailAndPassword(
          auth,
          credentials.email,
          credentials.password,
        );
      } else {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          credentials.email,
          credentials.password,
        );

        await updateProfile(userCredential.user, {
          displayName: credentials.username.trim(),
        });
      }

      dialogRef.current?.close();
    } catch {
      setError("Authentication failed. Please check your credentials.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <button type="button" onClick={openDialog}>
        Sign in
      </button>

      <dialog ref={dialogRef} aria-labelledby={titleId}>
        <h2 id={titleId}>{mode === "login" ? "Sign in" : "Create account"}</h2>

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="field">
              <label htmlFor={usernameId}>Username</label>
              <input
                id={usernameId}
                name="username"
                autoComplete="nickname"
                required
              />
            </div>
          )}

          <div className="field">
            <label htmlFor={emailId}>Email</label>
            <input
              id={emailId}
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </div>

          <div className="field">
            <label htmlFor={passwordId}>Password</label>
            <input
              id={passwordId}
              name="password"
              type="password"
              minLength={6}
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              required
            />
          </div>

          {error && <p role="alert">{error}</p>}

          <button type="submit" disabled={pending}>
            {pending
              ? "Please wait..."
              : mode === "login"
                ? "Sign in"
                : "Register"}
          </button>

          <button
            type="button"
            disabled={pending}
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
          >
            {mode === "login" ? "Create an account" : "Back to sign in"}
          </button>

          <button type="button" onClick={() => dialogRef.current?.close()}>
            Cancel
          </button>
        </form>
      </dialog>
    </>
  );
}
