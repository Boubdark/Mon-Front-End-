import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import logo from "../assets/logoprojet.jpg"

const About = () => {
  const navigate = useNavigate();

  const handleReservation = () => {
    navigate("/Login"); // remplace "/signup" par le chemin réel de ta page d'inscription
  };

  const containerStyle = {
    maxWidth: "900px",
    margin: "4rem auto 2rem auto",
    padding: "2rem",
    textAlign: "center",
    lineHeight: "1.6",
    fontFamily: "Arial, sans-serif"
  };

  const titleStyle = {
    fontSize: "2.5rem",
    fontWeight: "bold",
    marginBottom: "1rem",
    color: "#FFD700" // couleur taxi
  };

  const sectionStyle = {
    marginBottom: "2rem"
  };

  const imageStyle = {
    width: "100%",
    maxHeight: "300px",
    objectFit: "cover",
    borderRadius: "10px",
    marginTop: "1rem"
  };

  const buttonStyle = {
    marginTop: "2rem",
    padding: "1rem 2rem",
    fontSize: "1.2rem",
    fontWeight: "bold",
    backgroundColor: "#FFD700", // jaune taxi
    color: "black",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  };

  return (
    <>
    <Navbar/>
    <div style={containerStyle}>
      <h1 style={titleStyle}>À propos de Sama Auto</h1>

      <div style={sectionStyle}>
        <h2>Notre mission</h2>
        <p>
          Offrir un service de transport sûr, rapide et accessible à tous nos clients.
        </p>
      </div>

      <div style={sectionStyle}>
        <h2>Notre histoire</h2>
        <p>
          Sama Auto a été fondé en 2023 pour moderniser le service de taxi en Guinée.
        </p>
        <img
          src={logo}
          alt="Taxi service"
          style={imageStyle}
        />
      </div>

      <div style={sectionStyle}>
        <h2>Nos valeurs</h2>
        <p>
          Fiabilité, sécurité, professionnalisme et proximité avec nos clients.
        </p>
      </div>

      {/* Bouton Réservez maintenant */}
      <button style={buttonStyle} onClick={handleReservation}>
        Réservez maintenant
      </button>
    </div>
    </>
  );
};

export default About;
