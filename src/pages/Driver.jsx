import React, { useEffect, useState } from "react";
import { FaUserPlus } from "react-icons/fa";
import api from "../api";
import SidebarAdmin from "../components/AdminSidebar";
import DriverCard from "../components/DriverCard";
import DriverModal from "../components/DriverModal";

export default function Driver() {
  const [drivers, setDrivers] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingDriver, setEditingDriver] = useState(null);

  const fetchDrivers = async () => {
    try {
      const res = await api.get("/users/getUsers");
      const driversList = res.data.filter((u) => u.role === "driver");
      setDrivers(driversList);
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les chauffeurs.");
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  // Création
  const handleCreateDriver = async (formData) => {
    try {
      const payload = { ...formData, role: "driver" };
      const res = await api.post("/auth/register", payload);
      setDrivers((prev) => [...prev, res.data]);
      setShowModal(false);
      setSuccess("✅ Chauffeur créé avec succès !");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la création du chauffeur");
    }
  };

  // Suppression
  const handleDeleteDriver = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce chauffeur ?")) return;
    try {
      await api.delete(`/users/${id}`);
      setDrivers((prev) => prev.filter((d) => d._id !== id));
      setSuccess("✅ Chauffeur supprimé avec succès !");
    } catch (err) {
      setError("Erreur lors de la suppression du chauffeur");
    }
  };

  // Modification
  const handleUpdateDriver = async (formData) => {
    try {
      const res = await api.put(`/users/${editingDriver._id}`, formData);
      setDrivers((prev) =>
        prev.map((d) => (d._id === editingDriver._id ? res.data.user : d))
      );
      setEditingDriver(null);
      setShowModal(false);
      setSuccess("✅ Chauffeur modifié avec succès !");
    } catch (err) {
      setError("Erreur lors de la modification du chauffeur");
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <SidebarAdmin />

      <div style={{ marginLeft: "260px", padding: "20px", flex: 1, backgroundColor: "#f5f6fa" }}>
        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Liste des Chauffeurs</h1>

        {error && <div style={{ color: "red", textAlign: "center", marginBottom: "10px" }}>{error}</div>}
        {success && <div style={{ color: "green", textAlign: "center", marginBottom: "10px" }}>{success}</div>}

        {/* Bouton créer */}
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

        {/* Liste */}
        {drivers.length === 0 ? (
          <p style={{ textAlign: "center", color: "#777" }}>Aucun chauffeur trouvé.</p>
        ) : (
          <div style={{ display: "grid", gap: "15px" }}>
            {drivers.map((d) => (
              <DriverCard
                key={d._id}
                driver={d}
                onDelete={() => handleDeleteDriver(d._id)}
                onEdit={() => { setEditingDriver(d); setShowModal(true); }}
              />
            ))}
          </div>
        )}

        {/* Modal (ajout / modification) */}
        {showModal && (
          <DriverModal
            onClose={() => setShowModal(false)}
            onCreate={editingDriver ? handleUpdateDriver : handleCreateDriver}
            initialData={editingDriver}
          />
        )}
      </div>
    </div>
  );
}
