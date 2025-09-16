import React, { useState, useEffect } from "react";
import api from "../api";
import SidebarAdmin from "../components/AdminSidebar";
import AdminTopbar from "../components/AdminTopbar";

export default function Trajet() {
  const [trajets, setTrajets] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Charger tous les trajets disponibles
  useEffect(() => {
    const fetchTrajets = async () => {
      try {
        const res = await api.get("/trajets/all");
        setTrajets(res.data);
      } catch (err) {
        setError("Impossible de charger les trajets");
      }
    };
    fetchTrajets();
  }, []);

  // Réserver un trajet
  const handleReservation = async (trajetId) => {
    const trajet = trajets.find((t) => t._id === trajetId);

    if (!trajet || trajet.seatsAvailable <= 0) {
      setError("Plus de places disponibles pour ce trajet !");
      return;
    }

    setLoading(true);
    setMessage("");
    setError("");

    try {
      await api.post(
        "/reservations",
        { trip: trajetId, seats: 1 },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );

      // Mise à jour locale du nombre de places disponibles
      setTrajets(
        trajets.map((t) =>
          t._id === trajetId
            ? { ...t, seatsAvailable: t.seatsAvailable - 1 }
            : t
        )
      );

      setMessage("✅ Réservation confirmée !");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la réservation");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      {/* Sidebar */}
      <SidebarAdmin isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Contenu principal */}
      <div
        style={{
          flex: 1,
          marginLeft: isSidebarOpen ? "240px" : "60px",
          transition: "margin-left 0.3s",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Topbar */}
        <AdminTopbar title="Trajets Disponibles" toggleSidebar={toggleSidebar} />

        {/* Contenu */}
        <div style={{ padding: "25px", flex: 1, backgroundColor: "#f4f5f7" }}>
          {error && (
            <div style={{ color: "red", textAlign: "center", marginBottom: "15px", fontWeight: "bold" }}>
              {error}
            </div>
          )}
          {message && (
            <div style={{ color: "green", textAlign: "center", marginBottom: "15px", fontWeight: "bold" }}>
              {message}
            </div>
          )}

          <div style={cardStyle}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead style={{ backgroundColor: "#FFD700", color: "#2c3e50" }}>
                <tr>
                  <th style={thStyle}>Départ</th>
                  <th style={thStyle}>Arrivée</th>
                  <th style={thStyle}>Date</th>
                  <th style={thStyle}>Chauffeur</th>
                  <th style={thStyle}>Prix</th>
                  <th style={thStyle}>Places</th>
                  <th style={thStyle}>Action</th>
                </tr>
              </thead>
              <tbody>
                {trajets.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center", padding: "15px" }}>
                      Aucun trajet disponible.
                    </td>
                  </tr>
                ) : (
                  trajets.map((t, i) => (
                    <tr key={t._id} style={{ backgroundColor: i % 2 === 0 ? "#f9f9f9" : "#fff" }}>
                      <td style={tdStyle}>{t.origin}</td>
                      <td style={tdStyle}>{t.destination}</td>
                      <td style={tdStyle}>{new Date(t.date).toLocaleDateString()}</td>
                      <td style={tdStyle}>{t.driver?.nom || t.driver?.email || "Inconnu"}</td>
                      <td style={tdStyle}>{t.price} GNF</td>
                      <td style={tdStyle}>{t.seatsAvailable} / {t.seatsTotal}</td>
                      <td style={tdStyle}>
                        <button
                          onClick={() => handleReservation(t._id)}
                          disabled={loading || t.seatsAvailable <= 0}
                          style={{
                            backgroundColor: t.seatsAvailable <= 0 ? "#ccc" : "#28a745",
                            color: "white",
                            padding: "8px 12px",
                            border: "none",
                            borderRadius: "5px",
                            cursor: t.seatsAvailable <= 0 ? "not-allowed" : "pointer",
                          }}
                        >
                          {t.seatsAvailable <= 0 ? "Complet" : loading ? "⏳..." : "Réserver"}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// Styles
const cardStyle = {
  backgroundColor: "#fff",
  padding: "25px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
};
const thStyle = { padding: "12px", border: "1px solid #ddd" };
const tdStyle = { padding: "12px", border: "1px solid #ddd" };
