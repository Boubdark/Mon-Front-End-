import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaTaxi, FaClipboardList, FaSignOutAlt } from "react-icons/fa";

const linkStyle = {
  textDecoration: "none",
  color: "#fff",
  fontWeight: "600",
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "10px 15px",
  borderRadius: "6px",
  marginBottom: "10px",
  transition: "background 0.3s",
};

export default function SidebarClient() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 🔹 Supprime le token côté front
    sessionStorage.removeItem("token");

    // 🔹 Redirige vers la page profil
    navigate("/profil");
  };

  return (
    <div
      style={{
        width: "240px",
        backgroundColor: "#2c3e50",
        color: "#fff",
        padding: "20px",
        position: "fixed",
        top: 0,
        bottom: 0,
        left: 0,
        boxShadow: "2px 0 8px rgba(0,0,0,0.2)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#FFD700" }}>
        TaxiApp
      </h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>
          <Link to="/client" style={linkStyle}>
            <FaTaxi /> Réserver un trajet
          </Link>
        </li>
        <li>
          <Link to="/mes-reservations" style={linkStyle}>
            <FaClipboardList /> Mes réservations
          </Link>
        </li>
        <li>
          <button
            onClick={handleLogout}
            style={{
              ...linkStyle,
              background: "transparent",
              border: "none",
              color: "#e74c3c",
              cursor: "pointer",
              width: "100%",
              textAlign: "left",
            }}
          >
            <FaSignOutAlt /> Déconnexion
          </button>
        </li>
      </ul>
    </div>
  );
}
