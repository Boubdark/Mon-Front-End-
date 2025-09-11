import React, { useEffect, useState } from "react";
import api from "../api";
import SidebarAdmin from "../components/AdminSidebar";

export default function AdminTripsDashboard() {
  const [trips, setTrips] = useState([]);
  const [reservationsByTrip, setReservationsByTrip] = useState({});
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const tripsPerPage = 2; // 🔹 2 cartes par page

  // 🔹 Charger trajets + réservations en parallèle
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [tripsRes, reservationsRes] = await Promise.all([
          api.get("/trajets/all"),
          api.get("/reservations"),
        ]);

        setTrips(tripsRes.data);

        // Pré-calculer les réservations par trajet (clé = tripId)
        const grouped = reservationsRes.data.reduce((acc, r) => {
          if (!acc[r.trip._id]) acc[r.trip._id] = [];
          acc[r.trip._id].push(r);
          return acc;
        }, {});
        setReservationsByTrip(grouped);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // 🔹 Filtrer uniquement les trajets qui ont au moins une réservation
  const tripsWithReservations = trips.filter(
    (trip) => (reservationsByTrip[trip._id] || []).length > 0
  );

  // 🔹 Pagination
  const totalPages = Math.ceil(tripsWithReservations.length / tripsPerPage);
  const indexOfLastTrip = currentPage * tripsPerPage;
  const indexOfFirstTrip = indexOfLastTrip - tripsPerPage;
  const currentTrips = tripsWithReservations.slice(
    indexOfFirstTrip,
    indexOfLastTrip
  );

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  if (loading)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "80vh",
          backgroundColor: "#f4f5f7",
        }}
      >
        <div
          style={{
            border: "5px solid #f3f3f3",
            borderTop: "5px solid #FFD700",
            borderRadius: "50%",
            width: "60px",
            height: "60px",
            animation: "spin 1s linear infinite",
          }}
        ></div>

        {/* Animation CSS */}
        <style>
          {`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>
    );

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: "#f4f5f7",
      }}
    >
      <SidebarAdmin />

      <div style={{ flex: 1, marginLeft: "260px", padding: "25px" }}>
        <h2
          style={{
            textAlign: "center",
            marginBottom: "35px",
            color: "#2c3e50",
            fontSize: "26px",
          }}
        >
          Dashboard Admin - Trajets avec Réservations
        </h2>

        {currentTrips.length === 0 ? (
          <p style={{ textAlign: "center", color: "#777", fontSize: "14px" }}>
            Aucun trajet réservé pour le moment.
          </p>
        ) : (
          <div style={{ display: "grid", gap: "15px" }}>
            {currentTrips.map((trip) => {
              const tripReservations = reservationsByTrip[trip._id] || [];
              const seatsReserved = tripReservations.reduce(
                (acc, r) => acc + (r.seats || 1),
                0
              );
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
                    e.currentTarget.style.boxShadow =
                      "0 6px 15px rgba(0,0,0,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 3px 8px rgba(0,0,0,0.08)";
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "10px",
                      fontSize: "14px",
                      color: "#2c3e50",
                    }}
                  >
                    <div>
                      <p>
                        <strong>Départ:</strong> {trip.origin}
                      </p>
                      <p>
                        <strong>Arrivée:</strong> {trip.destination}
                      </p>
                      <p>
                        <strong>Date:</strong>{" "}
                        {new Date(trip.date).toLocaleString()}
                      </p>
                      <p>
                        <strong>Prix:</strong> {trip.price} GNF
                      </p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p>
                        <strong>Places totales:</strong> {trip.seatsTotal}
                      </p>
                      <p>
                        <strong>Réservées:</strong> {seatsReserved}
                      </p>
                      <p>
                        <strong>Restantes:</strong> {seatsLeft}
                      </p>
                    </div>
                  </div>

                  <div>
                    <strong>Clients pour ce trajet:</strong>
                    <ul
                      style={{
                        paddingLeft: "15px",
                        marginTop: "4px",
                        fontSize: "13px",
                        color: "#555",
                      }}
                    >
                      {tripReservations.map((r) => (
                        <li key={r._id} style={{ marginBottom: "2px" }}>
                          {r.user?.nom || r.user?.email} -{" "}
                          <span
                            style={{
                              background: "#ffd700",
                              color: "#2c3e50",
                              padding: "2px 6px",
                              borderRadius: "8px",
                              fontWeight: "600",
                            }}
                          >
                            {r.seats || 1} place(s)
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}

            {/* 🔹 Pagination */}
            {totalPages > 1 && (
              <div
                style={{
                  marginTop: "25px",
                  textAlign: "center",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <button
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  style={{
                    padding: "6px 10px",
                    borderRadius: "6px",
                    border: "none",
                    cursor: currentPage === 1 ? "not-allowed" : "pointer",
                    backgroundColor: "#bdc3c7",
                    color: "#fff",
                    fontWeight: "600",
                  }}
                >
                  ← Précédent
                </button>

                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => goToPage(i + 1)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "6px",
                      border: "none",
                      cursor: "pointer",
                      backgroundColor:
                        currentPage === i + 1 ? "#FFD700" : "#bdc3c7",
                      color: currentPage === i + 1 ? "#2c3e50" : "#fff",
                      fontWeight: "600",
                      fontSize: "13px",
                      transition: "all 0.2s",
                    }}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  style={{
                    padding: "6px 10px",
                    borderRadius: "6px",
                    border: "none",
                    cursor:
                      currentPage === totalPages ? "not-allowed" : "pointer",
                    backgroundColor: "#bdc3c7",
                    color: "#fff",
                    fontWeight: "600",
                  }}
                >
                  Suivant →
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
