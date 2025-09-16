// MesReservations.jsx
import React, { useEffect, useState } from "react";
import { FaTrashAlt, FaEdit, FaClock, FaCar, FaUser, FaMoneyBillWave } from "react-icons/fa";
import api from "../api";
import SidebarClient from "../components/SidebarClient";
import TopbarClient from "../components/ClientTopbar";

export default function MesReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 2;

  // 🔹 État du sidebar
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // 🔹 Récupérer les réservations
  const fetchReservations = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await api.get("/reservations/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReservations(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors du chargement des réservations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm("Voulez-vous vraiment annuler cette réservation ?")) return;

    try {
      const token = localStorage.getItem("token");
      await api.delete(`/reservations/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReservations(reservations.filter(r => r._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Erreur lors de l'annulation");
    }
  };

  const handleEdit = (id) => {
    alert(`Fonction modification pour la réservation ${id} à implémenter.`);
  };

  // 🔹 Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentReservations = reservations.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(reservations.length / itemsPerPage);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      {/* Sidebar */}
      <SidebarClient
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      <div style={{ flex: 1, marginLeft: sidebarOpen ? "240px" : "80px", transition: "margin-left 0.3s" }}>
        {/* Topbar */}
        <TopbarClient toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        <div style={{ padding: "20px", backgroundColor: "#f5f6fa", minHeight: "calc(100vh - 60px)" }}>
          <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#333" }}>📄 Mes réservations</h1>

          {loading && <p style={{ textAlign: "center" }}>Chargement...</p>}
          {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}
          {!loading && reservations.length === 0 && <p style={{ textAlign: "center" }}>Aucune réservation trouvée.</p>}

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {currentReservations.map((reservation) => {
              const trip = reservation.trip;
              return (
                <div
                  key={reservation._id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "15px",
                    backgroundColor: "#fff",
                    borderRadius: "8px",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                  }}
                >
                  <div>
                    {trip ? (
                      <>
                        <p><FaCar style={{ marginRight: "8px", color: "#FFD700" }} /><strong>{trip.origin}</strong> → {trip.destination}</p>
                        <p><FaClock style={{ marginRight: "8px", color: "#3498db" }} />{new Date(trip.date).toLocaleDateString()}</p>
                        <p><FaUser style={{ marginRight: "8px", color: "#2ecc71" }} />{trip.driver?.nom || trip.driver?.email || "Chauffeur inconnu"}</p>
                        <p><FaMoneyBillWave style={{ marginRight: "8px", color: "#e67e22" }} />{trip.price} GNF</p>
                      </>
                    ) : (
                      <p style={{ color: "red" }}>⚠️ Trajet supprimé ou non disponible</p>
                    )}
                    <p><strong>Places :</strong> {reservation.seats || 1} | <strong>Statut :</strong> {reservation.status || "En attente"}</p>
                  </div>

                  <div style={{ display: "flex", gap: "10px" }}>
                    <button onClick={() => handleEdit(reservation._id)} style={buttonStyle("#4CAF50")}><FaEdit /> Modifier</button>
                    <button onClick={() => handleCancel(reservation._id)} style={buttonStyle("#E74C3C")}><FaTrashAlt /> Annuler</button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination controls */}
          {totalPages > 1 && (
            <div style={{ display: "flex", justifyContent: "center", marginTop: "20px", gap: "10px" }}>
              <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>◀</button>
              {[...Array(totalPages)].map((_, i) => (
                <button key={i} onClick={() => goToPage(i + 1)} style={{ fontWeight: currentPage === i + 1 ? "bold" : "normal" }}>{i + 1}</button>
              ))}
              <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>▶</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 🔹 Bouton style
const buttonStyle = (bgColor) => ({
  backgroundColor: bgColor,
  border: "none",
  color: "white",
  padding: "8px 12px",
  borderRadius: "6px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "5px",
  fontWeight: "bold",
});
