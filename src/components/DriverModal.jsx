import React, { useState, useEffect } from "react";

export default function DriverModal({ onClose, onCreate, initialData }) {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    phone: "",
    password: "",
  });
  const [modalError, setModalError] = useState("");

  useEffect(() => {
    if (initialData) {
      setFormData({
        nom: initialData.nom || "",
        email: initialData.email || "",
        phone: initialData.phone || "",
        password: "", // on ne pré-remplit pas pour la sécurité
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!formData.nom || !formData.email || !formData.phone || (!initialData && !formData.password)) {
      setModalError("⚠️ Tous les champs sont obligatoires !");
      return;
    }
    setModalError("");
    onCreate(formData);
  };

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
      background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000
    }}>
      <div style={{ background: "#fff", padding: "25px", borderRadius: "10px", width: "400px", textAlign: "center" }}>
        <h3 style={{ marginBottom: "15px" }}>
          {initialData ? "Modifier le chauffeur" : "Créer un chauffeur"}
        </h3>

        {modalError && <div style={{ color: "red", marginBottom: "10px" }}>{modalError}</div>}

        <input
          name="nom"
          placeholder="Nom"
          value={formData.nom}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <input
          name="email"
          placeholder="Email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <input
          name="phone"
          placeholder="Téléphone"
          value={formData.phone}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        {!initialData && (
          <input
            name="password"
            placeholder="Mot de passe"
            type="password"
            value={formData.password}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", marginBottom: "15px" }}
          />
        )}

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button onClick={handleSubmit} style={{ backgroundColor: "#2ecc71", color: "#fff", padding: "8px 12px", border: "none", borderRadius: "6px" }}>
            {initialData ? "Mettre à jour" : "Créer"}
          </button>
          <button onClick={onClose} style={{ backgroundColor: "#e74c3c", color: "#fff", padding: "8px 12px", border: "none", borderRadius: "6px" }}>
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}
