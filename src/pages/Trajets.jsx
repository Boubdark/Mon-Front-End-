import React from 'react';

function Trajets({ trajets }) {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Trajets Publiés</h1>

      {trajets.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#777' }}>Aucun trajet publié.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
          <thead>
            <tr style={{ backgroundColor: '#007bff', color: '#fff' }}>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Départ</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Arrivée</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Date</th>
              <th style={{ padding: '10px', border: '1px solid #ddd' }}>Chauffeur</th>
            </tr>
          </thead>
          <tbody>
            {trajets.map((t, i) => (
              <tr key={i} style={{ backgroundColor: i % 2 === 0 ? '#f2f2f2' : '#fff' }}>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{t.depart}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{t.arrivee}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{t.date}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{t.chauffeur}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Trajets;
