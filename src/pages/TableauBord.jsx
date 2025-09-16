import React, { useEffect, useState } from "react";
import SidebarAdmin from "../components/AdminSidebar";
import AdminTopbar from "../components/AdminTopbar";
import api from "../api";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";

const COLORS = ["#2ecc71", "#3498db", "#f1c40f", "#e74c3c"];

export default function AdminDashboard() {
  const [stats, setStats] = useState({ trajets: 0, chauffeurs: 0, clients: 0, revenus: 0 });
  const [trajets, setTrajets] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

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
        let reservationsData = reservationsRes.data;

        // 🔥 Enrichir les réservations avec les infos du client si c’est juste un id
        reservationsData = await Promise.all(
          reservationsData.map(async (r) => {
            if (typeof r.passenger === "string") {
              try {
                const userRes = await api.get(`/users/${r.passenger}`);
                return { ...r, passenger: userRes.data };
              } catch (err) {
                console.error("Erreur récupération user:", err);
                return { ...r, passenger: { nom: "Inconnu" } };
              }
            }
            return r;
          })
        );

        setTrajets(trajetsData.slice(-5));
        setReservations(reservationsData.slice(-5));

        const chauffeurs = usersData.filter((u) => u.role === "driver").length;
        const clients = usersData.filter((u) => u.role === "passenger").length;
        const revenus = reservationsData.reduce((acc, r) => acc + (r.places * r.trip.price), 0);

        setStats({ trajets: trajetsData.length, chauffeurs, clients, revenus });
      } catch (err) {
        console.error("Erreur lors du chargement des données", err);
      }
    };
    fetchData();
  }, []);

  const trajetsParMois = [
    { mois: "Jan", trajets: 5 },
    { mois: "Fév", trajets: 7 },
    { mois: "Mar", trajets: 10 },
    { mois: "Avr", trajets: 3 },
  ];

  const reservationsParChauffeur = [
    { name: "Chauffeur A", value: 12 },
    { name: "Chauffeur B", value: 8 },
    { name: "Chauffeur C", value: 5 },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f5f6fa" }}>
      {/* Sidebar */}
      <SidebarAdmin isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Wrapper du contenu + topbar */}
      <div
        style={{
          flex: 1,
          marginLeft: isSidebarOpen ? "240px" : "60px",
          transition: "margin-left 0.3s",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Topbar sticky */}
        <div style={{ position: "sticky", top: 0, zIndex: 1000 }}>
          <AdminTopbar title="Tableau de bord" toggleSidebar={toggleSidebar} />
        </div>

        {/* Contenu scrollable */}
        <div style={{ padding: "25px", overflowY: "auto", flex: 1 }}>
          {/* Statistiques */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginBottom: "40px"
          }}>
            <StatCard title="Trajets publiés" value={stats.trajets} color="#3498db" />
            <StatCard title="Chauffeurs" value={stats.chauffeurs} color="#2ecc71" />
            <StatCard title="Clients" value={stats.clients} color="#f1c40f" />
            <StatCard title="Revenus" value={`${stats.revenus} GNF`} color="#e74c3c" />
          </div>

          {/* Graphiques */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "40px" }}>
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

          {/* Derniers trajets */}
          <div style={cardStyle}>
            <h3 style={cardTitleStyle}>Derniers trajets publiés</h3>
            {trajets.length === 0 ? (
              <p style={{ color: "#777", textAlign: "center" }}>Aucun trajet récent.</p>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={tableStyle}>
                  <thead style={tableHeaderStyle}>
                    <tr>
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
              </div>
            )}
          </div>

          {/* Dernières réservations */}
          <div style={cardStyle}>
            <h3 style={cardTitleStyle}>Dernières réservations</h3>
            {reservations.length === 0 ? (
              <p style={{ color: "#777", textAlign: "center" }}>Aucune réservation récente.</p>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={tableStyle}>
                  <thead style={tableHeaderStyle}>
                    <tr>
                      <th style={thStyle}>Client</th>
                      <th style={thStyle}>Trajet</th>
                      <th style={thStyle}>Places</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reservations.map((r) => (
                      <tr key={r._id}>
                        <td style={tdStyle}>{r.passenger?.nom || r.passenger?.email || "Inconnu"}</td>
                        <td style={tdStyle}>{`${r.trip.origin} → ${r.trip.destination}`}</td>
                        <td style={tdStyle}>{r.places}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Composants utilitaires ---
const StatCard = ({ title, value, color }) => (
  <div style={{
    background: color,
    color: "#fff",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  }}>
    <h2 style={{ fontSize: "24px", marginBottom: "10px" }}>{value}</h2>
    <p style={{ margin: 0, fontWeight: "bold" }}>{title}</p>
  </div>
);

const cardStyle = {
  backgroundColor: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  marginBottom: "25px"
};
const cardTitleStyle = { marginBottom: "15px", color: "#2c3e50" };
const tableStyle = { width: "100%", borderCollapse: "collapse", fontSize: "14px" };
const tableHeaderStyle = { backgroundColor: "#2c3e50", color: "#fff" };
const thStyle = { padding: "10px", textAlign: "left" };
const tdStyle = { padding: "10px", borderBottom: "1px solid #eee" };
