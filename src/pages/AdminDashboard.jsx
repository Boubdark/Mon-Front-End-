import React, { useState, useEffect } from 'react';

function AdminDashboard() {
  const [trajets, setTrajets] = useState([]);

  const [form, setForm] = useState({
    depart: '',
    arrivee: '',
    date: '',
    chauffeur: '',
    placesTotal: 4
  });

  const chauffeurs = ['Kader', 'Fatou', 'Mamadou'];

  // Charger les trajets depuis localStorage au montage
  useEffect(() => {
    const saved = localStorage.getItem("trajets");
    if (saved) {
      setTrajets(JSON.parse(saved));
    }
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.depart || !form.arrivee || !form.date || !form.chauffeur || !form.placesTotal) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    const nouveauTrajet = {
      ...form,
      placesReservees: 0,
      passagers: []
    };

    const updatedTrajets = [...trajets, nouveauTrajet];

    // Mettre à jour l'état et le localStorage
    setTrajets(updatedTrajets);
    localStorage.setItem("trajets", JSON.stringify(updatedTrajets));

    setForm({ depart: '', arrivee: '', date: '', chauffeur: '', placesTotal: 4 });
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }}>Dashboard Admin</h1>

      {/* Formulaire création trajet */}
      <div style={{
        backgroundColor: '#fff',
        padding: '25px',
        borderRadius: '10px',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
        marginBottom: '40px'
      }}>
        <h2 style={{ marginBottom: '20px', color: '#555' }}>Créer un trajet</h2>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <input type="text" name="depart" placeholder="Ville départ" value={form.depart} onChange={handleChange} style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc', gridColumn: 'span 1' }} />
          <input type="text" name="arrivee" placeholder="Ville arrivée" value={form.arrivee} onChange={handleChange} style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc', gridColumn: 'span 1' }} />
          <input type="date" name="date" value={form.date} onChange={handleChange} style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc' }} />
          <select name="chauffeur" value={form.chauffeur} onChange={handleChange} style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc' }}>
            <option value="">--Choisir un chauffeur--</option>
            {chauffeurs.map((c, i) => <option key={i} value={c}>{c}</option>)}
          </select>
          <input type="number" name="placesTotal" placeholder="Nombre de places" min="1" value={form.placesTotal} onChange={handleChange} style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc' }} />
          <button type="submit" style={{ padding: '12px', borderRadius: '6px', backgroundColor: '#FFD700', color: 'black', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Créer Trajet</button>
        </form>
      </div>

      {/* Liste des trajets */}
      <div style={{
        backgroundColor: '#fff',
        padding: '25px',
        borderRadius: '10px',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ marginBottom: '20px', color: '#555' }}>Trajets publiés</h2>

        {trajets.length === 0 ? (
          <p style={{ color: '#777', textAlign: 'center' }}>Aucun trajet publié pour le moment.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ backgroundColor: '#007bff', color: '#fff' }}>
              <tr>
                <th style={{ padding: '12px', border: '1px solid #ddd' }}>Départ</th>
                <th style={{ padding: '12px', border: '1px solid #ddd' }}>Arrivée</th>
                <th style={{ padding: '12px', border: '1px solid #ddd' }}>Date</th>
                <th style={{ padding: '12px', border: '1px solid #ddd' }}>Chauffeur</th>
                <th style={{ padding: '12px', border: '1px solid #ddd' }}>Places restantes</th>
              </tr>
            </thead>
            <tbody>
              {trajets.map((t, i) => (
                <tr key={i} style={{ backgroundColor: i % 2 === 0 ? '#f9f9f9' : '#fff' }}>
                  <td style={{ padding: '12px', border: '1px solid #ddd' }}>{t.depart}</td>
                  <td style={{ padding: '12px', border: '1px solid #ddd' }}>{t.arrivee}</td>
                  <td style={{ padding: '12px', border: '1px solid #ddd' }}>{t.date}</td>
                  <td style={{ padding: '12px', border: '1px solid #ddd' }}>{t.chauffeur}</td>
                  <td style={{ padding: '12px', border: '1px solid #ddd' }}>{t.placesTotal - t.placesReservees}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
