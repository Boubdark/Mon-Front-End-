import React, { useEffect, useState } from "react";
import { FaUserPlus, FaSpinner } from "react-icons/fa";
import api from "../api";
import SidebarAdmin from "../components/AdminSidebar";
import AdminTopbar from "../components/AdminTopbar";
import DriverCard from "../components/DriverCard";
import DriverModal from "../components/DriverModal";

export default function Driver() {
  const [drivers, setDrivers] = useState([]);
  const [globalMessage, setGlobalMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingDriver, setEditingDriver] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const clearMessage = () => setGlobalMessage(null);

  useEffect(() => {
    if (globalMessage) {
      const timer = setTimeout(() => clearMessage(), 4000);
      return () => clearTimeout(timer);
    }
  }, [globalMessage]);

  const fetchDrivers = async () => {
    setLoading(true);
    try {
      const res = await api.get("/users/getUsers");
      const driversList = res.data.filter((u) => u.role === "driver");
      setDrivers(driversList);
    } catch (err) {
      console.error(err);
      setGlobalMessage({ text: "Impossible de charger les chauffeurs.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  const handleCreateDriver = async (formData) => {
    clearMessage();
    try {
      const payload = { ...formData, role: "driver" };
      const res = await api.post("/auth/register", payload);
      setDrivers((prev) => [...prev, res.data]);
      setShowModal(false);
      setGlobalMessage({ text: "✅ Chauffeur créé avec succès !", type: "success" });
    } catch (err) {
      console.error(err);
      setGlobalMessage({ text: err.response?.data?.message || "Erreur lors de la création du chauffeur", type: "error" });
    }
  };

  const handleDeleteDriver = async (id) => {
    clearMessage();
    if (!window.confirm("Voulez-vous vraiment supprimer ce chauffeur ?")) return;
    try {
      await api.delete(`/users/${id}`);
      setDrivers((prev) => prev.filter((d) => d._id !== id));
      setGlobalMessage({ text: "✅ Chauffeur supprimé avec succès !", type: "success" });
    } catch (err) {
      console.error(err);
      setGlobalMessage({ text: "Erreur lors de la suppression du chauffeur", type: "error" });
    }
  };

  const handleUpdateDriver = async (formData) => {
    clearMessage();
    try {
      const payload = { nom: formData.nom, email: formData.email };
      if (formData.password) payload.password = formData.password;

      const res = await api.put(`/users/update/${editingDriver._id}`, payload);
      setDrivers((prev) => prev.map((d) => (d._id === editingDriver._id ? res.data.user : d)));

      setEditingDriver(null);
      setShowModal(false);
      setGlobalMessage({ text: "✅ Chauffeur modifié avec succès !", type: "success" });
    } catch (err) {
      console.error(err);
      setGlobalMessage({ text: err.response?.data?.message || "Erreur lors de la modification du chauffeur", type: "error" });
    }
  };

  const handleEditClick = (driver) => {
    setEditingDriver(driver);
    setShowModal(true);
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <SidebarAdmin isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      <div
        style={{
          flex: 1,
          marginLeft: isSidebarOpen ? "240px" : "60px",
          transition: "margin-left 0.3s",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#f5f6fa",
        }}
      >
        {/* Messages globaux */}
        {globalMessage && (
          <div style={messageStyle(globalMessage.type)}>
            {globalMessage.text}
          </div>
        )}

        <AdminTopbar title="Liste des Chauffeurs" toggleSidebar={toggleSidebar} />

        <div style={{ padding: "20px", flex: 1 }}>
          {loading ? (
            <div style={spinnerWrapper}>
              <FaSpinner className="spin" style={{ fontSize: "40px", marginBottom: "12px" }} />
              <p>Chargement des chauffeurs...</p>
              <style>{`
                .spin { animation: spin 1s linear infinite; }
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
              `}</style>
            </div>
          ) : (
            <>
              <div style={{ textAlign: "center", marginBottom: "20px" }}>
                <button
                  onClick={() => { setEditingDriver(null); setShowModal(true); }}
                  style={{
                    backgroundColor: "#2ecc71",
                    color: "#fff",
                    padding: "10px 20px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <FaUserPlus /> Ajouter un chauffeur
                </button>
              </div>

              {drivers.length === 0 ? (
                <p style={{ textAlign: "center", color: "#777" }}>Aucun chauffeur trouvé.</p>
              ) : (
                <div style={{ display: "grid", gap: "15px" }}>
                  {drivers.map((d) => (
                    <DriverCard
                      key={d._id}
                      driver={d}
                      onDelete={() => handleDeleteDriver(d._id)}
                      onEdit={() => handleEditClick(d)}
                    />
                  ))}
                </div>
              )}

              {showModal && (
                <DriverModal
                  onClose={() => setShowModal(false)}
                  onCreate={editingDriver ? handleUpdateDriver : handleCreateDriver}
                  initialData={editingDriver}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Styles réutilisés du dashboard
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
