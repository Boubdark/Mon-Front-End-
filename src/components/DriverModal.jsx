import React, { useState, useEffect } from "react";

export default function DriverModal({ onClose, onCreate, initialData }) {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    phone: "",
    password: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        nom: initialData.nom || "",
        email: initialData.email || "",
        phone: initialData.phone || "",
        password: "",
      });
    } else {
      setFormData({ nom: "", email: "", phone: "", password: "" });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate(formData);
  };

  return (
    <div style={modalOverlayStyle}>
      <div style={modalContentStyle}>
        <h2>{initialData ? "Modifier Chauffeur" : "Ajouter Chauffeur"}</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <input
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            placeholder="Nom"
            required
            style={inputStyle}
          />
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
            style={inputStyle}
          />
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Téléphone"
            style={inputStyle}
          />
          <input
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Mot de passe"
            {...(initialData ? {} : { required: true })}
            style={inputStyle}
          />
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button type="submit" style={submitBtnStyle}>{initialData ? "Modifier" : "Créer"}</button>
            <button type="button" style={cancelBtnStyle} onClick={onClose}>Annuler</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Styles du modal
const modalOverlayStyle = {
  position: "fixed",
  top: 0, left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000
};

const modalContentStyle = {
  backgroundColor: "#fff",
  padding: "25px",
  borderRadius: "10px",
  width: "400px",
  maxWidth: "90%",
  boxShadow: "0 6px 20px rgba(0,0,0,0.15)"
};

const inputStyle = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "14px"
};

const submitBtnStyle = {
  padding: "10px 20px",
  border: "none",
  borderRadius: "6px",
  backgroundColor: "#2ecc71",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer"
};

const cancelBtnStyle = {
  padding: "10px 20px",
  border: "none",
  borderRadius: "6px",
  backgroundColor: "#e74c3c",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer"
};
