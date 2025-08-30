import React from "react";
import { useNavigate } from "react-router-dom";
import ReservationForm from "../components/ReservationForm";
import Carte from "../components/Carte";

export default function Dashboard() {
  const navigate = useNavigate();

  const [formData, setFormData] = React.useState({
    depart: "",
    arrivee: "",
    date: new Date().toISOString().split("T")[0],
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    pax: 1,
    type: "eco",
  });

  const handleQuote = (data) => {
    setFormData(data);
  };

  const handleReservation = () => {
    if (!formData.depart || !formData.arrivee) {
      alert("Veuillez remplir le formulaire avant de réserver !");
      return;
    }
    navigate("/resultats-trajets", { state: { reservation: formData } });
  };

  const boutonStyleBase = {
    fontWeight: "600",
    padding: "12px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
    cursor: "pointer",
    width: "100%",
    fontFamily: "Arial, sans-serif",
    border: "none",
    textAlign: "center",
    textDecoration: "none",
    display: "block",
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: 20 }}>Dashboard client</h1>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
        {/* Formulaire à gauche */}
        <div style={{ flex: "0 1 420px" }}>
          <ReservationForm onQuote={handleQuote} onAddresses={() => {}} />
          <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 12 }}>
            <button
              onClick={handleReservation}
              style={{ ...boutonStyleBase, backgroundColor: "#22c55e", color: "white" }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#16a34a")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#22c55e")}
            >
              Réserver trajet
            </button>

            
          </div>
        </div>

        {/* Carte à droite */}
        <div style={{ flex: "1 1 0", minHeight: "600px" }}>
          <Carte />
        </div>
      </div>
    </div>
  );
}
