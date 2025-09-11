import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaHome, FaBus, FaTaxi, FaClipboardList, FaUsers, FaSignOutAlt } from "react-icons/fa";

const AdminSidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("token"); // supprime le token
    navigate("/profil"); // redirection vers page profil
  };

  const linkStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",              // espacement icône/texte
    padding: "12px 15px",     // padding vertical + horizontal
    color: "#fff",
    textDecoration: "none",
    marginBottom: "12px",     // interligne entre les items
    borderRadius: "6px",
    transition: "background 0.3s, transform 0.2s",
    fontSize: "16px",
  };

  const linkHoverStyle = {
    backgroundColor: "#34495e",
    transform: "translateX(3px)",
  };

  const buttonStyle = {
    ...linkStyle,
    background: "transparent",
    border: "none",
    cursor: "pointer",
    width: "100%",
    textAlign: "left",
  };

  return (
    <div style={styles.sidebar}>
       <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#FFD700" }}>
        TaxiApp
      </h2>
      <ul style={styles.menu}>
        <li>
          <Link
            to="/admin-dashboard"
            style={linkStyle}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyle)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, buttonStyle)}
          >
            <FaHome /> Tableau de bord
          </Link>
        </li>
        <li>
          <Link
            to="/admin"
            style={linkStyle}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyle)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, buttonStyle)}
          >
            <FaBus /> Créer un trajet
          </Link>
        </li>
        <li>
          <Link
            to="/drivers"
            style={linkStyle}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyle)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, buttonStyle)}
          >
            <FaTaxi /> Liste des chauffeurs
          </Link>
        </li>
        <li>
          <Link
            to="/reservations"
            style={linkStyle}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyle)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, buttonStyle)}
          >
            <FaClipboardList /> Réservations
          </Link>
        </li>
        <li>
          <Link
            to="/users"
            style={linkStyle}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyle)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, buttonStyle)}
          >
            <FaUsers /> Utilisateurs
          </Link>
        </li>
        <li>
          <button
            onClick={handleLogout}
            style={buttonStyle}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyle)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, buttonStyle)}
          >
            <FaSignOutAlt /> Déconnexion
          </button>
        </li>
      </ul>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "240px",
    height: "100vh",
    background: "#2c3e50",
    color: "#fff",
    padding: "30px 20px",      // espace plus grand autour du contenu
    position: "fixed",
    left: 0,
    top: 0,
    boxSizing: "border-box",
  },
  title: {
    marginBottom: "40px",      // titre plus bas
    fontSize: "24px",
    textAlign: "center",
    letterSpacing: "1px",
  },
  menu: {
    listStyle: "none",
    padding: 0,
  },
};

export default AdminSidebar;
