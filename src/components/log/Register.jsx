import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api"; // Assure-toi que api.js exporte axios correctement

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const errs = {};
    if (!formData.nom.trim()) errs.nom = "Nom est requis";
    if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Email invalide";
    if (formData.password.length < 6) errs.password = "6 caractères minimum";
    if (formData.password !== formData.confirmPassword)
      errs.confirmPassword = "Les mots de passe ne correspondent pas";
    if (!/^\d{8,}$/.test(formData.phone)) errs.phone = "Numéro invalide";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const response = await api.post("/auth/register", formData);
      console.log("Inscription réussie :", response.data);

      // Tu peux stocker le token si tu veux
      localStorage.setItem("token", response.data.token);

      navigate("/profil"); // Redirection vers le dashboard
    } catch (error) {
      setErrors({
        api: error.response?.data?.message || "Erreur serveur",
      });
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "0.5rem",
    marginBottom: "0.5rem",
    border: "1px solid #ccc",
    borderRadius: "8px",
  };

  const errorStyle = {
    color: "red",
    fontSize: "0.9rem",
    marginBottom: "0.5rem",
  };

  const submitStyle = {
    width: "100%",
    padding: "0.8rem",
    backgroundColor: "#FFD700",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "1rem",
  };

  return (
    <div style={{ maxWidth: "400px", margin: "2rem auto", textAlign: "center" }}>
      <h2>Inscription</h2>
      <form onSubmit={handleSubmit}>
        <input
          style={inputStyle}
          type="text"
          name="nom"
          placeholder="Nom Complet"
          value={formData.nom}
          onChange={handleChange}
        />
        {errors.nom && <div style={errorStyle}>{errors.nom}</div>}

        <input
          style={inputStyle}
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <div style={errorStyle}>{errors.email}</div>}

        <input
          style={inputStyle}
          type="password"
          name="password"
          placeholder="Mot de passe"
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && <div style={errorStyle}>{errors.password}</div>}

        <input
          style={inputStyle}
          type="password"
          name="confirmPassword"
          placeholder="Confirmer le mot de passe"
          value={formData.confirmPassword}
          onChange={handleChange}
        />
        {errors.confirmPassword && <div style={errorStyle}>{errors.confirmPassword}</div>}

        <input
          style={inputStyle}
          type="tel"
          name="phone"
          placeholder="Téléphone"
          value={formData.phone}
          onChange={handleChange}
        />
        {errors.phone && <div style={errorStyle}>{errors.phone}</div>}

        {errors.api && <div style={errorStyle}>{errors.api}</div>}

        <button type="submit" style={submitStyle}>
          S’inscrire
        </button>
      </form>
    </div>
  );
}
