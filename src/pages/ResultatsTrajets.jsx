import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

// Mock des trajets disponibles
const trajetsMock = [
  { chauffeur: "Ali", prix: "50 000 GNF", heure: "08:30" },
  { chauffeur: "Mamadou", prix: "55 000 GNF", heure: "09:00" },
  { chauffeur: "Fatou", prix: "60 000 GNF", heure: "09:30" },
];

export default function ResultatsTrajets() {
  const location = useLocation();
  const navigate = useNavigate();
  const { reservation } = location.state || null;

  React.useEffect(() => {
    if (!reservation) {
      navigate("/dashboard");
    }
  }, [reservation, navigate]);

  if (!reservation) return null;

  const boutonStyleBase = {
    fontWeight: "600",
    padding: "10px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
    cursor: "pointer",
    width: "100%",
    fontFamily: "Arial, sans-serif",
    border: "none",
    textAlign: "center",
    textDecoration: "none",
    display: "block",
  };

  const handleReserverTrajet = (trajet) => {
    alert(`Trajet réservé avec ${trajet.chauffeur} à ${trajet.heure} pour ${trajet.prix}`);
    // Ici tu pourrais appeler une API pour enregistrer la réservation
  };

  return (
    <> 
    <Navbar />
    <div style={{ padding: 20, maxWidth: 800, margin: "0 auto" }}>
      <h1 style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20 }}>Résultats des trajets</h1>

      {/* Infos réservation */}
      <div style={{ marginBottom: 20, padding: 20, backgroundColor: "white", borderRadius: 10, boxShadow: "0 2px 6px rgba(0,0,0,0.2)" }}>
        <p><strong>De :</strong> {reservation.depart}</p>
        <p><strong>À :</strong> {reservation.arrivee}</p>
        <p><strong>Date :</strong> {reservation.date} - <strong>Heure :</strong> {reservation.time}</p>
        <p><strong>Type :</strong> {reservation.type} - <strong>Passagers :</strong> {reservation.pax}</p>
      </div>

      <h2 style={{ fontSize: 20, fontWeight: "600", marginBottom: 10 }}>Trajets disponibles</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {trajetsMock.map((t, index) => (
          <div key={index} style={{ padding: 20, backgroundColor: "white", borderRadius: 10, boxShadow: "0 2px 6px rgba(0,0,0,0.2)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p><strong>Chauffeur :</strong> {t.chauffeur}</p>
              <p><strong>Heure :</strong> {t.heure}</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, width: 120 }}>
              <p style={{ fontWeight: "600" }}>{t.prix}</p>
              <button
                style={{ ...boutonStyleBase, backgroundColor: "#22c55e", color: "white" }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = "#16a34a")}
                onMouseLeave={(e) => (e.target.style.backgroundColor = "#22c55e")}
                onClick={() => handleReserverTrajet(t)}
              >
                Réserver
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}
