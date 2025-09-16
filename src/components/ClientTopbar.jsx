import React, { useState, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";

export default function ClientTopbar({ title = "Espace Client" }) {
  const [user, setUser] = useState({ nom: "", email: "", role: "" });

  useEffect(() => {
    const nom = sessionStorage.getItem("userName");
    const email = sessionStorage.getItem("userEmail");
    const role = sessionStorage.getItem("userRole");
    if (nom && email && role) setUser({ nom, email, role });
  }, []);

  return (
    <div
      style={{
        height: "60px",
        background: "#fff",
        borderBottom: "1px solid #ddd",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Titre de la page */}
      <h2 style={{ margin: 0, fontSize: "20px", color: "#2c3e50" }}>{title}</h2>

      {/* Profil Client */}
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <div style={{ textAlign: "right" }}>
          <p style={{ margin: 0, fontWeight: "bold" }}>{user.nom}</p>
          <p style={{ margin: 0, fontSize: "13px", color: "#555" }}>
            {user.email} ({user.role})
          </p>
        </div>
        <FaUserCircle style={{ fontSize: "35px", color: "#2c3e50" }} />
      </div>
    </div>
  );
}
