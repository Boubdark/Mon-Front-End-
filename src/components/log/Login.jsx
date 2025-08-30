import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Connexion() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.email) errs.email = 'L\'email est requis';
    if (!formData.password) errs.password = 'Le mot de passe est requis';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }
    console.log('Connexion réussie avec:', formData);
    navigate('/dashboard');
  };

  const containerStyle = {
    maxWidth: '400px',
    margin: '2rem auto',
    padding: '1.6rem',
    backgroundColor: 'white',
    borderRadius: '10px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    fontFamily: 'sans-serif',
    textAlign: 'center',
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
    color: 'red',
    fontSize: '0.9rem',
    marginBottom: '0.5rem',
    textAlign: 'left',
  };

  const submitStyle = {
    width: '100%',
    padding: '0.8rem',
    fontSize: '1.1rem',
    backgroundColor: '#FFD700',
    color: 'black',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginTop: '1rem',
  };

  return (
    <div style={containerStyle}>
      <h2>Se connecter</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label style={labelStyle} htmlFor="email">Email</label>
          <input
            style={inputStyle}
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <div style={errorStyle}>{errors.email}</div>}
        </div>

        <div>
          <label style={labelStyle} htmlFor="password">Mot de passe</label>
          <input
            style={inputStyle}
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <div style={errorStyle}>{errors.password}</div>}
        </div>

        <button type="submit" style={submitStyle}>
          Se connecter
        </button>
      </form>

      <div style={{ marginTop: '1rem' }}>
        <a href="/mot-de-passe-oublie" style={{ color: '#FFD700', fontWeight: 'bold' }}>
          Mot de passe oublié ?
        </a>
      </div>
    </div>
  );
}
