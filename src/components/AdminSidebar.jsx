import React from "react";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaRoute,
  FaTaxi,
  FaClipboardList,
  FaUsers,
  FaBars,
  FaTimes,
  FaEnvelope,
} from "react-icons/fa";

const AdminSidebar = ({ isOpen, toggleSidebar }) => {
  const menuItems = [
    { type: "link", path: "/admin-dashboard", label: "Tableau de bord", icon: <FaHome /> },
    { type: "link", path: "/admin", label: "Créer un trajet", icon: <FaRoute /> },
    { type: "link", path: "/drivers", label: "Liste des chauffeurs", icon: <FaTaxi /> },
    { type: "link", path: "/reservations", label: "Réservations", icon: <FaClipboardList /> },
    { type: "link", path: "/users", label: "Utilisateurs", icon: <FaUsers /> },
    { type: "link", path: "/admin/complains", label: "Plaintes", icon: <FaEnvelope /> },
  ];

  const linkStyle = {
    display: "flex",
    alignItems: "center",
    padding: "12px",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "6px",
    transition: "background 0.3s",
    fontSize: "16px",
    whiteSpace: "nowrap",
    position: "relative",
  };

  const linkHoverStyle = { backgroundColor: "#34495e" };

  const tooltipStyle = {
    position: "absolute",
    left: "60px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "#333",
    color: "#fff",
    padding: "5px 10px",
    borderRadius: "4px",
    fontSize: "14px",
    whiteSpace: "nowrap",
    opacity: 0,
    pointerEvents: "none",
    transition: "opacity 0.2s",
  };

  return (
    <div
      style={{
        width: isOpen ? "240px" : "60px",
        transition: "width 0.3s",
        height: "100vh",
        background: "#2c3e50",
        color: "#fff",
        padding: "20px 10px",
        position: "fixed",
        top: 0,
        left: 0,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        zIndex: 1000, // <-- important
      }}

    >
      {/* Toggle Sidebar */}
      <div
        style={{
          display: "flex",
          justifyContent: isOpen ? "space-between" : "center",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        {isOpen && <h2 style={{ color: "#FFD700", fontSize: "20px" }}>TaxiApp</h2>}
        <button
          onClick={toggleSidebar}
          style={{
            background: "none",
            border: "none",
            color: "#fff",
            fontSize: "22px",
            cursor: "pointer",
          }}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Menu */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {menuItems.map((item) => (
          <li key={item.path} style={{ marginBottom: "10px" }}>
            <Link
              to={item.path}
              style={linkStyle}
              onMouseEnter={(e) => {
                Object.assign(e.currentTarget.style, linkHoverStyle);
                if (!isOpen) e.currentTarget.querySelector(".tooltip").style.opacity = 1;
              }}
              onMouseLeave={(e) => {
                Object.assign(e.currentTarget.style, linkStyle);
                if (!isOpen) e.currentTarget.querySelector(".tooltip").style.opacity = 0;
              }}
            >
              <span style={{ width: "24px", display: "flex", justifyContent: "center" }}>
                {item.icon}
              </span>
              {isOpen && <span style={{ marginLeft: "12px" }}>{item.label}</span>}
              {!isOpen && (
                <span className="tooltip" style={tooltipStyle}>
                  {item.label}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminSidebar;
