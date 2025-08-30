import React from "react";
import { mockTarifs } from "../mockTarifs";

export default function ListeTarifs() {
  return (
    <div style={{ border: "1px solid #ddd", padding: 10, borderRadius: 8, marginTop: 12 }}>
      <h3>💰 Tarifs Disponibles</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {mockTarifs.map((t, index) => (
          <li
            key={index}
            style={{
              marginBottom: 8,
              padding: 8,
              borderBottom: "1px solid #ccc",
            }}
          >
            {t.depart} → {t.arrivee} : {t.prix} GNF
          </li>
        ))}
      </ul>
    </div>
  );
}
