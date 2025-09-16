// DashboardClient.jsx
import React, { useEffect, useState } from "react";
import {
  FaUser,
  FaRoute,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaChair,
  FaBusAlt,
  FaSpinner,
} from "react-icons/fa";
import { FiCheckCircle, FiXCircle } from "react-icons/fi";
import api from "../api";
import SidebarClient from "../components/SidebarClient";
import Topbar from "../components/ClientTopbar"; // ton topbar existant

export default function DashboardClient() {
  const [trajets, setTrajets] = useState([]);
  const [filteredTrajets, setFilteredTrajets] = useState([]);
  const [selectedTrajet, setSelectedTrajet] = useState(null);
  const [seats, setSeats] = useState(1);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [filterOrigin, setFilterOrigin] = useState("");
  const [filterDestination, setFilterDestination] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false); // état du sidebar

  // récupération trajets
  useEffect(() => {
    const fetchTrajets = async () => {
      try {
        setFetching(true);
        const res = await api.get("/trajets/all");
        const today = new Date();
        const available = res.data.filter(
          (t) =>
            t.seatsTotal - t.seatsReserved > 0 && new Date(t.date) >= today
        );
        setTrajets(available);
        setFilteredTrajets(available);
      } catch (err) {
        setError("Impossible de charger les trajets");
      } finally {
        setFetching(false);
      }
    };
    fetchTrajets();
  }, []);

  // filtres
  useEffect(() => {
    let temp = [...trajets];
    if (filterOrigin) temp = temp.filter((t) => t.origin === filterOrigin);
    if (filterDestination)
      temp = temp.filter((t) => t.destination === filterDestination);
    if (filterDate)
      temp = temp.filter(
        (t) =>
          new Date(t.date).toLocaleDateString() ===
          new Date(filterDate).toLocaleDateString()
      );
    setFilteredTrajets(temp);
  }, [filterOrigin, filterDestination, filterDate, trajets]);

  // réservation
  const handleReservation = async () => {
    if (!selectedTrajet) return;
    const placesDisponibles =
      selectedTrajet.seatsTotal - selectedTrajet.seatsReserved;
    if (seats > placesDisponibles) {
      setError(`⚠️ Il ne reste que ${placesDisponibles} places`);
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      await api.post(
        "/reservations",
        { trip: selectedTrajet._id, seats },
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        }
      );

      setMessage("✅ Réservation confirmée !");
      setTrajets((prev) =>
        prev.map((t) =>
          t._id === selectedTrajet._id
            ? { ...t, seatsReserved: t.seatsReserved + seats }
            : t
        )
      );
      setSelectedTrajet(null);
      setSeats(1);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la réservation");
    } finally {
      setLoading(false);
    }
  };

  const origins = [...new Set(trajets.map((t) => t.origin))];
  const destinations = [...new Set(trajets.map((t) => t.destination))];
  const dates = [
    ...new Set(
      trajets.map((t) => new Date(t.date).toISOString().split("T")[0])
    ),
  ];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Sidebar */}
      <SidebarClient
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      <div
        style={{
          flex: 1,
          transition: "margin-left 0.3s",
          marginLeft: sidebarOpen ? "240px" : "70px",
        }}
      >
        {/* Topbar */}
        <Topbar />

        {/* Contenu principal */}
        <div style={{ padding: "15px", backgroundColor: "#f8f9fa" }}>
          <div
            style={{
              backgroundColor: "#fff",
              padding: "15px",
              borderRadius: "10px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
              marginBottom: "20px",
            }}
          >
            <h1
              style={{
                textAlign: "center",
                color: "#2c3e50",
                fontSize: "22px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <FaBusAlt style={{ fontSize: "22px" }} /> Trajets disponibles
            </h1>
            <div
              style={{
                width: "60px",
                height: "2px",
                backgroundColor: "#D4A017",
                margin: "8px auto",
                borderRadius: "2px",
              }}
            ></div>

            {/* Filtres */}
            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "10px",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <select
                value={filterOrigin}
                onChange={(e) => setFilterOrigin(e.target.value)}
                style={{
                  padding: "8px",
                  fontSize: "14px",
                  minWidth: "130px",
                }}
              >
                <option value="">Départ</option>
                {origins.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
              <select
                value={filterDestination}
                onChange={(e) => setFilterDestination(e.target.value)}
                style={{
                  padding: "8px",
                  fontSize: "14px",
                  minWidth: "130px",
                }}
              >
                <option value="">Arrivée</option>
                {destinations.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <select
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                style={{
                  padding: "8px",
                  fontSize: "14px",
                  minWidth: "130px",
                }}
              >
                <option value="">Date</option>
                {dates.map((d) => (
                  <option key={d} value={d}>
                    {new Date(d).toLocaleDateString()}
                  </option>
                ))}
              </select>
              <button
                onClick={() => {
                  setFilterOrigin("");
                  setFilterDestination("");
                  setFilterDate("");
                }}
                style={{
                  padding: "8px 16px",
                  backgroundColor: "black",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: "14px",
                }}
              >
                Réinitialiser
              </button>
            </div>
          </div>

          {/* Messages */}
          {error && (
            <div
              style={{
                color: "red",
                textAlign: "center",
                marginBottom: "15px",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              {error}
            </div>
          )}
          {message && (
            <div
              style={{
                color: "green",
                textAlign: "center",
                marginBottom: "15px",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              {message}
            </div>
          )}

          {/* Chargement / Liste trajets */}
          {fetching ? (
            <div
              style={{
                textAlign: "center",
                marginTop: "40px",
                color: "#555",
              }}
            >
              <FaSpinner
                className="spin"
                style={{ fontSize: "35px", marginBottom: "12px" }}
              />
              <p>Chargement des trajets...</p>
              <style>{`.spin { animation: spin 1s linear infinite; } @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
            </div>
          ) : filteredTrajets.length === 0 ? (
            <p style={{ color: "#777", textAlign: "center" }}>
              Aucun trajet disponible
            </p>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                gap: "15px",
              }}
            >
              {filteredTrajets.map((t) => {
                const placesDisponibles = t.seatsTotal - t.seatsReserved;
                return (
                  <div
                    key={t._id}
                    style={{
                      backgroundColor: "#fff",
                      padding: "12px",
                      borderRadius: "10px",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <h3
                        style={{
                          marginBottom: "6px",
                          color: "#34495e",
                          fontSize: "16px",
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        <FaRoute /> {t.origin} → {t.destination}
                      </h3>
                      <p style={{ fontSize: "14px" }}>
                        <FaUser /> {t.driver?.nom || t.driver?.email}
                      </p>
                      <p style={{ fontSize: "14px" }}>
                        <FaCalendarAlt /> {new Date(t.date).toLocaleDateString()}
                      </p>
                      <p style={{ fontSize: "14px" }}>
                        <FaMoneyBillWave /> {t.price} GNF
                      </p>
                      <p style={{ fontSize: "14px" }}>
                        <FaChair /> {placesDisponibles} places dispo
                      </p>
                    </div>
                    <button
                      onClick={() => setSelectedTrajet(t)}
                      style={{
                        marginTop: "10px",
                        padding: "8px",
                        backgroundColor: "#D4A017",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontWeight: "bold",
                        fontSize: "14px",
                      }}
                    >
                      Réserver
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Modal réservation */}
          {selectedTrajet && (
            <div
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "rgba(0,0,0,0.5)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1000,
              }}
            >
              <div
                style={{
                  background: "#fff",
                  padding: "20px",
                  borderRadius: "10px",
                  maxWidth: "380px",
                  width: "90%",
                  textAlign: "center",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                }}
              >
                <h3 style={{ marginBottom: "8px", fontSize: "18px" }}>
                  Confirmer réservation
                </h3>
                <p style={{ fontSize: "14px" }}>
                  <strong>
                    {selectedTrajet.origin} → {selectedTrajet.destination}
                  </strong>
                </p>
                <p style={{ fontSize: "14px" }}>
                  <FaUser /> {selectedTrajet.driver?.nom || selectedTrajet.driver?.email}
                </p>
                <p style={{ fontSize: "14px" }}>
                  <FaCalendarAlt />{" "}
                  {new Date(selectedTrajet.date).toLocaleDateString()}
                </p>
                <p style={{ fontSize: "14px" }}>
                  <FaChair />{" "}
                  {selectedTrajet.seatsTotal - selectedTrajet.seatsReserved}{" "}
                  places dispo
                </p>

                <label
                  style={{
                    display: "block",
                    margin: "12px 0",
                    fontSize: "14px",
                  }}
                >
                  Nombre de places :
                  <input
                    type="number"
                    min="1"
                    max={
                      selectedTrajet.seatsTotal - selectedTrajet.seatsReserved
                    }
                    value={seats}
                    onChange={(e) => setSeats(Number(e.target.value))}
                    style={{
                      marginLeft: "8px",
                      width: "50px",
                      padding: "4px",
                    }}
                  />
                </label>

                <div
                  style={{
                    marginTop: "12px",
                    display: "flex",
                    justifyContent: "center",
                    gap: "8px",
                  }}
                >
                  <button
                    onClick={handleReservation}
                    disabled={loading}
                    style={{
                      padding: "6px 10px",
                      backgroundColor: "#28a745",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontWeight: "bold",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "14px",
                    }}
                  >
                    {loading ? <FaSpinner className="spin" /> : <FiCheckCircle />}{" "}
                    {loading ? " Réservation..." : " Confirmer"}
                  </button>
                  <button
                    onClick={() => setSelectedTrajet(null)}
                    style={{
                      padding: "6px 10px",
                      backgroundColor: "#e74c3c",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "14px",
                    }}
                  >
                    <FiXCircle /> Annuler
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
