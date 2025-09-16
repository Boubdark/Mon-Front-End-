// About.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import logo from "../assets/logoprojet.jpg";

const About = () => {
  const navigate = useNavigate();

  const handleReservation = () => {
    navigate("/login");
  };

  return (
    <>
      <Navbar />
      <main style={{ fontFamily: "Arial, sans-serif", padding: "2rem", backgroundColor: "#f8f9fa" }}>
        {/* Header / Hero */}
        <section
          style={{
            maxWidth: "1000px",
            margin: "2rem auto",
            textAlign: "center",
            padding: "2rem",
            backgroundColor: "#fff",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h1 style={{ fontSize: "2.8rem", color: "#FFD700", marginBottom: "1rem" }}>
            Sama Auto – Taxi Guinée
          </h1>
          <p style={{ fontSize: "1.2rem", color: "#555", lineHeight: 1.6 }}>
            Votre service de transport sûr, rapide et accessible partout en Guinée.
          </p>
          <img
            src={logo}
            alt="Taxi service"
            style={{ width: "100%", maxHeight: "300px", objectFit: "cover", borderRadius: "10px", marginTop: "1.5rem" }}
          />
          <button
            onClick={handleReservation}
            style={{
              marginTop: "2rem",
              padding: "1rem 2rem",
              fontSize: "1.2rem",
              fontWeight: "bold",
              backgroundColor: "#FFD700",
              color: "#000",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
          >
            Réservez maintenant
          </button>
        </section>

        {/* Notre mission */}
        <section
          style={{
            maxWidth: "900px",
            margin: "2rem auto",
            padding: "2rem",
            backgroundColor: "#fff",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          }}
        >
          <h2 style={{ fontSize: "2rem", color: "#2c3e50", marginBottom: "1rem" }}>Notre mission</h2>
          <p style={{ fontSize: "1.1rem", color: "#555", lineHeight: 1.6 }}>
            Offrir un service de transport fiable, rapide et sécurisé à tous nos clients, avec des tarifs accessibles et transparents.
          </p>
        </section>

        {/* Notre histoire */}
        <section
          style={{
            maxWidth: "900px",
            margin: "2rem auto",
            padding: "2rem",
            backgroundColor: "#fff",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <h2 style={{ fontSize: "2rem", color: "#2c3e50" }}>Notre histoire</h2>
          <p style={{ fontSize: "1.1rem", color: "#555", lineHeight: 1.6, textAlign: "center" }}>
            Fondé en 2023, Sama Auto modernise le service de taxi en Guinée avec des véhicules confortables, des chauffeurs qualifiés et une réservation simple via notre application.
          </p>
          <img
            src={logo}
            alt="Taxi service"
            style={{ width: "100%", maxHeight: "300px", objectFit: "cover", borderRadius: "10px" }}
          />
        </section>

        {/* Nos valeurs */}
        <section
          style={{
            maxWidth: "900px",
            margin: "2rem auto 4rem auto",
            padding: "2rem",
            backgroundColor: "#fff",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          }}
        >
          <h2 style={{ fontSize: "2rem", color: "#2c3e50", marginBottom: "1rem" }}>Nos valeurs</h2>
          <ul style={{ fontSize: "1.1rem", color: "#555", lineHeight: 1.8, paddingLeft: "1.2rem" }}>
            <li> Fiabilité – Nous respectons nos engagements.</li>
            <li> Sécurité – Des trajets sécurisés pour tous nos clients.</li>
            <li> Professionnalisme – Chauffeurs formés et ponctuels.</li>
            <li> Proximité – Nous restons à l’écoute de vos besoins.</li>
          </ul>
        </section>
      </main>
    </>
  );
};

export default About;
