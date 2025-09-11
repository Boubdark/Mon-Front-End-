// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import SidebarAdmin from "../components/AdminSidebar";
import api from "../api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// 🎨 Couleurs pour les graphiques
const COLORS = ["#2ecc71", "#3498db", "#f1c40f", "#e74c3c"];

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    trajets: 0,
    chauffeurs: 0,
    clients: 0,
    revenus: 0,
  });
  const [trajets, setTrajets] = useState([]);
  const [reservations, setReservations] = useState([]);

  // Charger les données
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trajetsRes, usersRes, reservationsRes] = await Promise.all([
          api.get("/trajets/all"),
          api.get("/users/getUsers"),
          api.get("/reservations"),
        ]);

        const trajetsData = trajetsRes.data;
        const usersData = usersRes.data;
        const reservationsData = reservationsRes.data;

        setTrajets(trajetsData.slice(-5)); // 5 derniers trajets
        setReservations(reservationsData.slice(-5)); // 5 dernières réservations

        const chauffeurs = usersData.filter((u) => u.role === "driver").length;
        const clients = usersData.filter((u) => u.role === "client").length;

        const revenus = reservationsData.reduce(
          (acc, r) => acc + (r.places * r.trip.price),
          0
        );

        setStats({
          trajets: trajetsData.length,
          chauffeurs,
          clients,
          revenus,
        });
      } catch (err) {
        console.error("Erreur lors du chargement des données", err);
      }
    };

    fetchData();
  }, []);

  // Préparer les données pour les graphiques
  const trajetsParMois = [
    { mois: "Jan", trajets: 5 },
    { mois: "Fév", trajets: 7 },
    { mois: "Mar", trajets: 10 },
    { mois: "Avr", trajets: 3 },
  ]; // 👉 tu pourras remplacer par un vrai calcul

  const reservationsParChauffeur = [
    { name: "Chauffeur A", value: 12 },
    { name: "Chauffeur B", value: 8 },
    { name: "Chauffeur C", value: 5 },
  ]; // 👉 pareil, à calculer dynamiquement si besoin

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f5f6fa" }}>
      <SidebarAdmin />

      <div style={{ flex: 1, marginLeft: "260px", padding: "25px" }}>
        <h1 style={{ textAlign: "center", color: "#2c3e50", marginBottom: "30px" }}>
          Tableau de bord
        </h1>

        {/* --- Statistiques --- */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", marginBottom: "40px" }}>
          <StatCard title="Trajets publiés" value={stats.trajets} color="#3498db" />
          <StatCard title="Chauffeurs" value={stats.chauffeurs} color="#2ecc71" />
          <StatCard title="Clients" value={stats.clients} color="#f1c40f" />
          <StatCard title="Revenus" value={`${stats.revenus} GNF`} color="#e74c3c" />
        </div>

        {/* --- Graphiques --- */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "40px" }}>
          {/* Trajets par mois */}
          <div style={cardStyle}>
            <h3 style={cardTitleStyle}>Trajets publiés par mois</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={trajetsParMois}>
                <XAxis dataKey="mois" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="trajets" fill="#3498db" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Réservations par chauffeur */}
          <div style={cardStyle}>
            <h3 style={cardTitleStyle}>Réservations par chauffeur</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={reservationsParChauffeur}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  fill="#8884d8"
                  label
                >
                  {reservationsParChauffeur.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* --- Derniers trajets --- */}
        <div style={cardStyle}>
          <h3 style={cardTitleStyle}>Derniers trajets publiés</h3>
          {trajets.length === 0 ? (
            <p style={{ color: "#777", textAlign: "center" }}>Aucun trajet récent.</p>
          ) : (
            <table style={tableStyle}>
              <thead>
                <tr style={tableHeaderStyle}>
                  <th style={thStyle}>Départ</th>
                  <th style={thStyle}>Arrivée</th>
                  <th style={thStyle}>Date</th>
                  <th style={thStyle}>Chauffeur</th>
                </tr>
              </thead>
              <tbody>
                {trajets.map((t) => (
                  <tr key={t._id}>
                    <td style={tdStyle}>{t.origin}</td>
                    <td style={tdStyle}>{t.destination}</td>
                    <td style={tdStyle}>{new Date(t.date).toLocaleDateString()}</td>
                    <td style={tdStyle}>{t.driver?.nom || "Inconnu"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* --- Dernières réservations --- */}
        <div style={cardStyle}>
          <h3 style={cardTitleStyle}>Dernières réservations</h3>
          {reservations.length === 0 ? (
            <p style={{ color: "#777", textAlign: "center" }}>Aucune réservation récente.</p>
          ) : (
            <table style={tableStyle}>
              <thead>
                <tr style={tableHeaderStyle}>
                  <th style={thStyle}>Client</th>
                  <th style={thStyle}>Trajet</th>
                  <th style={thStyle}>Places</th>
                </tr>
              </thead>
              <tbody>
                {reservations.map((r) => (
                  <tr key={r._id}>
                    <td style={tdStyle}>{r.client?.nom || "Inconnu"}</td>
                    <td style={tdStyle}>{`${r.trip.origin} → ${r.trip.destination}`}</td>
                    <td style={tdStyle}>{r.places}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

// --- Composants utilitaires ---
const StatCard = ({ title, value, color }) => (
  <div style={{ background: color, color: "#fff", padding: "20px", borderRadius: "10px", textAlign: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
    <h2 style={{ fontSize: "24px", marginBottom: "10px" }}>{value}</h2>
    <p style={{ margin: 0, fontWeight: "bold" }}>{title}</p>
  </div>
);

const cardStyle = {
  backgroundColor: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
};

const cardTitleStyle = {
  marginBottom: "15px",
  color: "#2c3e50",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "14px",
};

const tableHeaderStyle = {
  backgroundColor: "#2c3e50",
  color: "#fff",
};

const thStyle = {
  padding: "10px",
  textAlign: "left",
};

const tdStyle = {
  padding: "10px",
  borderBottom: "1px solid #eee",
};
