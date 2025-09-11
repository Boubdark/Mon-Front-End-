import React, { useEffect, useState } from "react";
import { FaRoute, FaCalendarAlt, FaMoneyBillWave, FaChair, FaSpinner } from "react-icons/fa";
import api from "../api";
import SidebarDriver from "../components/SidebarDriver";

export default function MesTrajets() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // 🔹 Récupérer toutes les réservations du chauffeur
  const fetchReservations = async () => {
    try {
      setLoading(true);
      const res = await api.get("/reservations/driver/me");
      setReservations(res.data);
    } catch (err) {
      console.error("Erreur récupération réservations:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  // 🔹 Regrouper les réservations par trajet
  const groupedByTrip = reservations.reduce((acc, r) => {
    const tripId = r.trip._id;
    if (!acc[tripId]) {
      acc[tripId] = {
        trip: r.trip,
        reservations: [],
        status: r.status,
      };
    }
    acc[tripId].reservations.push(r);
    return acc;
  }, {});

  const tripsArray = Object.values(groupedByTrip);

  // 🔹 Filtrage par recherche
  const filteredTrips = tripsArray.filter((t) => {
    const matchesSearch =
      t.trip.origin.toLowerCase().includes(search.toLowerCase()) ||
      t.trip.destination.toLowerCase().includes(search.toLowerCase()) ||
      t.reservations.some((r) => r.user.nom.toLowerCase().includes(search.toLowerCase()));
    return matchesSearch;
  });

  const getProgressColor = (percent) => {
    if (percent === 100) return "#F08080"; // complet
    if (percent >= 70) return "#FFD700"; // presque complet
    return "#4CAF50"; // disponible
  };

  const getBadgeColor = (seats) => {
    if (seats >= 3) return "#FF6B6B";
    if (seats === 2) return "#FFD93D";
    return "#6BCB77";
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      <SidebarDriver active="mes-trajets" />

      <div style={{ flex: 1, padding: "20px", backgroundColor: "#f8f9fa" }}>
        <header style={{ marginBottom: "20px", textAlign: "center" }}>
          <h1 style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", color: "#2c3e50", fontSize: "24px" }}>
            <FaRoute /> Mes trajets
          </h1>

          <input
            type="text"
            placeholder="Rechercher par ville ou client..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: "6px 12px", borderRadius: "6px", border: "1px solid #ccc", minWidth: "180px", fontSize: "13px", marginTop: "12px" }}
          />
        </header>

        {loading ? (
          <div style={{ textAlign: "center", marginTop: "30px", color: "#555" }}>
            <FaSpinner className="spin" style={{ fontSize: "36px", marginBottom: "12px" }} />
            <p>Chargement des trajets...</p>
            <style>{`
              .spin { animation: spin 1s linear infinite; }
              @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
            `}</style>
          </div>
        ) : filteredTrips.length === 0 ? (
          <p style={{ textAlign: "center", color: "#777" }}>Aucun trajet disponible</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
            {filteredTrips.map((t) => {
              const totalReserved = t.reservations.reduce((sum, r) => sum + r.seats, 0);
              const placesRestantes = t.trip.seatsTotal - totalReserved;
              const progressPercent = Math.round((totalReserved / t.trip.seatsTotal) * 100);

              return (
                <div key={t.trip._id} style={{ backgroundColor: "#fff", padding: "16px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", borderTop: `6px solid ${t.status === "terminé" ? "#90EE90" : t.status === "accepté" ? "#ADD8E6" : "#FFFACD"}` }}>
                  <div style={{ marginBottom: "10px" }}>
                    <h3 style={{ marginBottom: "6px", color: "#34495e", fontSize: "16px" }}>
                      {t.trip.origin} → {t.trip.destination}
                    </h3>
                    <p style={{ fontSize: "13px" }}>
                      <FaCalendarAlt style={{ marginRight: "5px" }} /> {new Date(t.trip.date).toLocaleDateString()}
                    </p>
                    <p style={{ fontSize: "13px" }}>
                      <FaMoneyBillWave style={{ marginRight: "5px" }} /> {t.trip.price} GNF
                    </p>

                    {/* Progress bar */}
                    <div style={{ backgroundColor: "#e0e0e0", borderRadius: "8px", height: "12px", margin: "8px 0" }}>
                      <div style={{ width: `${progressPercent}%`, backgroundColor: getProgressColor(progressPercent), height: "100%", borderRadius: "8px", transition: "width 0.3s" }} />
                    </div>
                    <p style={{ fontSize: "13px", fontWeight: "bold" }}>Places restantes : {placesRestantes}</p>

                    {/* Badges clients */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {t.reservations.map((r) => (
                        <span
                          key={r._id}
                          style={{
                            backgroundColor: getBadgeColor(r.seats),
                            padding: "4px 8px",
                            borderRadius: "6px",
                            fontSize: "12px",
                            fontWeight: "bold",
                            cursor: "default",
                            transition: "transform 0.2s",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                        >
                          {r.seats} {r.seats > 1 ? "places" : "place"} - {r.user.nom}
                        </span>
                      ))}
                    </div>

                    <p style={{ fontWeight: "bold", fontSize: "13px", marginTop: "6px" }}>Statut : {t.status}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
