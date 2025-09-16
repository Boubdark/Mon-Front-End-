import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";

export default function Connexion() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const errs = {};
    if (!formData.email) errs.email = "L'email est requis";
    if (!formData.password) errs.password = "Le mot de passe est requis";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const response = await api.post("/auth/login", formData);
      const { token, user } = response.data;

      

      // ✅ Stockage du token et email pour autres composants
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("userEmail", user.email); 
      sessionStorage.setItem("userName", user.nom || user.name); // <-- ici on stocke le nom
      sessionStorage.setItem("userRole", user.role);

      switch (user.role) {
        case "passenger":
          navigate("/client");
          break;
        case "driver":
          navigate("/dashboard-chauffeur");
          break;
        case "admin":
          navigate("/admin-dashboard");
          break;
        default:
          navigate("/");
      }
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
      <h2>Se connecter</h2>
      <form onSubmit={handleSubmit}>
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

        {errors.api && <div style={errorStyle}>{errors.api}</div>}

        <button type="submit" style={submitStyle}>
          Se connecter
        </button>
      </form>
    </div>
  );
}
