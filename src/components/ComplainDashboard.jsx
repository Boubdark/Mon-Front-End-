import React, { useState, useEffect } from "react";
import api from "../api";

export default function ComplainDashboard() {
  const [complains, setComplains] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchComplains = async () => {
    try {
      const res = await api.get("/complains");
      setComplains(res.data);
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les plaintes.");
    }
  };

  useEffect(() => {
    fetchComplains();
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      const res = await api.patch(`/complains/${id}`, { status: newStatus });
      setComplains((prev) =>
        prev.map((c) => (c._id === id ? res.data : c))
      );
      setSuccess("✅ Statut mis à jour !");
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur serveur");
      setSuccess("");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cette plainte ?")) return;
    try {
      await api.delete(`/complains/${id}`);
      setComplains((prev) => prev.filter((c) => c._id !== id));
      setSuccess("✅ Plainte supprimée !");
      setError("");
    } catch (err) {
      setError("Erreur lors de la suppression.");
      setSuccess("");
    }
  };

  // Badge neutre pour type ou statut
  const badge = (text) => (
    <span style={badgeStyle}>{text}</span>
  );

  return (
    <div>
      {error && <div style={{ color: "red", textAlign: "center", marginBottom: "10px" }}>{error}</div>}
      {success && <div style={{ color: "green", textAlign: "center", marginBottom: "10px" }}>{success}</div>}

      {complains.length === 0 ? (
        <p style={{ textAlign: "center", color: "#777" }}>Aucune plainte enregistrée.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead style={{ backgroundColor: "#2c3e50", color: "#fff" }}>
              <tr>
                <th style={thStyle}>Client</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Type</th>
                <th style={thStyle}>Description</th>
                <th style={thStyle}>Statut</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {complains.map((c, i) => (
                <tr key={c._id} style={{ backgroundColor: i % 2 === 0 ? "#f9f9f9" : "#fff" }}>
                  <td style={tdStyle}>{c.clientName}</td>
                  <td style={tdStyle}>{c.clientEmail}</td>
                  <td style={tdStyle}>{badge(c.type)}</td>
                  <td style={tdStyle}>{c.description}</td>
                  <td style={tdStyle}>{badge(c.status)}</td>
                  <td style={tdStyle}>
                    <div style={actionContainer}>
                      <button
                        style={btnBase}
                        onClick={() => handleUpdateStatus(c._id, "résolu")}
                      >
                        ✅ Résolu
                      </button>
                      <button
                        style={{ ...btnBase, ...btnDanger }}
                        onClick={() => handleDelete(c._id)}
                      >
                        🗑 Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// Styles
const thStyle = { padding: "12px", textAlign: "left" };
const tdStyle = { padding: "12px", verticalAlign: "middle" };

const badgeStyle = {
  display: "inline-block",
  padding: "3px 10px",
  borderRadius: "12px",
  border: "1px solid #7f8c8d",
  color: "#2c3e50",
  fontSize: "12px",
  fontWeight: "bold",
  textTransform: "capitalize",
};

const actionContainer = {
  display: "flex",
  gap: "8px",
  justifyContent: "flex-start",
  flexWrap: "wrap",
};

const btnBase = {
  padding: "6px 14px",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer",
  fontSize: "13px",
  fontWeight: "600",
  display: "inline-flex",
  alignItems: "center",
  gap: "4px",
  backgroundColor: "#27ae60",
  color: "#fff",
  boxShadow: "0 2px 5px rgba(39, 174, 96, 0.3)",
  transition: "all 0.2s ease",
};

const btnDanger = {
  backgroundColor: "#e74c3c",
  boxShadow: "0 2px 5px rgba(231, 76, 60, 0.3)",
};
