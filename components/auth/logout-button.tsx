"use client";

import { useState } from "react";

import { authClient } from "@/lib/auth-client";

export default function LogoutButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setLoading(true);
    setError("");

    const { error: signOutError } = await authClient.signOut();

    setLoading(false);

    if (signOutError) {
      setError(signOutError.message ?? "Impossible de se déconnecter");
      return;
    }

    window.location.replace("/login");
  }

  return (
    <div className="grid gap-1">
      <button type="button" disabled={loading} onClick={handleLogout}>
        {loading ? "Déconnexion..." : "Se déconnecter"}
      </button>
      {error && (
        <span role="alert" className="text-xs text-destructive">
          {error}
        </span>
      )}
    </div>
  );
}
