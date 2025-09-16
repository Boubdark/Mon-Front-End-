import React, { useState } from "react";
import api from "../api";

export default function ComplainForm({ userId, tripId }) {
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/complains", { userId, tripId, message });
      setSuccess(res.data.message);
      setError("");
      setMessage("");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'envoi de la plainte");
      setSuccess("");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Décrivez votre problème..."
        required
        style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
      />
      <button type="submit" style={{ padding: "10px", backgroundColor: "#e74c3c", color: "#fff", borderRadius: "6px", fontWeight: "bold" }}>
        Envoyer la plainte
      </button>
      {success && <p style={{ color: "green" }}>{success}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
