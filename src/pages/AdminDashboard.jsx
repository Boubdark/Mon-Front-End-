import React, { useState, useEffect } from "react";
import { FaEdit, FaTrashAlt, FaSpinner } from "react-icons/fa";
import api from "../api";
import SidebarAdmin from "../components/AdminSidebar";
import Modal from "../components/TrajetModal";
import AdminTopbar from "../components/AdminTopbar";

export default function AdminDashboard() {
  const [trajets, setTrajets] = useState([]);
  const [chauffeurs, setChauffeurs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTrajet, setEditingTrajet] = useState(null);
  const [loading, setLoading] = useState(true);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [globalMessage, setGlobalMessage] = useState(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const clearMessage = () => setGlobalMessage(null);

  // Disparition automatique après 4s
  useEffect(() => {
    if (globalMessage) {
      const timer = setTimeout(() => clearMessage(), 4000);
      return () => clearTimeout(timer);
    }
  }, [globalMessage]);

  // Charger trajets et chauffeurs
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [resTrajets, resDrivers] = await Promise.all([
          api.get("/trajets/all"),
          api.get("/users/drivers")
        ]);
        setTrajets(resTrajets.data);
        setChauffeurs(resDrivers.data);
      } catch (err) {
        setGlobalMessage({ text: "Erreur lors du chargement des données", type: "error" });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // CRUD
  const handleCreateOrUpdate = async (formData) => {
    clearMessage();
    try {
      if (editingTrajet) {
        const res = await api.put(`/trajets/${editingTrajet._id}`, formData);
        setTrajets(prev => prev.map(t => t._id === editingTrajet._id ? res.data : t));
        setGlobalMessage({ text: "✅ Trajet modifié avec succès !", type: "success" });
      } else {
        const res = await api.post("/trajets", { ...formData, seatsReserved: 0 });
        setTrajets(prev => [...prev, res.data]);
        setGlobalMessage({ text: "✅ Trajet créé avec succès !", type: "success" });
      }
      setShowForm(false);
      setEditingTrajet(null);
    } catch (err) {
      setGlobalMessage({ text: err.response?.data?.message || "Erreur serveur", type: "error" });
    }
  };

  const handleDelete = async (id) => {
    clearMessage();
    if (!window.confirm("Voulez-vous vraiment supprimer ce trajet ?")) return;
    try {
      await api.delete(`/trajets/${id}`);
      setTrajets(prev => prev.filter(t => t._id !== id));
      setGlobalMessage({ text: "✅ Trajet supprimé avec succès !", type: "success" });
    } catch {
      setGlobalMessage({ text: "Erreur lors de la suppression du trajet", type: "error" });
    }
  };

  const filteredTrajets = trajets.filter(t => {
    const matchesSearch = [t.origin, t.destination, t.driver?.nom || ""]
      .some(f => f.toLowerCase().includes(search.toLowerCase()));
    if (filter === "full") return matchesSearch && t.seatsTotal === t.seatsReserved;
    if (filter === "available") return matchesSearch && t.seatsTotal > t.seatsReserved;
    return matchesSearch;
  });

  const totalPages = Math.ceil(filteredTrajets.length / itemsPerPage);
  const displayedTrajets = filteredTrajets.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <SidebarAdmin isOpen={sidebarOpen} toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      {/* Contenu principal */}
      <div
        style={{
          flex: 1,
          marginLeft: sidebarOpen ? "240px" : "60px",
          transition: "margin-left 0.3s",
          display: "flex",
          flexDirection: "column",
          overflowX: "hidden",
          position: "relative"
        }}
      >
        {/* Messages globaux */}
        {globalMessage && (
          <div style={messageStyle(globalMessage.type)}>
            {globalMessage.text}
          </div>
        )}

        {/* Topbar */}
        <AdminTopbar title="Dashboard Admin" toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Contenu */}
        <div style={{ padding: "25px", flex: 1, overflowX: "auto", marginTop: "60px" }}>
          {loading ? (
            <div style={spinnerWrapper}>
              <FaSpinner className="spin" style={{ fontSize: "40px", marginBottom: "12px" }} />
              <p>Chargement des trajets et chauffeurs...</p>
              <style>{`
                .spin { animation: spin 1s linear infinite; }
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
              `}</style>
            </div>
          ) : (
            <>
              {/* Recherche / filtre / création */}
              <div style={topControlsStyle}>
                <input
                  type="text"
                  placeholder="Rechercher trajet, chauffeur..."
                  value={search}
                  onChange={e => { setSearch(e.target.value); setCurrentPage(1); clearMessage(); }}
                  style={inputStyle}
                />
                <select
                  value={filter}
                  onChange={e => { setFilter(e.target.value); setCurrentPage(1); clearMessage(); }}
                  style={selectStyle}
                >
                  <option value="all">Tous</option>
                  <option value="full">Complet</option>
                  <option value="available">Places disponibles</option>
                </select>
                <button style={createBtnStyle} onClick={() => { setEditingTrajet(null); setShowForm(true); clearMessage(); }}>
                  + Créer un trajet
                </button>
              </div>

              {/* Modal */}
              {showForm && (
                <Modal
                  chauffeurs={chauffeurs}
                  onClose={() => { setShowForm(false); setEditingTrajet(null); clearMessage(); }}
                  onCreate={handleCreateOrUpdate}
                  initialData={editingTrajet}
                />
              )}

              {/* Tableau */}
              <div style={cardStyle}>
                <h2 style={{ marginBottom: "20px" }}>Trajets publiés</h2>
                {displayedTrajets.length === 0 ? (
                  <p style={{ textAlign: "center", color: "#777" }}>Aucun trajet trouvé.</p>
                ) : (
                  <div style={{ overflowX: "auto" }}>
                    <table style={tableStyle}>
                      <thead style={tableHeaderStyle}>
                        <tr>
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
                          const availableSeats = t.seatsTotal - t.seatsReserved;
                          return (
                            <tr key={t._id} style={{ backgroundColor: i % 2 === 0 ? "#f9f9f9" : "#fff" }}>
                              <td style={tdStyle}>{t.origin}</td>
                              <td style={tdStyle}>{t.destination}</td>
                              <td style={tdStyle}>{new Date(t.date).toLocaleDateString()}</td>
                              <td style={tdStyle}>{t.driver?.nom || "Inconnu"}</td>
                              <td style={tdStyle}>{t.price} GNF</td>
                              <td style={tdStyle}><Badge color="#2c3e50">{t.seatsTotal}</Badge></td>
                              <td style={tdStyle}><Badge color={availableSeats > 0 ? "#28a745" : "#e74c3c"}>{availableSeats}</Badge></td>
                              <td style={tdStyle}>
                                <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                                  <FaEdit style={{ color: "#3498db", cursor: "pointer" }} onClick={() => { setEditingTrajet(t); setShowForm(true); clearMessage(); }} title="Modifier" />
                                  <FaTrashAlt style={{ color: "#e74c3c", cursor: "pointer" }} onClick={() => handleDelete(t._id)} title="Supprimer" />
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div style={paginationStyle}>
                    <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Précédent</button>
                    {Array.from({ length: totalPages }, (_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                        style={{
                          fontWeight: currentPage === i + 1 ? "bold" : "normal",
                          backgroundColor: currentPage === i + 1 ? "#2ecc71" : "#fff",
                        }}
                      >
                        {i + 1}
                      </button>
                    ))}
                    <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Suivant</button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Badge
const Badge = ({ color, children }) => (
  <span style={{ padding: "5px 12px", borderRadius: "20px", backgroundColor: color, color: "#fff", fontWeight: "bold", minWidth: "30px", display: "inline-block", textAlign: "center", fontSize: "13px" }}>
    {children}
  </span>
);

// Styles
const inputStyle = { padding: "10px", borderRadius: "6px", border: "1px solid #ccc", flex: "1 1 200px" };
const selectStyle = { padding: "10px", borderRadius: "6px", border: "1px solid #ccc" };
const createBtnStyle = { padding: "12px 25px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "bold", backgroundColor: "#FFD700", color: "#2c3e50" };
const cardStyle = { backgroundColor: "#fff", padding: "25px", borderRadius: "12px", boxShadow: "0 6px 20px rgba(0,0,0,0.08)", marginBottom: "40px" };
const tableStyle = { width: "100%", borderCollapse: "collapse", fontSize: "14px" };
const thStyle = { padding: "12px", borderBottom: "1px solid #ddd", textAlign: "left", fontWeight: "600" };
const tdStyle = { padding: "12px", borderBottom: "1px solid #eee", color: "#333" };
const tableHeaderStyle = { backgroundColor: "#2c3e50", color: "#fff" };
const messageStyle = (type) => ({
  position: "fixed",
  top: "80px",
  left: "50%",
  transform: "translateX(-50%)",
  width: "90%",
  maxWidth: "600px",
  padding: "15px",
  textAlign: "center",
  fontWeight: "bold",
  zIndex: 2000,
  backgroundColor: type === "error" ? "#e74c3c" : "#2ecc71",
  color: "#fff",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
});
const spinnerWrapper = { display: "flex", justifyContent: "center", alignItems: "center", height: "60vh", flexDirection: "column", color: "#555" };
const topControlsStyle = { display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", marginBottom: "20px" };
const paginationStyle = { display: "flex", justifyContent: "center", marginTop: "20px", gap: "8px", flexWrap: "wrap" };
