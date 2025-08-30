import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    password: "",
    confirmPassword: '',
    phone: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    const errs = {};
    if (!formData.nom.trim()) errs.nom = "Nom est requis";
    if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = "Email invalide";
    if (formData.password.length < 6) errs.password = "6 caractères min";
    if (!/^\d{8,}$/.test(formData.phone)) errs.phone = "Numéro invalide";
    if (formData.password !== formData.confirmPassword)
      errs.confirmPassword = 'Les mots de passe ne correspondent pas';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      console.log("Inscription réussie :", formData);
      navigate("/dashboard"); 
    }
  };

  const formStyle = {
    maxWidth: "400px",
    margin: "2rem auto",
    padding: "1rem",
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    fontFamily: "sans-serif",
  };

    const inputStyle = {
    width: '100%',
    padding: '0.5rem',
    marginBottom: '0.5rem',
    border: '1px solid #ccc',
    borderRadius: '8px',
    fontSize: '1rem',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '1rem',
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'left',
  };

  const errorStyle = {
    color: "red",
    fontSize: "0.9rem",
    marginBottom: "0.5rem",
  };

  const submitStyle = {
    width: "100%",
    padding: "0.8rem",
    fontSize: "1.1rem",
    backgroundColor: "#FFD700", // couleur Taxi
    color: "black",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  };

  return (
    <form style={formStyle} onSubmit={handleSubmit}>
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>
        Inscription 
      </h2>

      <label style={labelStyle} htmlFor="nom">Nom</label>
      <input
        style={inputStyle}
        type="text"
        name="nom"
        id="nom"
        value={formData.nom}
        onChange={handleChange}
      />
      {errors.nom && <div style={errorStyle}>{errors.nom}</div>}

      <label style={labelStyle} htmlFor="email">Email</label>
      <input
        style={inputStyle}
        type="email"
        name="email"
        id="email"
        value={formData.email}
        onChange={handleChange}
      />
      {errors.email && <div style={errorStyle}>{errors.email}</div>}

      <label style={labelStyle} htmlFor="password">Mot de passe</label>
      <input
        style={inputStyle}
        type="password"
        name="password"
        id="password"
        value={formData.password}
        onChange={handleChange}
      />
      {errors.password && <div style={errorStyle}>{errors.password}</div>}
      <label style={labelStyle} htmlFor="ConfirmPassword">Confirmer le mot de passe</label>
      <input
        style={inputStyle}
        type="password"
        name="ConfirmPassword"
        id="ConfirmPasswor"
        value={formData.ConfirmPassword}
        onChange={handleChange}
      />
       {errors.confirmPassword && <div>{errors.confirmPassword}</div>}

      <label style={labelStyle} htmlFor="phone">Téléphone</label>
      <input
        style={inputStyle}
        type="tel"
        name="phone"
        id="phone"
        value={formData.phone}
        onChange={handleChange}
      />
      {errors.phone && <div style={errorStyle}>{errors.phone}</div>}

      <button type="submit" style={submitStyle}>
        S’inscrire
      </button>
    </form>
  );
}
