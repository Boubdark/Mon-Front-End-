// SidebarClient.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaTaxi, FaClipboardList, FaSignOutAlt, FaEnvelope, FaBars } from "react-icons/fa";

export default function SidebarClient({ isOpen, onToggle }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    navigate("/profil");
  };

  return (
    <div
      style={{
        width: isOpen ? "240px" : "70px", // 🔹 70px fermé
        backgroundColor: "#2c3e50",
        color: "#fff",
        padding: "20px 10px",
        position: "fixed",
        top: 0,
        bottom: 0,
        left: 0,
        boxShadow: "2px 0 8px rgba(0,0,0,0.2)",
        fontFamily: "Arial, sans-serif",
        transition: "width 0.3s",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: isOpen ? "flex-start" : "center",
      }}
    >
      {/* Bouton toggle */}
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: isOpen ? "flex-end" : "center",
          marginBottom: "20px",
        }}
      >
        <button
          onClick={onToggle}
          style={{
            background: "transparent",
            border: "none",
            color: "#FFD700",
            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          <FaBars />
        </button>
      </div>

      {/* Nom de l’app visible seulement si ouvert */}
      {isOpen && (
        <h2
          style={{
            textAlign: "center",
            marginBottom: "30px",
            color: "#FFD700",
            fontSize: "20px",
            width: "100%",
          }}
        >
          TaxiApp
        </h2>
      )}

      {/* Liens */}
      <ul style={{ listStyle: "none", padding: 0, width: "100%" }}>
        <li>
          <Link to="/client" style={linkStyle(isOpen)}>
            <FaTaxi /> {isOpen && <span>Réserver un trajet</span>}
          </Link>
        </li>
        <li>
          <Link to="/mes-reservations" style={linkStyle(isOpen)}>
            <FaClipboardList /> {isOpen && <span>Mes réservations</span>}
          </Link>
        </li>
        <li>
          <Link to="/complain" style={linkStyle(isOpen)}>
            <FaEnvelope /> {isOpen && <span>Plaintes / Contact</span>}
          </Link>
        </li>
        <li>
          <button
            onClick={handleLogout}
            style={{
              ...linkStyle(isOpen),
              background: "transparent",
              border: "none",
              color: "#e74c3c",
              width: "100%",
              textAlign: isOpen ? "left" : "center",
            }}
          >
            <FaSignOutAlt /> {isOpen && <span>Déconnexion</span>}
          </button>
        </li>
      </ul>
    </div>
  );
}

// Styles dynamiques pour les liens
const linkStyle = (isOpen) => ({
  textDecoration: "none",
  color: "#fff",
  fontWeight: "600",
  display: "flex",
  alignItems: "center",
  gap: isOpen ? "10px" : "0",
  padding: "10px 15px",
  borderRadius: "6px",
  marginBottom: "10px",
  transition: "all 0.3s",
  whiteSpace: "nowrap",
  overflow: "hidden",
  justifyContent: isOpen ? "flex-start" : "center",
});
