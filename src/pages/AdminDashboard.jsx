import React, { useState, useEffect } from "react";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import api from "../api";
import SidebarAdmin from "../components/AdminSidebar";
import Modal from "../components/TrajetModal";

export default function AdminDashboard() {
  const [trajets, setTrajets] = useState([]);
  const [chauffeurs, setChauffeurs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTrajet, setEditingTrajet] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Recherche, filtre et pagination
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all / full / available
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Charger les chauffeurs
  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const res = await api.get("/users/drivers");
        setChauffeurs(res.data);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger la liste des chauffeurs");
      }
    };
    fetchDrivers();
  }, []);

  // Charger les trajets
  useEffect(() => {
    const fetchTrajets = async () => {
      try {
        const res = await api.get("/trajets/all");
        setTrajets(res.data);
      } catch (err) {
        console.error(err);
        setError("Impossible de charger les trajets");
      }
    };
    fetchTrajets();
  }, []);

  const handleCreateOrUpdate = async (formData) => {
    setError("");
    setMessage("");
    try {
      if (editingTrajet) {
        const res = await api.put(`/trajets/${editingTrajet._id}`, formData);
        setTrajets((prev) =>
          prev.map((t) => (t._id === editingTrajet._id ? res.data : t))
        );
        setMessage("✅ Trajet modifié avec succès !");
      } else {
        const res = await api.post("/trajets", { ...formData, seatsReserved: 0 });
        setTrajets((prev) => [...prev, res.data]);
        setMessage("✅ Trajet créé avec succès !");
      }
      setShowForm(false);
      setEditingTrajet(null);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Erreur serveur");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce trajet ?")) return;
    try {
      await api.delete(`/trajets/${id}`);
      setTrajets((prev) => prev.filter((t) => t._id !== id));
      setMessage("✅ Trajet supprimé avec succès !");
    } catch (err) {
      setError("Erreur lors de la suppression du trajet");
    }
  };

  // Filtrer et rechercher
  const filteredTrajets = trajets
    .filter((t) => {
      const matchesSearch =
        t.origin.toLowerCase().includes(search.toLowerCase()) ||
        t.destination.toLowerCase().includes(search.toLowerCase()) ||
        (t.driver?.nom?.toLowerCase().includes(search.toLowerCase()) ?? false);
      if (filter === "full") return matchesSearch && t.seatsTotal === t.seatsReserved;
      if (filter === "available") return matchesSearch && t.seatsTotal > t.seatsReserved;
      return matchesSearch;
    });

  // Pagination
  const totalPages = Math.ceil(filteredTrajets.length / itemsPerPage);
  const displayedTrajets = filteredTrajets.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f5f6fa" }}>
      <SidebarAdmin />
      <div style={{ flex: 1, marginLeft: "260px", padding: "30px" }}>
        <h1 style={{ textAlign: "center", color: "#2c3e50", marginBottom: "20px", fontSize: "28px", fontWeight: "600" }}>
          Dashboard Admin
        </h1>

        {error && <Message text={error} type="error" />}
        {message && <Message text={message} type="success" />}

        {/* Recherche et filtre */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px", flexWrap: "wrap", gap: "10px" }}>
          <input
            type="text"
            placeholder="Rechercher trajet, chauffeur..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc", flex: "1 1 200px" }}
          />
          <select value={filter} onChange={(e) => { setFilter(e.target.value); setCurrentPage(1); }} style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}>
            <option value="all">Tous</option>
            <option value="full">Complet</option>
            <option value="available">Places disponibles</option>
          </select>
          <button style={createBtnStyle} onClick={() => { setEditingTrajet(null); setShowForm(true); }}>
            + Créer un trajet
          </button>
        </div>

        {/* Modal formulaire */}
        {showForm && (
          <Modal
            chauffeurs={chauffeurs}
            onClose={() => { setShowForm(false); setEditingTrajet(null); }}
            onCreate={handleCreateOrUpdate}
            initialData={editingTrajet}
          />
        )}

        {/* Tableau des trajets */}
        <div style={cardStyle}>
          <h2 style={{ marginBottom: "20px", color: "#2c3e50" }}>Trajets publiés</h2>
          {displayedTrajets.length === 0 ? (
            <p style={{ color: "#777", textAlign: "center" }}>Aucun trajet trouvé.</p>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
              <thead>
                <tr style={tableHeaderStyle}>
                  <th style={thStyle}>Départ</th>
                  <th style={thStyle}>Arrivée</th>
                  <th style={thStyle}>Date</th>
                  <th style={thStyle}>Chauffeur</th>
                  <th style={thStyle}>Prix</th>
                  <th style={thStyle}>Places totales</th>
                  <th style={thStyle}>Places dispo</th>
                  <th style={thStyle}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {displayedTrajets.map((t, i) => {
                  const placesDisponibles = t.seatsTotal - t.seatsReserved;
                  return (
                    <tr key={t._id} style={{ backgroundColor: i % 2 === 0 ? "#f9f9f9" : "#fff" }}>
                      <td style={tdStyle}>{t.origin}</td>
                      <td style={tdStyle}>{t.destination}</td>
                      <td style={tdStyle}>{new Date(t.date).toLocaleDateString()}</td>
                      <td style={tdStyle}>{t.driver?.nom || "Inconnu"}</td>
                      <td style={tdStyle}>{t.price} GNF</td>
                      <td style={tdStyle}><Badge color="#2c3e50">{t.seatsTotal}</Badge></td>
                      <td style={tdStyle}><Badge color={placesDisponibles > 0 ? "#28a745" : "#e74c3c"}>{placesDisponibles}</Badge></td>
                      <td style={tdStyle}>
                        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
                          <FaEdit style={{ color: "#3498db", cursor: "pointer", fontSize: "16px" }} onClick={() => { setEditingTrajet(t); setShowForm(true); }} title="Modifier" />
                          <FaTrashAlt style={{ color: "#e74c3c", cursor: "pointer", fontSize: "16px" }} onClick={() => handleDelete(t._id)} title="Supprimer" />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display: "flex", justifyContent: "center", marginTop: "20px", gap: "8px" }}>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  style={{
                    padding: "8px 12px",
                    borderRadius: "6px",
                    border: i + 1 === currentPage ? "2px solid #2ecc71" : "1px solid #ccc",
                    backgroundColor: i + 1 === currentPage ? "#2ecc71" : "#fff",
                    color: i + 1 === currentPage ? "#fff" : "#333",
                    cursor: "pointer",
                  }}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Composants utilitaires
const Badge = ({ color, children }) => (
  <span style={{ padding: "5px 12px", borderRadius: "20px", backgroundColor: color, color: "#fff", fontWeight: "bold", minWidth: "30px", display: "inline-block", textAlign: "center", fontSize: "13px" }}>
    {children}
  </span>
);

const Message = ({ text, type }) => (
  <div style={{ color: type === "error" ? "red" : "#28a745", marginBottom: "20px", textAlign: "center", fontWeight: "bold" }}>
    {text}
  </div>
);

// Styles
const cardStyle = { backgroundColor: "#fff", padding: "25px", borderRadius: "12px", boxShadow: "0 6px 20px rgba(0,0,0,0.08)", marginBottom: "40px" };
const createBtnStyle = { padding: "12px 25px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "bold", backgroundColor: "#FFD700", color: "#2c3e50", fontSize: "14px" };
const thStyle = { padding: "12px", borderBottom: "1px solid #ddd", textAlign: "left", fontWeight: "600" };
const tdStyle = { padding: "12px", borderBottom: "1px solid #eee", color: "#333" };
const tableHeaderStyle = { backgroundColor: "#2c3e50", color: "#fff" };
