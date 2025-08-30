import React, { useState } from 'react';
import Connexion from './Login.jsx';
import Inscription from './Register.jsx';

export default function Log() {
  const [formType, setFormType] = useState('login'); // 'login' ou 'register'

  const toggleForm = () => {
    setFormType((prev) => (prev === 'login' ? 'register' : 'login'));
  };

  const containerStyle = {
    maxWidth: '500px',
    margin: '4% auto',
    padding: '2rem',
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    fontFamily: 'Arial, sans-serif',
  };

  const toggleButtonStyle = {
    padding: '0.8rem 2rem',
    fontSize: '1rem',
    backgroundColor: '#f0f0f0',
    border: '1px solid #ccc',
    borderRadius: '6px',
    cursor: 'pointer',
    margin: '0 0.5rem',
    transition: 'background-color 0.3s',
  };

  const activeButtonStyle = {
    backgroundColor: '#FFD700',
    borderColor: '#FFD700',
  };

  const formContentStyle = {
    marginTop: '1rem',
  };

  return (
    <div style={containerStyle}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
        <button
          style={{
            ...toggleButtonStyle,
            ...(formType === 'login' ? activeButtonStyle : {}),
          }}
          onClick={toggleForm}
        >
          Se connecter
        </button>
        <button
          style={{
            ...toggleButtonStyle,
            ...(formType === 'register' ? activeButtonStyle : {}),
          }}
          onClick={toggleForm}
        >
          S'inscrire
        </button>
      </div>

      <div style={formContentStyle}>
        {formType === 'login' ? <Connexion /> : <Inscription />}
      </div>
    </div>
  );
}
