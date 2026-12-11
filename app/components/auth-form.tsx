"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import logo from "../assets/logo-thepa.png";

type User = { firstName: string; lastName: string; email: string };

export function AuthForm() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function checkSession() {
      try {
        const response = await fetch("/api/auth/session");
        if (response.ok) setUser(await response.json());
        else if (response.status !== 401)
          setError("Impossible de vérifier votre session.");
      } catch {
        setError(
          "Impossible de vérifier votre session. Vérifiez votre connexion.",
        );
      } finally {
        setChecking(false);
      }
    }
    void checkSession();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const payload = {
      email: String(form.get("email")).trim(),
      password: String(form.get("password")),
      ...(mode === "register" && {
        firstName: String(form.get("firstName")).trim(),
        lastName: String(form.get("lastName")).trim(),
      }),
    };
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.detail || "Une erreur est survenue.");
      } else if (mode === "register") {
        setMode("login");
        setMessage(
          "Votre compte a été créé. Vous pouvez maintenant vous connecter.",
        );
      } else {
        const session = await fetch("/api/auth/session");
        if (!session.ok) throw new Error("Session indisponible");
        setUser(await session.json());
      }
    } catch {
      setError("Le service est indisponible. Réessayez plus tard.");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) throw new Error("Déconnexion impossible");
      setUser(null);
      setMessage("Vous êtes déconnecté.");
    } catch {
      setError("La déconnexion a échoué. Réessayez.");
    } finally {
      setBusy(false);
    }
  }

  function changeMode() {
    setMode(mode === "login" ? "register" : "login");
    setError("");
    setMessage("");
  }

  return (
    <main className="auth-page">
      <Link
        href="/"
        className="auth-background-brand"
        aria-label="Retour à l’accueil"
      >
        <img src={logo.src} alt="" />
      </Link>
      <section className="auth-card" aria-labelledby="auth-title">
        <Link href="/" className="auth-logo" aria-label="Retour à l’accueil">
          <img src={logo.src} alt="ThéPa" />
        </Link>
        <h1 id="auth-title">
          {user ? "Mon compte" : mode === "login" ? "Connexion" : "Inscription"}
        </h1>
        {error && (
          <p className="auth-alert" role="alert">
            {error}
          </p>
        )}
        {message && (
          <p className="auth-message" role="status">
            {message}
          </p>
        )}
        {checking ? (
          <p>Chargement...</p>
        ) : user ? (
          <div className="auth-account">
            <p>
              Bonjour {user.firstName} {user.lastName} !
            </p>
            <p>{user.email}</p>
            <button className="auth-submit" onClick={logout} disabled={busy}>
              Se déconnecter
            </button>
            <Link href="/">Retour à l’accueil</Link>
          </div>
        ) : (
          <>
            <form onSubmit={submit} className="auth-form">
              {mode === "register" && (
                <>
                  <label>
                    Prénom *
                    <input
                      name="firstName"
                      autoComplete="given-name"
                      required
                    />
                  </label>
                  <label>
                    Nom *
                    <input
                      name="lastName"
                      autoComplete="family-name"
                      required
                    />
                  </label>
                </>
              )}
              <label>
                E-mail *
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </label>
              <label>
                Mot de passe *
                <input
                  name="password"
                  type="password"
                  minLength={mode === "register" ? 8 : 1}
                  autoComplete={
                    mode === "register" ? "new-password" : "current-password"
                  }
                  required
                />
              </label>
              {mode === "register" && (
                <p className="auth-hint">8 caractères minimum</p>
              )}
              <button className="auth-submit" type="submit" disabled={busy}>
                {busy
                  ? "Veuillez patienter..."
                  : mode === "login"
                    ? "Se connecter"
                    : "Créer mon compte"}
              </button>
            </form>
            <p className="auth-switch">
              {mode === "login"
                ? "Vous n’avez pas de compte ?"
                : "Vous avez déjà un compte ?"}{" "}
              <button type="button" onClick={changeMode}>
                {mode === "login" ? "Inscrivez-vous" : "Connectez-vous"}
              </button>
            </p>
          </>
        )}
      </section>
    </main>
  );
}
