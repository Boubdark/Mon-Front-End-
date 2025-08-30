import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const navStyle = {
    backgroundColor: "black",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 1rem",
    position: "fixed",
    top: 0,
    width: "100%",
    zIndex: 50,
  };

  const ulStyle = {
    listStyle: "none",
    display: "flex",
    gap: "2rem",
    margin: 0,
    padding: 0
  };

  const linkStyle = {
    color: "white", 
    textDecoration: "none",
    fontWeight: "bold",
  };

  const linkHover = (e) => (e.target.style.color = "#CCCCCC"); 
  const linkLeave = (e) => (e.target.style.color = "white");

  return (
    <nav style={navStyle}>
      <div style={{ fontWeight: "bold", fontSize: "1.5rem", color: "white" }}>
        Taxi Guinée
      </div>
      <ul style={ulStyle}>
        <li>
          <Link
            to="/"
            style={linkStyle}
            onMouseEnter={linkHover}
            onMouseLeave={linkLeave}
          >
            Accueil
          </Link>
        </li>
        <li>
          <Link
            to="/about"
            style={linkStyle}
            onMouseEnter={linkHover}
            onMouseLeave={linkLeave}
          >
            A propos
          </Link>
        </li>
        <li>
          <Link
            to="/trajets"
            style={linkStyle}
            onMouseEnter={linkHover}
            onMouseLeave={linkLeave}
          >
            Trajets
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
