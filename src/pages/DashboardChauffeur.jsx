import React, { useEffect, useState } from "react";
import { FaRoute, FaCalendarAlt, FaMoneyBillWave, FaSpinner } from "react-icons/fa";
import api from "../api";
import SidebarDriver from "../components/SidebarDriver";

export default function DriverDashboard() {
  const [reservations, setReservations] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingTripId, setUpdatingTripId] = useState(null);

  // 🔹 Récupérer toutes les réservations assignées au chauffeur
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

  // 🔹 Mettre à jour le statut du trajet
  const updateStatus = async (tripId, status) => {
    try {
      setUpdatingTripId(tripId);
      await api.patch(`/trajets/driver/${tripId}/status`, { status });
      fetchReservations();
    } catch (err) {
      console.error("Erreur mise à jour statut:", err);
    } finally {
      setUpdatingTripId(null);
    }
  };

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

  // 🔹 Filtrage et recherche
  const filteredTrips = tripsArray.filter((t) => {
    const matchesFilter = activeFilter === "all" || t.status === activeFilter;
    const matchesSearch =
      t.trip.origin.toLowerCase().includes(search.toLowerCase()) ||
      t.trip.destination.toLowerCase().includes(search.toLowerCase()) ||
      t.reservations.some((r) => r.user.nom.toLowerCase().includes(search.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "en cours":
        return "#FFFACD";
      case "accepté":
        return "#ADD8E6";
      case "terminé":
        return "#90EE90";
      case "annulé":
        return "#F08080";
      default:
        return "#f0f0f0";
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      <SidebarDriver active="dashboard" />

      <div style={{ flex: 1, padding: "20px", backgroundColor: "#f8f9fa" }}>
        {/* HEADER */}
        <header style={{ marginBottom: "20px", textAlign: "center" }}>
          <h1 style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", color: "#2c3e50", fontSize: "24px" }}>
            <FaRoute /> Tableau de bord chauffeur
          </h1>
        </header>

        {/* FILTRES & RECHERCHE */}
        <section style={{ marginBottom: "20px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", padding: "12px", backgroundColor: "#fff", borderRadius: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
          <div>
            {["all", "en cours", "accepté", "terminé"].map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                style={{
                  marginRight: "8px",
                  padding: "6px 12px",
                  borderRadius: "6px",
                  border: activeFilter === f ? "2px solid #FFD700" : "1px solid #ccc",
                  backgroundColor: "#fff",
                  cursor: "pointer",
                  fontWeight: activeFilter === f ? "bold" : "normal",
                  fontSize: "13px",
                }}
              >
                {f === "all" ? "Tous" : f === "en cours" ? "À venir" : f === "accepté" ? "Acceptés" : "Terminés"}
              </button>
            ))}
          </div>

          <input
            type="text"
            placeholder="Rechercher par ville ou client..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: "6px 12px", borderRadius: "6px", border: "1px solid #ccc", minWidth: "180px", fontSize: "13px" }}
          />
        </section>

        {/* LISTE DES TRAJETS */}
        {loading ? (
          <div style={{ textAlign: "center", marginTop: "30px", color: "#555" }}>
            <FaSpinner className="spin" style={{ fontSize: "36px", marginBottom: "12px" }} />
            <p>Chargement des réservations...</p>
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
                <div key={t.trip._id} style={{ backgroundColor: getStatusColor(t.status), padding: "16px", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.08)" }}>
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
                      <div style={{ width: `${progressPercent}%`, backgroundColor: "#4CAF50", height: "100%", borderRadius: "8px" }} />
                    </div>
                    <p style={{ fontSize: "13px", fontWeight: "bold" }}>Places restantes : {placesRestantes}</p>

                    {/* Affichage des clients avec badge */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {t.reservations.map((r) => (
                        <span
                          key={r._id}
                          style={{
                            backgroundColor: "#FFD700",
                            padding: "4px 8px",
                            borderRadius: "6px",
                            fontSize: "12px",
                            fontWeight: "bold",
                          }}
                        >
                          {r.seats} {r.seats > 1 ? "places" : "place"} - {r.user.nom}
                        </span>
                      ))}
                    </div>

                    <p style={{ fontWeight: "bold", fontSize: "13px", marginTop: "6px" }}>Statut : {t.status}</p>
                  </div>

                  {/* Boutons statut */}
                  <div style={{ marginTop: "8px", display: "flex", gap: "8px" }}>
                    {t.status === "en cours" && (
                      <button
                        onClick={() => updateStatus(t.trip._id, "accepté")}
                        disabled={updatingTripId === t.trip._id}
                        style={{ flex: 1, padding: "8px", borderRadius: "6px", border: "none", backgroundColor: "#FFD700", cursor: "pointer", fontWeight: "bold", fontSize: "13px" }}
                      >
                        {updatingTripId === t.trip._id ? "Mise à jour..." : "Accepter"}
                      </button>
                    )}
                    {t.status === "accepté" && (
                      <button
                        onClick={() => updateStatus(t.trip._id, "terminé")}
                        disabled={updatingTripId === t.trip._id}
                        style={{ flex: 1, padding: "8px", borderRadius: "6px", border: "none", backgroundColor: "#4CAF50", color: "#fff", cursor: "pointer", fontWeight: "bold", fontSize: "13px" }}
                      >
                        {updatingTripId === t.trip._id ? "Mise à jour..." : "Terminer"}
                      </button>
                    )}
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
