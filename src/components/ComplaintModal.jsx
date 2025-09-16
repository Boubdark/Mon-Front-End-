import React, { useState, useEffect } from "react";

export default function ComplaintModal({ onClose, onSend, initialData }) {
  const [formData, setFormData] = useState({
    type: "bagage",
    description: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        type: initialData.type || "bagage",
        description: initialData.description || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSend(formData);
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h2 style={{ marginBottom: "15px", color: "#2c3e50" }}>
          {initialData ? "Modifier le message" : "Envoyer un message / plainte"}
        </h2>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <label>
            Type de message
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="bagage">Perte de bagage</option>
              <option value="chauffeur">Problème chauffeur</option>
              <option value="service">Problème service</option>
              <option value="autre">Autre</option>
            </select>
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Décrivez votre message ou plainte..."
              required
              style={{ ...inputStyle, minHeight: "100px", resize: "vertical" }}
            />
          </label>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button type="button" style={cancelBtnStyle} onClick={onClose}>
              Annuler
            </button>
            <button type="submit" style={submitBtnStyle}>
              {initialData ? "Modifier" : "Envoyer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Styles (inchangés)
const overlayStyle = {
  position: "fixed",
  top: 0, left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modalStyle = {
  backgroundColor: "#fff",
  padding: "25px",
  borderRadius: "12px",
  width: "450px",
  maxWidth: "90%",
  boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
  animation: "fadeIn 0.3s ease-in-out",
};

const inputStyle = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px",
  width: "100%",
  marginTop: "5px",
};

const submitBtnStyle = {
  padding: "10px 20px",
  border: "none",
  borderRadius: "6px",
  backgroundColor: "#2ecc71",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "background 0.3s",
};

const cancelBtnStyle = {
  padding: "10px 20px",
  border: "none",
  borderRadius: "6px",
  backgroundColor: "#e74c3c",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "background 0.3s",
};
