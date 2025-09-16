import React, { useEffect, useState } from "react";
import api from "../api";
import SidebarAdmin from "../components/AdminSidebar";
import AdminTopbar from "../components/AdminTopbar";
import { FaSpinner } from "react-icons/fa";

export default function AdminTripsDashboard() {
  const [trips, setTrips] = useState([]);
  const [reservationsByTrip, setReservationsByTrip] = useState({});
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [notification, setNotification] = useState(null); // {type: 'success'|'error', message: string}
  const tripsPerPage = 2;

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [tripsRes, reservationsRes] = await Promise.all([
          api.get("/trajets/all"),
          api.get("/reservations"),
        ]);

        setTrips(tripsRes.data);

        const grouped = reservationsRes.data.reduce((acc, r) => {
          if (!acc[r.trip._id]) acc[r.trip._id] = [];
          acc[r.trip._id].push(r);
          return acc;
        }, {});
        setReservationsByTrip(grouped);

      } catch (error) {
        console.error(error);
        setNotification({ type: "error", message: "Erreur lors du chargement des données" });
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const tripsWithReservations = trips.filter(
    (trip) => (reservationsByTrip[trip._id] || []).length > 0
  );

  const totalPages = Math.ceil(tripsWithReservations.length / tripsPerPage);
  const indexOfLastTrip = currentPage * tripsPerPage;
  const indexOfFirstTrip = indexOfLastTrip - tripsPerPage;
  const currentTrips = tripsWithReservations.slice(indexOfFirstTrip, indexOfLastTrip);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  // Notification automatique après 3s
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      {/* Sidebar */}
      <SidebarAdmin isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Contenu principal */}
      <div style={{ flex: 1, marginLeft: isSidebarOpen ? "240px" : "60px", transition: "margin-left 0.3s", display: "flex", flexDirection: "column" }}>
        {/* Topbar */}
        <AdminTopbar title="Trajets avec Réservations" toggleSidebar={toggleSidebar} />

        {/* Notification */}
        {notification && (
          <div
            style={{
              padding: "10px 15px",
              margin: "15px",
              borderRadius: "6px",
              backgroundColor: notification.type === "success" ? "#4CAF50" : "#F08080",
              color: "#fff",
              fontWeight: "bold",
            }}
          >
            {notification.message}
          </div>
        )}

        {/* Contenu scrollable */}
        <div style={{ flex: 1, padding: "25px", backgroundColor: "#f4f5f7", overflowY: "auto" }}>
          {loading ? (
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", height: "60vh", color: "#555" }}>
              <FaSpinner className="spin" style={{ fontSize: "40px", marginBottom: "12px" }} />
              <p>Chargement des trajets et réservations...</p>
              <style>{`
                .spin { animation: spin 1s linear infinite; }
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
              `}</style>
            </div>
          ) : currentTrips.length === 0 ? (
            <p style={{ textAlign: "center", color: "#777", fontSize: "14px" }}>
              Aucun trajet réservé pour le moment.
            </p>
          ) : (
            <div style={{ display: "grid", gap: "15px" }}>
              {currentTrips.map((trip) => {
                const tripReservations = reservationsByTrip[trip._id] || [];
                const seatsReserved = tripReservations.reduce((acc, r) => acc + (r.seats || 1), 0);
                const seatsLeft = trip.seatsTotal - seatsReserved;

                return (
                  <div
                    key={trip._id}
                    style={{
                      backgroundColor: "#fff",
                      padding: "15px 20px",
                      borderRadius: "10px",
                      boxShadow: "0 3px 8px rgba(0,0,0,0.08)",
                      transition: "transform 0.2s, box-shadow 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.12)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 3px 8px rgba(0,0,0,0.08)";
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px", fontSize: "14px", color: "#2c3e50" }}>
                      <div>
                        <p><strong>Départ:</strong> {trip.origin}</p>
                        <p><strong>Arrivée:</strong> {trip.destination}</p>
                        <p><strong>Date:</strong> {new Date(trip.date).toLocaleString()}</p>
                        <p><strong>Prix:</strong> {trip.price} GNF</p>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p><strong>Places totales:</strong> {trip.seatsTotal}</p>
                        <p><strong>Réservées:</strong> {seatsReserved}</p>
                        <p><strong>Restantes:</strong> {seatsLeft}</p>
                      </div>
                    </div>

                    <div>
                      <strong>Clients pour ce trajet:</strong>
                      <ul style={{ paddingLeft: "15px", marginTop: "4px", fontSize: "13px", color: "#555" }}>
                        {tripReservations.map((r) => (
                          <li key={r._id} style={{ marginBottom: "2px" }}>
                            {r.user?.nom || r.user?.email} -{" "}
                            <span style={{ background: "#ffd700", color: "#2c3e50", padding: "2px 6px", borderRadius: "8px", fontWeight: "600" }}>
                              {r.seats || 1} place(s)
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}

              {/* Pagination */}
              {totalPages > 1 && (
                <div style={{ marginTop: "25px", textAlign: "center", display: "flex", justifyContent: "center", alignItems: "center", gap: "6px" }}>
                  <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} style={buttonStyle}>← Précédent</button>
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => goToPage(i + 1)}
                      style={{
                        ...buttonStyle,
                        backgroundColor: currentPage === i + 1 ? "#FFD700" : "#bdc3c7",
                        color: currentPage === i + 1 ? "#2c3e50" : "#fff",
                      }}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} style={buttonStyle}>Suivant →</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Style pour les boutons de pagination
const buttonStyle = {
  padding: "6px 12px",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "13px",
  transition: "all 0.2s",
  backgroundColor: "#bdc3c7",
  color: "#fff",
};
