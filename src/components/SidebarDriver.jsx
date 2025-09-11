import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaTachometerAlt, FaCar, FaSignOutAlt } from "react-icons/fa";

export default function SidebarDriver() {
  const navigate = useNavigate();

  const linkStyle = {
    display: "flex",
    alignItems: "center",
    padding: "12px 20px",
    marginBottom: "10px",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "8px",
    transition: "background 0.2s",
    cursor: "pointer",
    background: "transparent",
    border: "none",
    fontSize: "16px",
    textAlign: "left",
  };

  const activeStyle = {
    backgroundColor: "#FFD700",
    color: "#2c3e50",
  };

  const sidebarStyle = {
    width: "240px",
    minHeight: "100vh",
    backgroundColor: "#2c3e50",
    padding: "2rem 1rem",
    boxSizing: "border-box",
  };

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    navigate("/profil"); // Redirection propre vers la page de login
  };

  return (
    <div style={sidebarStyle}>
       <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#FFD700" }}>
        TaxiApp
      </h2>

      <nav style={{ display: "flex", flexDirection: "column" }}>
        <NavLink
          to="/dashboard-chauffeur"
          style={({ isActive }) =>
            isActive ? { ...linkStyle, ...activeStyle } : linkStyle
          }
        >
          <FaTachometerAlt style={{ marginRight: "10px" }} />
          Dashboard
        </NavLink>

        <NavLink
          to="/driver/trips"
          style={({ isActive }) =>
            isActive ? { ...linkStyle, ...activeStyle } : linkStyle
          }
        >
          <FaCar style={{ marginRight: "10px" }} />
          Mes trajets
        </NavLink>

        {/* Bouton déconnexion */}
        <button
          onClick={handleLogout}
          style={{
            ...linkStyle,
            padding: "12px",
          }}
          title="Déconnexion"
        >
          <FaSignOutAlt style={{ marginRight: "10px" }} /> Déconnexion
        </button>
      </nav>
    </div>
  );
}
