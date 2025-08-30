import React from "react";

export default function ListeChauffeurs({ chauffeurs }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {chauffeurs.map((c) => (
        <div
          key={c.id}
          style={{
            padding: 12,
            border: "1px solid #ddd",
            borderRadius: 8,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <strong>{c.nom}</strong> - {c.typeVoiture} - {c.prix} GNF
          </div>
          <button
            style={{
              backgroundColor: "#22c55e",
              color: "white",
              border: "none",
              padding: "6px 12px",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            Réserver
          </button>
        </div>
      ))}
    </div>
  );
}
