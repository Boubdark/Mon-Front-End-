import React, { useState, useEffect } from "react";
import api from "../api";

export default function ReservationForm({ trajets, selectedTrajet, setSelectedTrajet, setMessage, setError }) {
  const [depart, setDepart] = useState("");
  const [arrivee, setArrivee] = useState("");
  const [seats, setSeats] = useState(1);
  const [loading, setLoading] = useState(false);

  // Met à jour selectedTrajet automatiquement quand départ + arrivée changent
  useEffect(() => {
    const trajet = trajets.find(
      (t) => t.origin === depart && t.destination === arrivee
    );
    setSelectedTrajet(trajet || null);

    // Réinitialiser le nombre de places lorsque le trajet change
    setSeats(1);
  }, [depart, arrivee, trajets]);

  const handleReservation = async () => {
    if (!selectedTrajet) {
      setError("Le trajet choisi n'existe pas.");
      return;
    }

    if (seats < 1 || seats > selectedTrajet.seatsTotal) {
      setError(`Veuillez choisir un nombre de places entre 1 et ${selectedTrajet.seatsTotal}`);
      return;
    }

    setLoading(true);
    setMessage("");
    setError("");

    try {
      await api.post(
        "/reservations",
        { trip: selectedTrajet._id, seats },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setMessage(`✅ Réservation de ${seats} place(s) confirmée !`);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la réservation");
    } finally {
      setLoading(false);
    }
  };

  // Extraire toutes les villes uniques pour les listes déroulantes
  const villesDepart = [...new Set(trajets.map(t => t.origin))];
  const villesArrivee = [...new Set(trajets.map(t => t.destination))];

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", display: "flex", flexDirection: "column", gap: 15 }}>
      <label>
        Départ:
        <select value={depart} onChange={e => setDepart(e.target.value)}>
          <option value="">-- Choisir départ --</option>
          {villesDepart.map(v => <option key={v} value={v}>{v}</option>)}
        </select>
      </label>

      <label>
        Arrivée:
        <select value={arrivee} onChange={e => setArrivee(e.target.value)}>
          <option value="">-- Choisir arrivée --</option>
          {villesArrivee.map(v => <option key={v} value={v}>{v}</option>)}
        </select>
      </label>

      {selectedTrajet && (
        <>
          <label>
            Nombre de places (max {selectedTrajet.seatsTotal}):
            <input
              type="number"
              min="1"
              max={selectedTrajet.seatsTotal}
              value={seats}
              onChange={e => setSeats(Number(e.target.value))}
            />
          </label>

          <div style={{ padding: 10, backgroundColor: "#fff", borderRadius: 6, boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
            <p><strong>Date:</strong> {new Date(selectedTrajet.date).toLocaleDateString()}</p>
            <p><strong>Chauffeur:</strong> {selectedTrajet.driver?.nom || selectedTrajet.driver?.email}</p>
            <p><strong>Prix:</strong> {selectedTrajet.price} GNF</p>
          </div>
        </>
      )}

      <button
        onClick={handleReservation}
        disabled={loading || !selectedTrajet}
        style={{ padding: 12, borderRadius: 6, backgroundColor: "#28a745", color: "#fff", cursor: "pointer" }}
      >
        {loading ? "⏳..." : "Réserver"}
      </button>
    </div>
  );
}
