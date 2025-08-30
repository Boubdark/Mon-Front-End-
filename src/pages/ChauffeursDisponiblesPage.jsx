import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const chauffeursMock = [
  { nom: "Ali", tel: "622-123-456", typeVoiture: "Berline" },
  { nom: "Mamadou", tel: "622-654-321", typeVoiture: "SUV" },
  { nom: "Fatou", tel: "622-987-654", typeVoiture: "Minibus" },
  { nom: "Saliou", tel: "622-555-555", typeVoiture: "SUV" },
  { nom: "Aminata", tel: "622-111-222", typeVoiture: "Berline" },
];

export default function ChauffeursDisponibles() {
  const navigate = useNavigate();
  const [filtre, setFiltre] = useState("Tous");

  const handleFiltreChange = (e) => setFiltre(e.target.value);

  const chauffeursFiltres =
    filtre === "Tous"
      ? chauffeursMock
      : chauffeursMock.filter((c) => c.typeVoiture === filtre);

  const handleReserverChauffeur = (chauffeur) => {
    alert(`Vous avez choisi de réserver ${chauffeur.nom} (${chauffeur.typeVoiture})`);
  };

  return (
    <div style={{ padding: 20, maxWidth: 1000, margin: "0 auto", fontFamily: "Arial, sans-serif" }}>
      
      {/* Icône retour */}
      <div style={{ marginBottom: 20 }}>
      <span
        onClick={() => navigate("/dashboard")}
        style={{
          fontSize: 28,
          cursor: "pointer",
          color: "#FFD700", // Flèche en jaune taxi
          fontWeight: "bold",
        }}
        title="Retour au Dashboard"
      >
        ⬅️
      </span>
    </div>


      {/* Titre */}
      <h1
        style={{
          fontSize: 28,
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: 30,
          color: "#FFCC00",
        }}
      >
        Chauffeurs disponibles
      </h1>

      {/* Filtre */}
      <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
        <label style={{ fontWeight: "600", fontSize: 16 }}>Filtrer par type :</label>
        <select
          value={filtre}
          onChange={handleFiltreChange}
          style={{ padding: 8, borderRadius: 6, border: "1px solid #ccc", fontSize: 14 }}
        >
          <option value="Tous">Tous</option>
          <option value="Berline">Berline</option>
          <option value="SUV">SUV</option>
          <option value="Minibus">Minibus</option>
        </select>
      </div>

      {/* Liste des chauffeurs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 20 }}>
        {chauffeursFiltres.map((chauffeur, index) => (
          <div
            key={index}
            style={{
              padding: 20,
              backgroundColor: "white",
              borderRadius: 12,
              boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              borderTop: "5px solid #FFCC00",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 6px 14px rgba(0,0,0,0.25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.15)";
            }}
          >
            <div>
              <p><strong>Nom :</strong> {chauffeur.nom}</p>
              <p><strong>Téléphone :</strong> {chauffeur.tel}</p>
              <p><strong>Type voiture :</strong> {chauffeur.typeVoiture}</p>
            </div>
            <button
              onClick={() => handleReserverChauffeur(chauffeur)}
              style={{
                padding: "10px",
                backgroundColor: "#22c55e",
                color: "white",
                border: "none",
                borderRadius: 8,
                fontWeight: "600",
                cursor: "pointer",
                boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#16a34a")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#22c55e")}
            >
              Réserver ce chauffeur
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
