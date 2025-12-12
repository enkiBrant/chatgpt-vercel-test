"use client";

import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAnswer(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      setAnswer(data.answer || data.error || "Erreur inconnue");
    } catch {
      setAnswer("Erreur réseau");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ maxWidth: 600, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Test ChatGPT + Vercel</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Pose une question à ChatGPT"
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit" disabled={loading || !message}>
          {loading ? "..." : "Envoyer"}
        </button>
      </form>

      {answer && (
        <div style={{ marginTop: 24, padding: 12, border: "1px solid #ddd" }}>
          <strong>Réponse :</strong>
          <p>{answer}</p>
        </div>
      )}
    </main>
  );
}
